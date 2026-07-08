// ==UserScript==
// @name         AnkiWeb Study 居中显示 + 快捷键
// @namespace    https://ankiuser.net/
// @version      1.7
// @description  居中显示卡片内容，放大题目/选项字体，添加评分快捷键（j=Again, k=Hard, l=Good, Space=Easy, Space/Enter翻答案）
// @match        https://ankiuser.net/study*
// @match        https://ankiweb.net/study*
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function() {
  'use strict';

  /* === 样式调整 === */
  GM_addStyle(`
    main.container {
      max-width: 900px !important;
    }
    .pt-1 {
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      flex-wrap: nowrap !important;
    }
    .float-start, .float-end {
      float: none !important;
      display: inline-flex !important;
      align-items: center !important;
      flex-shrink: 0 !important;
    }
    .float-start {
      gap: 6px !important;
    }
    .float-end {
      gap: 4px !important;
    }
    .question {
      font-size: 130% !important;
    }
    .options {
      font-size: 130% !important;
    }
    .form-group {
      display: flex !important;
      justify-content: center !important;
    }
  `);

  /* === 通过 Blob URL 注入快捷键脚本到页面真实上下文 === */
  var code = [
    'if (window.__ankiHotkeysActive) { throw "already"; }',
    'window.__ankiHotkeysActive = true;',
    '',
    'var KEY_MAP = {',
    '  "Numpad1": "Again", "Numpad2": "Hard", "Numpad3": "Good", "Numpad0": "Easy",',
    '  "Digit1":  "Again", "Digit2":  "Hard", "Digit3":  "Good", "Digit0":  "Easy",',
    '  "KeyJ":       "Again",',
    '  "KeyK":       "Hard",',
    '  "KeyL":       "Good",',
    '  "Space":      "EasyOrShow",',
    '  "NumpadEnter": "ShowAnswer",',
    '  "Enter":      "ShowAnswer"',
    '};',
    '',
    'document.addEventListener("keydown", function(e) {',
    '  var label = KEY_MAP[e.code];',
    '  if (!label) return;',
    '  if (e.target.matches && e.target.matches("input, textarea, select")) return;',
    '  var btns = Array.from(document.querySelectorAll("button"));',
    '  var btn;',
    '  if (label === "ShowAnswer") {',
    '    btn = btns.find(function(b) { return b.textContent.trim().indexOf("Show Answer") !== -1; });',
    '  } else if (label === "EasyOrShow") {',
    '    // 有 Easy 按钮就点 Easy（答案已翻开），否则翻答案',
    '    btn = btns.find(function(b) { return b.textContent.trim() === "Easy"; });',
    '    if (!btn) btn = btns.find(function(b) { return b.textContent.trim().indexOf("Show Answer") !== -1; });',
    '    if (btn) label = btn.textContent.trim();',
    '  } else {',
    '    btn = btns.find(function(b) { return b.textContent.trim() === label; });',
    '  }',
    '  if (btn) { e.preventDefault(); e.stopPropagation(); btn.click(); showToast(label); }',
    '',
    'function showToast(text) {',
    '  var t = document.createElement("div");',
    '  t.textContent = text;',
    '  t.style.cssText = "position:fixed;bottom:40px;right:120px;' +
    'background:rgba(0,0,0,0.75);color:#fff;padding:12px 32px;border-radius:8px;' +
    'font-size:20px;font-weight:bold;z-index:99999;pointer-events:none;' +
    'opacity:1;transition:opacity 0.4s";',
    '  document.body.appendChild(t);',
    '  setTimeout(function() { t.style.opacity = "0"; }, 1000);',
    '  setTimeout(function() { t.remove(); }, 1500);',
    '}',
    '}, true);',
  ].join('\n');

  var blob = new Blob([code], { type: 'text/javascript' });
  var url = URL.createObjectURL(blob);
  var s = document.createElement('script');
  s.src = url;
  s.onload = function() { URL.revokeObjectURL(url); s.remove(); };
  (document.head || document.documentElement).appendChild(s);
})();
