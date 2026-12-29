//! ScreenGlass вЂ” lightweight cross-platform screenshot, OCR and translation
//! utility. One Rust core, one frontend, three platform backends.
//!
//! The overlay also ships a bundled Tesseract build, so OCR still works when no
//! system engine or language pack is installed (for example in an AppImage).

mod autostart;
mod commands;
mod core;
mod overlay;
mod platform;
mod settings;
mod shortcuts;
mod state;
mod tray;
mod update;

use tauri::{AppHandle, Emitter, Manager};

use state::AppState;

pub fn quit(app: &AppHandle) {
    app.exit(0);
}

/// True when Windows started ScreenGlass through the `Run` registry value
/// (`...ScreenGlass.exe --tray`) or the user launched it with `--tray`.
fn is_autostart_launch(args: &[String]) -> bool {
    args.iter()
        .any(|arg| arg == "--tray" || arg == "--autostart")
}

/// Notification shown on every capture when GitHub has a newer release.
/// Bottom-left of the primary monitor, styled like a Windows error toast.
pub fn notify_update(app: &AppHandle) {
    let Some(info) = app
        .state::<AppState>()
        .update
        .lock()
        .ok()
        .and_then(|c| c.current())
        .filter(|i| i.has_update)
    else {
        return;
    };

    #[derive(serde::Serialize, Clone)]
    struct UpdateNotice {
        latest: String,
        current: String,
        url: String,
    }

    let notice = UpdateNotice {
        latest: info.latest.clone(),
        current: info.current.clone(),
        url: info.url.clone(),
    };
    let app = app.clone();

    // Non-blocking: the capture must not wait for a window to appear.
    tauri::async_runtime::spawn(async move {
        let label = "update-notice";
        let window = match app.get_webview_window(label) {
            Some(window) => window,
            None => match tauri::WebviewWindowBuilder::new(
                &app,
                label,
                tauri::WebviewUrl::App("update-notice.html".into()),
            )
            .title("ScreenGlass update")
            .inner_size(380.0, 104.0)
            .decorations(false)
            .transparent(true)
            .shadow(false)
            .always_on_top(true)
            .skip_taskbar(true)
            .focused(false)
            .resizable(false)
            .visible(false)
            .build()
            {
                Ok(window) => window,
                Err(err) => {
                    log::warn!("update notice window: {err}");
                    return;
                }
            },
        };

        let _ = window.emit("update-notice", notice);
        let monitor = app
            .primary_monitor()
            .ok()
            .flatten()
            .or_else(|| window.current_monitor().ok().flatten());
        if let Some(monitor) = monitor {
            let scale = monitor.scale_factor();
            let size = window.outer_size().unwrap_or(tauri::PhysicalSize::new(
                (380.0 * scale) as u32,
                (104.0 * scale) as u32,
            ));
            let pos = monitor.position();
            let msize = monitor.size();
            let margin = (16.0 * scale) as i32;
            let x = pos.x + margin;
            let y = pos.y + msize.height as i32 - size.height as i32 - margin;
            let _ = window.set_position(tauri::PhysicalPosition::new(x, y));
        }
        let _ = window.show();
    });
}

