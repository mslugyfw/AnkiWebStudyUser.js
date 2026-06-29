# AnkiWeb Study 居中显示 + 快捷键

[![Userscript](https://img.shields.io/badge/Greasemonkey-Tampermonkey-green.svg)](https://www.tampermonkey.net/)
[![Version](https://img.shields.io/badge/version-1.6-blue.svg)](https://github.com/mslugyfw/AnkiWebStudyUser.js)
[![License](https://img.shields.io/badge/license-MIT-orange.svg)](LICENSE)

AnkiWeb / AnkiUser 学习页面的油猴脚本，优化卡片显示布局并添加键盘快捷键。

## ✨ 功能

- **居中显示** — 卡片内容自动居中，最大宽度限制 900px
- **字体放大** — 题目和选项字号放大 130%
- **布局优化** — 顶部导航栏和底部按钮组自动居中排列
- **键盘快捷键** — 通过 Blob URL 注入，绕过 Tampermonkey 沙箱和 CSP 限制

## ⌨️ 快捷键

| 按键 | 功能 |
|------|------|
| `Space` / `NumpadEnter` | 显示答案 (Show Answer) |
| `1` / `Numpad1` | Again |
| `2` / `Numpad2` | Hard |
| `3` / `Numpad3` | Good |
| `0` / `Numpad0` | Easy |

> 输入框、文本域等编辑区域中快捷键自动禁用。

## 📦 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展
2. 点击 [`ankiuser-study-center.user.js`](ankiuser-study-center.user.js) 安装脚本
3. 打开 [AnkiWeb Study](https://ankiweb.net/study) 或 [AnkiUser Study](https://ankiuser.net/study) 即可生效

## 🔗 匹配网址

- `https://ankiuser.net/study*`
- `https://ankiweb.net/study*`

## 📝 技术说明

快捷键脚本通过 Blob URL 注入到页面真实上下文，绕过 Tampermonkey 沙箱和 CSP `script-src` 限制，确保键盘事件能正确触发页面按钮。

操作反馈通过底部 Toast 提示（0.4s 淡出）。

## License

MIT
