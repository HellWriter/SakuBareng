import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

const EXIT_DOUBLE_TAP_WINDOW_MS = 2000;

export async function initNativeChrome(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;

  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
  } catch {
    // Android 15+ edge-to-edge may ignore overlays toggle
  }

  try {
    await StatusBar.setBackgroundColor({ color: '#FFFDF5' });
  } catch {
    // Android 15+ edge-to-edge may ignore background color
  }

  try {
    await StatusBar.setStyle({ style: Style.Light });
  } catch {
    // Ignore unsupported status bar style calls
  }

  try {
    await SplashScreen.hide();
  } catch {
    // Ignore if splash screen is already hidden
  }
}

export function registerHardwareBackHandler(
  onBack: () => boolean,
  onPromptExit: (msg: string) => void
): () => void {
  if (!Capacitor.isNativePlatform()) {
    return () => undefined;
  }

  let disposed = false;
  let handle: PluginListenerHandle | null = null;
  let lastRootBackAt = 0;

  void CapApp.addListener('backButton', () => {
    const handled = onBack();
    if (handled) {
      lastRootBackAt = 0;
      return;
    }

    const now = Date.now();
    if (now - lastRootBackAt < EXIT_DOUBLE_TAP_WINDOW_MS) {
      void CapApp.exitApp();
      return;
    }

    lastRootBackAt = now;
    onPromptExit('Tekan sekali lagi untuk keluar');
  })
    .then((resolvedHandle) => {
      if (disposed) {
        void resolvedHandle.remove();
        return;
      }
      handle = resolvedHandle;
    })
    .catch(() => {
      // Ignore listener registration errors on unsupported runtimes
    });

  return () => {
    disposed = true;
    if (handle) {
      const current = handle;
      handle = null;
      void current.remove();
    }
  };
}