/// Handle CLI arguments so the app can be driven by the OS, the tray and QA
/// scripts: `ScreenGlass.exe --capture`, `--panel`, `--settings`, `--tray`.
fn handle_cli_args(app: &AppHandle, args: &[String]) {
    let mut requested: Option<&str> = None;
    for arg in args.iter().skip(1) {
        match arg.as_str() {
            "--capture" | "-c" | "capture" => {
                requested = Some("capture");
                break;
            }
            "--settings" => {
                requested = Some("settings");
                break;
            }
            "--panel" | "-p" => {
                requested = Some("panel");
                break;
            }
            "--hotkey" => {
                requested = Some("hotkey");
                break;
            }
            "--tray" => {
                requested = Some("tray-hidden");
                break;
            }
            _ => {}
        }
    }

    match requested {
        Some("capture") => overlay::open(app),
        Some("settings") => tray::show_panel(app, "settings"),
        Some("hotkey") => tray::show_panel(app, "hotkey"),
        Some("panel") => tray::show_panel(app, "tray"),
        Some("tray-hidden") => {}
        // Double-click launch: show the panel so the app is discoverable.
        _ => tray::show_panel(app, "tray"),
    }
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, _cwd| {
            handle_cli_args(app, &args);
        }))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .manage(AppState::new())
        .setup(|app| {
            let handle = app.handle().clone();

            let mut loaded = settings::load(&handle);
            // The OS is the source of truth for autostart.
            loaded.autostart = autostart::is_enabled();
            if loaded.autostart {
                // Older builds registered the Run entry without `--tray`, which
                // opened the menu window at login. Rewrite it once so the app
                // starts quietly in the tray.
                let _ = autostart::set(true);
            }

            {
                let state = handle.state::<AppState>();
                *state.settings.lock().unwrap() = loaded.clone();
            }

            // A failed hotkey at startup must not kill the app: report it in the panel.
            if let Err(err) = shortcuts::apply(&handle, &loaded.hotkey) {
                log::error!("global shortcut: {err}");
                if let Some(window) = handle.get_webview_window(tray::PANEL_LABEL) {
                    use tauri::Emitter;
                    let _ = window.emit("capture-error", err);
                }
            }

            tray::create(&handle)?;
            #[cfg(not(target_os = "windows"))]
            {
                overlay::prepare_windows(&handle);
                if let Some(panel) = handle.get_webview_window(tray::PANEL_LABEL) {
                    crate::platform::round_window_corners(&panel);
                }
            }

            let args: Vec<String> = std::env::args().collect();
            // Launch at login: stay in the tray. The menu is opened at startup
            // only when a newer release is already published.
            if is_autostart_launch(&args) {
                let startup = handle.clone();
                tauri::async_runtime::spawn(async move {
                    if tray::check_update_now(&startup).await {
                        tray::show_panel(&startup, "tray");
                    }
                });
            } else {
                handle_cli_args(&handle, &args);
            }
            // Also refresh in the background on a manual launch so the
            // notification on the next capture knows about a new release.
            tray::refresh_update_in_background(&handle);
            Ok(())
        })
        .on_window_event(|window, event| match event {
            tauri::WindowEvent::CloseRequested { api, .. } => {
                api.prevent_close();
                if window.label() == tray::PANEL_LABEL {
                    tray::hide_panel(window.app_handle());
                } else if cfg!(target_os = "windows") && window.label() == overlay::OVERLAY_LABEL {
                    overlay::close(window.app_handle());
                } else {
                    let _ = window.hide();
                }
            }
            tauri::WindowEvent::Focused(false) => {
                // Tray popup semantics: clicking elsewhere hides the panel. The
                // webview can report a blur before it ever gained focus right
                // after being shown, so ignore that first moment.
                if window.label() == tray::PANEL_LABEL {
                    let just_shown = window
                        .try_state::<crate::state::AppState>()
                        .map(|state| state.panel_just_shown(700))
                        .unwrap_or(false);
                    if !just_shown {
                        tray::hide_panel(window.app_handle());
                    }
                }
            }
            _ => {}
        })
        .invoke_handler(tauri::generate_handler![
            commands::app_info,
            commands::get_settings,
            commands::update_settings,
            commands::set_hotkey,
            commands::set_translation_language,
            commands::set_translation_provider,
            commands::set_autostart,
            commands::get_environment,
            commands::save_directory,
            commands::request_screen_permission,
            commands::start_capture,
            commands::get_capture_payload,
            commands::close_overlay,
            commands::show_panel,
            commands::hide_panel,
            commands::panel_view,
            commands::panel_pin,
            commands::quit_app,
            commands::save_image,
            commands::copy_image,
            commands::copy_text,
            commands::read_clipboard,
            commands::share_image,
            commands::reveal_path,
            commands::open_url,
            commands::update_status,
            commands::close_update_notice,
            commands::run_ocr,
            commands::translate_text,
            commands::translate_lines,
            commands::ocr_languages,
            commands::detect_text_language,
        ])
        .build(tauri::generate_context!())
        .expect("error while building ScreenGlass")
        .run(|_app, event| {
            if let tauri::RunEvent::ExitRequested { api, code, .. } = event {
                // Panel and overlay are destroyed as soon as they are not
                // needed, so the app regularly has zero windows. Only an
                // explicit quit (app.exit) may stop the tray process.
                if code.is_none() {
                    api.prevent_exit();
                }
            }
        });
}
