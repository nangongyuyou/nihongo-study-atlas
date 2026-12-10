# 言の庭 V4 独立 Android 版

发行包名 `com.nihongo.taizen`，版本 4.0.0（Build 1），Android 7.0 及以上。原包在 Release 里。

本地打包需要 Python 3.11+、JDK 17、Android SDK Platform 34 与 Build Tools 34.0.0。设定 `JAVA_HOME` 和 `ANDROID_HOME`（或 `ANDROID_SDK_ROOT`），在本目录运行：

```sh
python build.py --html "/path/to/Taizen-V4-illustrated.html"
```

脚本校验使用的 HTML 是原 V4。首次构建在本机生成独立的签名密钥，输出到 `dist/`。本地签名不同，不能覆盖安装发行版。要安装或升级发行版，请下载 Release 的签名原包。
