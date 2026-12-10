# 言の庭 · 日语交互式学习大典 V4

**用图解读懂日语语法，读完就练。** 一本可以离线带走的 N5–N1 日语学习书，提供单文件 HTML 和独立 Android 版。

[详细宣传页](https://nangongyuyou.github.io/nihongo-study-atlas/) · [原包下载](https://github.com/nangongyuyou/nihongo-study-atlas/releases/tag/v4.0.0-preview) · [发行说明](release/notes.md) · [SHA-256 校验值](release/SHA256SUMS)

![言の庭 V4 的真实桌面阅读界面](docs/assets/desktop-reader.jpg)

## 选择版本

| 版本 | 适合谁 | 文件大小 |
| --- | --- | ---: |
| [**V4 多插图单文件 HTML**](https://github.com/nangongyuyou/nihongo-study-atlas/releases/download/v4.0.0-preview/Taizen-V4-illustrated.html) | 电脑、平板或手机上用浏览器读书，不装 App | 45.31 MiB |
| [**言の庭 V4 独立 APK**](https://github.com/nangongyuyou/nihongo-study-atlas/releases/download/v4.0.0-preview/Taizen-V4-4.0.0.apk) | Android 上专注看书、听例句和做语法练习 | 34.05 MiB |

单文件 HTML 下载后用浏览器打开，不要用只预览文字的文件查看器。独立 APK 内置完整 V4，不需要另装资源包。Android 包名为 `com.nihongo.taizen`。

## 从阅读到改错

- **把用法放进场景。** 45 章、1,961 条语法条目。166 组图解使用 201 张插图，包含 20 组连续分镜。换用法时，箭头、编号和对应说明随图切换。
- **把原句看清、听清。** 图解、接续、日中例句与随包音频可离线使用。语法书可按章节读，也可以从常用主题、概念或速查工具进入。
- **按章节固定顺序做题。** 2,551 道练习保留原题 ID 和顺序。做错后可以查看解释，并到错题池再练。答对可移入已答对，之后仍可重练。熟悉度标记不会改变考点队列。
- **同一本书，适配不同屏幕。** 电脑宽屏显示章节导航，手机窄屏可直接把图和标注放大。单文件版无需账号或联网。

## 源码与构建

| 路径 | 内容 |
| --- | --- |
| [editions/atlas-web](editions/atlas-web/) | V4 章节、标注、分镜、阅读布局、练习与进度的 HTML、CSS、JavaScript，以及单文件重建工具 |
| [editions/taizen-android](editions/taizen-android/) | 独立版 Android 包装层，载入同一份单文件书 |
| [docs](docs/) | 宣传页源码及真实界面截图 |

课程、图像和录音随 HTML 与 APK 发行。词典数据、字体和音频数据包不另写进 Git 历史。开发者可以用发行文件和各目录的说明还原本地构建输入。仓库不含发行签名私钥、口令或个人学习存档。第三方代码、字体、教材及辞书素材保留各自的权利声明。

本次发行的是 **V4 多插图预览批次**，不是已经完成四组独立终审的正式版。HTML 和独立 APK 未删图、裁题或重签。
