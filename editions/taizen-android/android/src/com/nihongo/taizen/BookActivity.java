package com.nihongo.taizen;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

public final class BookActivity extends Activity {
    private static final String HOST = "taizen-v4.local";
    private static final String ENTRY = "https://" + HOST + "/index.html";
    private static final String BACKUP_NAME = "言の庭-V4-学习记录.json";
    private static final int PICK = 11;
    private static final int EXPORT = 12;
    private static final int PAPER = Color.rgb(245, 242, 233);

    private FrameLayout content;
    private WebView web;
    private ValueCallback<Uri[]> fileSelection;
    private String pendingExport;
    private View fullscreen;
    private WebChromeClient.CustomViewCallback fullscreenCallback;
    private int systemUi;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(PAPER);
        getWindow().setNavigationBarColor(PAPER);
        int lightBars = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (Build.VERSION.SDK_INT >= 26) lightBars |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        getWindow().getDecorView().setSystemUiVisibility(lightBars);
        content = new FrameLayout(this);
        content.setBackgroundColor(PAPER);
        setContentView(content);

        web = new WebView(this);
        web.setBackgroundColor(PAPER);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setTextZoom(100);
        web.addJavascriptInterface(new BackupBridge(), "TaizenBackup");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isEntry(request.getUrl());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (isEntry(request.getUrl()) && "GET".equals(request.getMethod())) {
                    try {
                        return new WebResourceResponse("text/html", "UTF-8", getAssets().open("index.html"));
                    } catch (IOException ignored) {
                        // The single asset is verified when the APK is made.
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (!isEntry(Uri.parse(url))) return;
                // Route the existing export button through Android's system file picker.
                // The standalone book itself is not rewritten.
                view.evaluateJavascript(
                    "if(window.Kotoba?.actions&&window.KotobaWebView?.exportProgress){"
                    + "window.Kotoba.actions.export=()=>TaizenBackup.exportProgress("
                    + "window.KotobaWebView.exportProgress());}", null);
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result, FileChooserParams params) {
                if (fileSelection != null) fileSelection.onReceiveValue(null);
                fileSelection = result;
                Intent choose = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try {
                    startActivityForResult(choose, PICK);
                } catch (ActivityNotFoundException e) {
                    fileSelection.onReceiveValue(null);
                    fileSelection = null;
                    toast("找不到可用的文件选择器");
                }
                return true;
            }

            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fullscreen != null) {
                    callback.onCustomViewHidden();
                    return;
                }
                fullscreen = view;
                fullscreenCallback = callback;
                View decor = getWindow().getDecorView();
                systemUi = decor.getSystemUiVisibility();
                decor.setSystemUiVisibility(systemUi | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
                content.addView(view, new FrameLayout.LayoutParams(-1, -1));
                web.setVisibility(View.GONE);
            }

            @Override
            public void onHideCustomView() {
                closeFullscreen();
            }
        });
        content.addView(web, new FrameLayout.LayoutParams(-1, -1));
        web.loadUrl(ENTRY);
    }

    private static boolean isEntry(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost())
            && (uri.getPort() == -1 || uri.getPort() == 443) && "/index.html".equals(uri.getPath());
    }

    private void closeFullscreen() {
        if (fullscreen == null) return;
        content.removeView(fullscreen);
        fullscreen = null;
        WebChromeClient.CustomViewCallback callback = fullscreenCallback;
        fullscreenCallback = null;
        web.setVisibility(View.VISIBLE);
        getWindow().getDecorView().setSystemUiVisibility(systemUi);
        callback.onCustomViewHidden();
    }

    private void toast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show();
    }

    public final class BackupBridge {
        @JavascriptInterface
        public void exportProgress(String snapshot) {
            if (snapshot == null || snapshot.isEmpty()) return;
            runOnUiThread(() -> {
                if (pendingExport != null) return;
                pendingExport = snapshot;
                Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
                    .putExtra(Intent.EXTRA_TITLE, BACKUP_NAME);
                try {
                    startActivityForResult(save, EXPORT);
                } catch (ActivityNotFoundException e) {
                    pendingExport = null;
                    toast("找不到可用的文件选择器");
                }
            });
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == PICK && fileSelection != null) {
            ValueCallback<Uri[]> receiver = fileSelection;
            fileSelection = null;
            receiver.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        } else if (request == EXPORT) {
            String snapshot = pendingExport;
            pendingExport = null;
            if (result != RESULT_OK || snapshot == null || data == null || data.getData() == null) return;
            Uri destination = data.getData();
            new Thread(() -> {
                boolean written;
                try (OutputStream stream = getContentResolver().openOutputStream(destination, "wt")) {
                    if (stream == null) throw new IOException("No output stream");
                    stream.write(snapshot.getBytes(StandardCharsets.UTF_8));
                    written = true;
                } catch (IOException | SecurityException e) {
                    written = false;
                }
                String message = written ? "学习记录已导出" : "没能写入这份备份";
                runOnUiThread(() -> toast(message));
            }, "taizen-backup").start();
        }
    }

    @Override
    public void onBackPressed() {
        if (fullscreen != null) closeFullscreen();
        else if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.Kotoba?.saveNow();window.KotobaWebView?.stopAudio();", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (fileSelection != null) fileSelection.onReceiveValue(null);
        closeFullscreen();
        web.removeJavascriptInterface("TaizenBackup");
        content.removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
