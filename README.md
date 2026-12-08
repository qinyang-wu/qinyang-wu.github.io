# qinyang-wu.github.io

Qinyang Wu 的个人网站：一座可以逛的小岛。

## 文件说明

| 文件 | 作用 | 要不要改 |
|---|---|---|
| `content.js` | **所有文字和项目内容**都在这里 | 日常只改这个 |
| `media/` | 放图片、视频、CV 的 PDF | 往里加文件 |
| `index.html` | 页面结构 | 一般不用动 |
| `style.css` | 颜色、字体、样式 | 换设计时才改 |
| `main.js` | 交互逻辑（模式、明信片、护照、小幽灵） | 一般不用动 |

## 怎么更新内容

1. 打开 `content.js`，把方括号 `[...]` 里的占位换成真内容
2. 图片或视频放进 `media/` 文件夹，然后在 `content.js` 里写，例如：
   `media: { type: "image", src: "media/scenicar.jpg", alt: "ScenicAR 使用画面" }`
3. CV 放进 `media/`，然后填 `cv: "media/Qinyang-Wu-CV.pdf"`
4. 上传改过的文件，一两分钟后网站会自动更新

## 加一个新项目

在 `content.js` 的 `projects` 里复制一整块，改掉 `id`、`n`（编号）、`color` 和 `x` / `y`（钉子在地图上的位置，单位是百分比）。
地图上的钉子、路线、护照印章和下面的卡片都会自动生成。
如果也想让它出现在谜题里，记得把 `id` 加进 `questOrder`。
