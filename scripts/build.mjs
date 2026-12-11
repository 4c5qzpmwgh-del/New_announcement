// 产出两个独立网站：dist/admin (后台) 与 dist/owner (业主页)
import { rmSync, mkdirSync, cpSync, readFileSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });

// 后台：index.html + 共用资料 + 样式
mkdirSync('dist/admin', { recursive: true });
cpSync('index.html', 'dist/admin/index.html');
cpSync('js', 'dist/admin/js', { recursive: true });
cpSync('assets', 'dist/admin/assets', { recursive: true });

// 业主页：notice.html 放在根目录 (业主网址不带 /notice.html)，只带需要的档案
mkdirSync('dist/owner/js', { recursive: true });
mkdirSync('dist/owner/assets', { recursive: true });
cpSync('notice.html', 'dist/owner/index.html');
cpSync('js/data.js', 'dist/owner/js/data.js');
cpSync('assets/theme.css', 'dist/owner/assets/theme.css');

// 检查业主网址设定
const data = readFileSync('js/data.js', 'utf8');
const m = data.match(/const OWNER_PAGE_URL = "([^"]*)"/);
console.log('dist/admin, dist/owner 已产出');
console.log('业主页网址 OWNER_PAGE_URL =', m && m[1] ? m[1] : '(未设定，后台会使用同网站的 notice.html)');
