# 言の庭 V4 Web 源码

- `assets/scene_v4.js`、`assets/scenes_v3.js` 负责插图、标注、分镜及放大。
- `assets/lessons.js`、`assets/course_v2.js` 负责章节和课程。布局在 `assets/layout_v4.js` 与各 CSS 中。
- `assets/practice.js` 负责顺序练习、错题池与已答对池。共用代码与记录保存在 `assets/common.js`。
- `index.html` 是原目录版入口，需要本地的 `data/course_data.js`、`data/audio_map.js` 和媒体等构建输入。它不是已经自带全部内容的发行 HTML。

## 运行与重建

日常使用请直接打开 Release 的 `Taizen-V4-illustrated.html`。

开发时，可用 Python 3.11 或更新版本把本目录的可编辑 JS 和 CSS 与同一份发行 HTML 的课程、图像、录音及字体重新合成，不必重新取得上游书库。以下命令在本目录运行，路径按下载位置调整。

```sh
python build.py "/path/to/Taizen-V4-illustrated.html" --output dist/Taizen-V4-local.html
```

该工具校验输入发行文件，保留其 HTML 外壳和数据，仅替换运行的脚本与样式。输出是本地开发版，不会覆盖原包。

第三方运行库与字体声明在 [tools](tools/) 中。
