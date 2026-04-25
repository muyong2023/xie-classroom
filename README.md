# 谢老师的课堂 · Deployment Guide

## 项目结构

```
谢老师的课堂/
├── index.html              # 主入口
├── styles.css              # 全站样式
├── styles-tool.css         # 字卡工具样式
├── src/
│   ├── data.jsx            # 课程/老师/评价数据
│   ├── icons.jsx           # 图标
│   ├── components.jsx      # 通用组件（Header/Footer/Cart 等）
│   ├── pages-home.jsx      # 首页
│   ├── pages-courses.jsx   # 课程列表
│   ├── pages-course-detail.jsx  # 课程详情
│   ├── pages-teachers.jsx  # 师者
│   ├── pages-other.jsx     # 关于/分享/学思/报名/结账
│   ├── pages-tool.jsx      # 彩色字卡工具
│   ├── tweaks.jsx          # 主题切换面板
│   └── app.jsx             # 根组件
└── README.md
```

## 技术说明

- **零构建** —— 浏览器内 JSX 直接由 Babel Standalone 编译运行，无需 npm install
- **纯静态** —— 所有页面、交互、数据均在前端实现，无后端依赖
- **CDN 依赖** —— React 18.3.1 / Babel 7.29.0 / Google Fonts / hanzi-writer-data CDN
- **本地存储** —— 学习篮、当前页面、Tweaks 偏好均使用 localStorage

## 部署方式（任选其一）

### 一. 静态托管平台（推荐 · 最快）

**Vercel / Netlify / Cloudflare Pages：**

1. 把整个项目文件夹拖入对应平台的 Deploy 区域，或推到 GitHub 后连接平台。
2. 不需要 build command，发布目录设为根目录 `/`。
3. 自动获得 HTTPS + CDN + 自定义域名支持。

**GitHub Pages：**

```bash
git init
git add .
git commit -m "init"
git remote add origin <your-repo>
git push -u origin main
# 在仓库 Settings → Pages 选择 main 分支根目录
```

### 二. 自有云服务器（Nginx）

最常见的方式。把整个项目目录上传到服务器，例如：`/var/www/xie-classroom/`

**Nginx 配置示例：**

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/xie-classroom;
    index index.html;

    # gzip 压缩 JSX/CSS
    gzip on;
    gzip_types text/css application/javascript text/javascript application/json;

    # 字体/图片缓存
    location ~* \.(woff2?|ttf|otf|png|jpg|svg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # JSX 文件以 JS 类型返回（关键 · 避免 MIME 警告）
    location ~ \.jsx$ {
        add_header Content-Type text/babel;
    }
}
```

启用 HTTPS（Let's Encrypt）：

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 三. Docker（可选）

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t xie-classroom .
docker run -d -p 80:80 xie-classroom
```

## 中国大陆部署注意

- **域名备案** —— 在中国大陆服务器（阿里云/腾讯云）部署需要 ICP 备案
- **字体加载** —— Google Fonts 在大陆访问慢，建议替换为国内 CDN 或自托管字体
- **CDN 替换** —— 可把 React/Babel 换成国内 CDN（如 BootCDN）

  ```html
  <!-- 国内 CDN 替代 -->
  <script src="https://cdn.bootcdn.net/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
  <script src="https://cdn.bootcdn.net/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
  <script src="https://cdn.bootcdn.net/ajax/libs/babel-standalone/7.29.0/babel.min.js"></script>
  ```

- **字卡数据** —— `hanzi-writer-data@2.0` 也建议预下载或用国内 CDN

## 性能优化建议（可选）

当前是开发版 React + 浏览器内 Babel，首次加载约 1-2 秒。生产环境可：

1. **预编译 JSX → JS**（推荐）
   ```bash
   npm i -D @babel/cli @babel/preset-react
   npx babel src --out-dir dist --presets=@babel/preset-react
   ```
   然后把 `<script type="text/babel" src="src/x.jsx">` 改为 `<script src="dist/x.js">`，移除 Babel CDN。

2. **切换到 React 生产版**
   把 `react.development.js` / `react-dom.development.js` 换成 `.production.min.js`，体积小约 80%。

3. **自托管字体** —— 用 google-webfonts-helper 下载 woff2 文件，本地加载。

## 切换为生产模式

把 `index.html` 中的脚本替换为：

```html
<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
```

## 域名 / SSL

部署到自有域名后，建议：
- 启用 HTTPS（Let's Encrypt 免费）
- 配置 HTTP → HTTPS 重定向
- 加 `Strict-Transport-Security` 头

## 联系与维护

所有内容均为静态文件，可直接编辑：
- 修改课程数据：`src/data.jsx`
- 修改主题色：`styles.css` `:root` 变量
- 添加新页面：在 `src/` 新建 jsx，在 `index.html` 引入，在 `app.jsx` 加路由分支
