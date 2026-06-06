import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const spaDir = path.resolve(root, "dist/spa");

const criticalCss = `
<style data-ncr-critical-css>
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#d8e0ea}html{line-height:1.5;-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;background:#f7f9fc;color:#1f2d3d;font-family:DM Sans,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;font-size:20px;line-height:1.78;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}a{color:inherit;text-decoration:inherit}button{font:inherit;cursor:pointer}img{display:block;max-width:100%;height:auto}p,h1,h2,h3{margin:0}:where(p,span,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th){overflow-wrap:anywhere;word-break:break-word}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}#root>div{display:flex;min-height:100vh;flex-direction:column}.flex{display:flex}.grid{display:grid}.hidden{display:none}.block{display:block}.inline-flex{display:inline-flex}.shrink-0{flex-shrink:0}.flex-col{flex-direction:column}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.text-center{text-align:center}.font-semibold{font-weight:600}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.uppercase{text-transform:uppercase}.fixed{position:fixed}.inset-x-0{left:0;right:0}.bottom-0{bottom:0}.bottom-20{bottom:5rem}.right-4{right:1rem}.z-\\[100\\]{z-index:100}.z-\\[99\\]{z-index:99}.translate-y-full{transform:translateY(100%)}.translate-y-2{transform:translateY(.5rem)}.opacity-0{opacity:0}.pointer-events-none{pointer-events:none}header{position:sticky;top:0;z-index:50;border-bottom:1px solid #d8e0ea;background:#fff}header>div{height:56px;max-width:1140px;margin:0 auto;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:16px}header a{display:flex;align-items:center;flex-shrink:0}header img{width:150px;max-width:calc(100vw - 88px);object-fit:contain}header button{display:flex;height:36px;width:36px;align-items:center;justify-content:center;border:1px solid #d8e0ea;border-radius:6px;background:#fff;color:#0d2848}header button span{font-size:20px;line-height:1}header nav{display:none}main{flex:1;padding-bottom:4rem}#top{max-width:1140px;margin:0 auto;padding:14px 20px 0}#top>div{display:grid;align-items:start;gap:40px}#top h1{font-family:Source Serif 4,Georgia,Times New Roman,serif;font-size:clamp(29px,4.6vw,44px);font-weight:800;line-height:1.1;color:#0d2848}#top h1+p{margin-top:12px;font-size:23px;font-weight:400;line-height:1.35;color:#46586b}#top h1+p+div{margin-top:20px;display:flex;align-items:center;gap:10px;border-top:1px solid #e8edf3;border-bottom:1px solid #e8edf3;padding:12px 0}#top h1+p+div>span{display:block;height:34px;width:34px;flex-shrink:0;overflow:hidden;border-radius:9999px;border:1px solid #d8e0ea}#top h1+p+div img{height:100%;width:100%;object-fit:cover;object-position:top;transform:scale(1.25)}#top h1+p+div>div{font-size:15px;line-height:1.25}#top h1+p+div>div>div:last-child{font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#8a9aae}#top h1+p+div+div{margin-top:20px;font-size:18px;line-height:1.625;color:#1f2d3d}#top h1+p+div+div p+p{margin-top:16px}#top aside{border:1px solid #d8e0ea;border-top:3px solid #1e54b8;border-radius:0 0 6px 6px;background:#fff;padding:24px;text-align:center;box-shadow:0 2px 8px rgba(13,40,72,.045)}#top aside>a{display:block;width:100%;border-radius:6px;background:#ed7d31;padding:14px 16px;color:#fff;font-size:17px;font-weight:700;box-shadow:0 4px 14px rgba(30,84,184,.18)}footer{margin-top:44px;width:100%;background:#0d1827;color:#c2cedb}footer>div{max-width:1140px;margin:0 auto;padding:0 20px}@media (min-width:640px){body{font-size:19px}header>div{height:64px;padding:0 24px}#top{padding-left:28px;padding-right:28px;padding-top:20px}footer>div{padding-left:28px;padding-right:28px}}@media (min-width:768px){header nav{display:flex;align-items:center;gap:28px}header button{display:none}}@media (min-width:1024px){body{font-size:18.5px}header>div{height:72px}header img{width:205px}#top>div{grid-template-columns:minmax(0,1.15fr) 310px}#top aside{position:sticky;top:82px}}
</style>`;

function walkHtmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtmlFiles(fullPath));
    if (entry.isFile() && entry.name.endsWith(".html")) out.push(fullPath);
  }
  return out;
}

function optimizeHtml(html) {
  if (!html.includes("data-ncr-critical-css")) {
    html = html.replace("</head>", `${criticalCss}\n  </head>`);
  }

  html = html.replace(
    /<script type="module" crossorigin src="([^\"]*\/assets\/index-[^\"]+\.js)"><\/script>/,
    (_match, src) => `<script data-ncr-app-loader>\n      (function () {\n        var src = ${JSON.stringify(src)};\n        var loaded = false;\n        var timer = 0;\n        var events = ["pointerdown", "touchstart", "click", "keydown", "scroll"];\n        function cleanup() {\n          if (timer) window.clearTimeout(timer);\n          events.forEach(function (e) { window.removeEventListener(e, loadApp); });\n        }\n        function loadApp() {\n          if (loaded) return;\n          loaded = true;\n          cleanup();\n          import(src);\n        }\n        events.forEach(function (e) {\n          window.addEventListener(e, loadApp, { passive: true, once: true });\n        });\n        window.addEventListener("load", function () {\n          if ("requestIdleCallback" in window) {\n            window.requestIdleCallback(loadApp, { timeout: 3500 });\n          } else {\n            timer = window.setTimeout(loadApp, 3500);\n          }\n        }, { once: true });\n        timer = window.setTimeout(loadApp, 5000);\n      })();\n    </script>`,
  );

  html = html.replace(
    /<link rel="stylesheet" crossorigin href="([^\"]*\/assets\/index-[^\"]+\.css)">/,
    (_match, href) => `<link rel="preload" href="${href}" as="style" crossorigin onload="this.onload=null;this.rel='stylesheet'">\n    <noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
  );

  return html;
}

for (const filePath of walkHtmlFiles(spaDir)) {
  const original = fs.readFileSync(filePath, "utf8");
  const optimized = optimizeHtml(original);
  fs.writeFileSync(filePath, optimized);
  console.log(`optimized ${path.relative(spaDir, filePath)}`);
}
