package com.aether.interactive;

import android.annotation.SuppressLint;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.pm.PackageInfoCompat;

import org.json.JSONObject;

import java.io.File;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class MainActivity extends AppCompatActivity {

    private static final String PREFS_NAME = "aether_prefs";
    private static final String PREF_UPDATE_URL = "update_url";
    private static final String DEFAULT_UPDATE_URL = "https://ai-interactives.vercel.app/version.json";

    private WebView webView;
    private AppUpdater appUpdater;
    private File pendingInstallApk;
    private ActivityResultLauncher<Intent> unknownSourcesLauncher;
    private ScheduledExecutorService realtimePoller;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        appUpdater = new AppUpdater();
        unknownSourcesLauncher = registerForActivityResult(
                new ActivityResultContracts.StartActivityForResult(),
                result -> {
                    if (canInstallPackages() && pendingInstallApk != null && pendingInstallApk.exists()) {
                        File toInstall = pendingInstallApk;
                        pendingInstallApk = null;
                        appUpdater.installApk(this, toInstall);
                    }
                }
        );

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#040509"));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setOnLongClickListener(v -> true);
        webView.setLongClickable(false);
        webView.setHapticFeedbackEnabled(false);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme() != null ? uri.getScheme() : "";
                String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";
                if ("file".equals(scheme) && uri.toString().startsWith("file:///android_asset/web/")) {
                    return false;
                }
                if (host.contains("tiktok") || !"file".equals(scheme)) {
                    return true;
                }
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new AndroidBridge(), "AndroidApp");

        setContentView(webView);
        enableImmersiveMode();
        webView.loadUrl("file:///android_asset/web/index.html");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
        enableImmersiveMode();
        startRealtimeUpdatePoller();
    }

    @Override
    protected void onPause() {
        stopRealtimeUpdatePoller();
        if (webView != null) webView.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        stopRealtimeUpdatePoller();
        if (appUpdater != null) {
            appUpdater.shutdown();
            appUpdater = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private void startRealtimeUpdatePoller() {
        stopRealtimeUpdatePoller();
        realtimePoller = Executors.newSingleThreadScheduledExecutor();
        realtimePoller.scheduleAtFixedRate(() -> {
            if (appUpdater == null) return;
            String saved = getSharedPreferences(PREFS_NAME, MODE_PRIVATE).getString(PREF_UPDATE_URL, "");
            String target = (saved == null || saved.trim().isEmpty()) ? DEFAULT_UPDATE_URL : saved.trim();
            appUpdater.checkUpdate(target, getInstalledVersionCode(), getInstalledVersionName(), resultJson -> {
                try {
                    JSONObject obj = new JSONObject(resultJson);
                    if (obj.optBoolean("ok", false) && obj.optBoolean("hasUpdate", false)) {
                        dispatchJs("window.onAetherUpdateCheckResult && window.onAetherUpdateCheckResult("
                                + JSONObject.quote(resultJson) + ");");
                    }
                } catch (Exception ignored) {
                }
            });
        }, 5, 30, TimeUnit.SECONDS);
    }

    private void stopRealtimeUpdatePoller() {
        if (realtimePoller != null) {
            realtimePoller.shutdownNow();
            realtimePoller = null;
        }
    }

    private boolean canInstallPackages() {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls();
    }

    private long getInstalledVersionCode() {
        try {
            PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            return PackageInfoCompat.getLongVersionCode(info);
        } catch (PackageManager.NameNotFoundException e) {
            return 4L;
        }
    }

    private String getInstalledVersionName() {
        try {
            PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            return info.versionName != null ? info.versionName : "4.0.0";
        } catch (PackageManager.NameNotFoundException e) {
            return "4.0.0";
        }
    }

    private void requestInstallOrProceed(File apkFile) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !canInstallPackages()) {
            pendingInstallApk = apkFile;
            Toast.makeText(this, "Allow install unknown apps to update", Toast.LENGTH_LONG).show();
            openPermissionScreen();
            return;
        }
        try {
            appUpdater.installApk(this, apkFile);
        } catch (Exception e) {
            notifyStatus("error", e.getMessage() != null ? e.getMessage() : "Install failed");
        }
    }

    private void openPermissionScreen() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && unknownSourcesLauncher != null) {
            Intent intent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()));
            unknownSourcesLauncher.launch(intent);
        }
    }

    private void notifyStatus(String status, String msg) {
        dispatchJs("window.onAetherUpdateStatus && window.onAetherUpdateStatus("
                + JSONObject.quote(status) + "," + JSONObject.quote(msg) + ");");
    }

    private void dispatchJs(String js) {
        runOnUiThread(() -> {
            if (webView != null && !isFinishing() && !isDestroyed()) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    private void enableImmersiveMode() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            );
        }
    }

    public class AndroidBridge {
        @JavascriptInterface
        public void closeApp() {
            runOnUiThread(() -> finishAndRemoveTask());
        }

        @JavascriptInterface
        public String getDeviceInfo() {
            return Build.MANUFACTURER + " " + Build.MODEL + " (Android " + Build.VERSION.RELEASE + ")";
        }

        @JavascriptInterface
        public boolean isNativeApp() {
            return true;
        }

        @JavascriptInterface
        public String getAppVersionInfo() {
            JSONObject obj = new JSONObject();
            try {
                String saved = getSharedPreferences(PREFS_NAME, MODE_PRIVATE).getString(PREF_UPDATE_URL, "");
                obj.put("versionName", getInstalledVersionName());
                obj.put("versionCode", getInstalledVersionCode());
                obj.put("packageName", getPackageName());
                obj.put("canInstall", canInstallPackages());
                obj.put("savedUpdateUrl", (saved == null || saved.trim().isEmpty()) ? DEFAULT_UPDATE_URL : saved);
            } catch (Exception ignored) {
            }
            return obj.toString();
        }

        @JavascriptInterface
        public void saveUpdateUrl(String url) {
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                    .edit()
                    .putString(PREF_UPDATE_URL, url != null ? url.trim() : "")
                    .apply();
        }

        @JavascriptInterface
        public void checkAppUpdate(String url) {
            saveUpdateUrl(url);
            if (appUpdater == null) return;
            String target = (url == null || url.trim().isEmpty()) ? DEFAULT_UPDATE_URL : url.trim();
            appUpdater.checkUpdate(target, getInstalledVersionCode(), getInstalledVersionName(),
                    resultJson -> dispatchJs("window.onAetherUpdateCheckResult && window.onAetherUpdateCheckResult("
                            + JSONObject.quote(resultJson) + ");"));
        }

        @JavascriptInterface
        public void downloadAndInstallUpdate(String apkUrl) {
            if (appUpdater == null) return;
            appUpdater.downloadApk(getApplicationContext(), apkUrl, new AppUpdater.DownloadCallback() {
                @Override
                public void onProgress(int percent, long downloadedBytes, long totalBytes) {
                    dispatchJs("window.onAetherUpdateProgress && window.onAetherUpdateProgress("
                            + percent + "," + downloadedBytes + "," + totalBytes + ");");
                }

                @Override
                public void onDownloaded(File apkFile) {
                    runOnUiThread(() -> requestInstallOrProceed(apkFile));
                }

                @Override
                public void onError(String message) {
                    notifyStatus("error", message);
                }
            });
        }

        @JavascriptInterface
        public void openInstallPermissionSettings() {
            runOnUiThread(() -> openPermissionScreen());
        }
    }
}
