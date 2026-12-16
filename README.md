# The Inner Office

Vue 3 + Vite 个人项目门户，采用像素城市夜景、手绘 SVG 标题与 OPPO Sans。首页整张项目卡片可点击，功能入口集中在各项目详情页的「网页版」和「下载」分区。首页为 `/#/`，详情页为 `/#/metalks` 和 `/#/bible-talking`，支持刷新、浏览器前进后退与直接访问，无需服务器配置 SPA 路由。旧 `/#downloads` 链接进入 Bible_talking 详情页。

页头的音符开关控制 Web Audio 合成的背景音乐，默认关闭。星光、流星与卡片动效跟随系统的「减少动态效果」设置。

## 本地开发

首页的「合成小诸诸」卡片直接进入游戏，也可以打开 `/#/zhuzhu`。游戏支持触屏、鼠标和键盘，最高分保存在当前浏览器。要替换数字球面，在 `src/game/skins/` 中按等级放入 `1.webp` 至 `10.webp`，再运行构建即可。可以分批添加，空缺的等级继续显示数字。

```powershell
npm install
powershell -ExecutionPolicy Bypass -File local-preview/start.ps1
```

打开 http://127.0.0.1:5188；在启动终端按 Ctrl+C 停止。若 Windows 的 npm.ps1 指向失效路径，可改用 Node 安装目录的 `npm.cmd`，本机为 `D:\Program Files\nodejs\npm.cmd`。

在预览器之外独立构建：

```powershell
npm run build
```

前端改动后，在开发机上构建并将源码与 `dist/` 一起提交。用 `git add -A -- dist` 同时记录新资源和旧哈希文件的删除。Git 跟踪页面、脚本、样式、图片、字体和下载说明，安装包单独分发。

## 入口与下载

统一在 `src/links.js` 修改地址：

- Metalks 稳定版：https://www.metalks.me
- Metalks 测试版：https://staging.metalks.me
- Bible_talking：https://the-inner-office.me/Bible_talking/
- GitHub：https://github.com/shennoyi-trans

开发机上的安装包来自 `D:\Bible_talking\release\`。本地运行 `npm run build` 前，需在 `public/downloads/` 备齐下列文件，构建检查通过后 Vite 会把它们复制到 `dist/downloads/`。两个下载目录都只跟踪顶层的 `.txt` 说明文件。

- `Bible_talking-Windows-x64-offline.zip`
- `Bible_talking.apk`

Windows 便携包需要完整解压并安装 WebView2；Android 要求 8.0+、ARM64，项目记录尚未完成真机验收，因此标为实验版。使用说明一并放在 `public/downloads/`。Metalks 客户端未发布，只保留说明和网页版入口。

## 部署到现有主站

如果 Nginx 的站点根目录指向仓库的 `dist/`，在服务器仓库中执行以下命令即可更新页面，无需安装 Node 或重新构建。

```sh
git pull --ff-only origin main
```

已有的安装包保留在服务器的 `dist/downloads/`，常规拉取会保留这些文件。新部署或更新安装包时，将上面两个文件单独上传到该目录，保持文件名不变。如果服务器的 `public/downloads/` 已有对应安装包，也可以直接复制到 `dist/downloads/`。避免用 `git clean -fdx` 或带删除选项的目录同步清除这些文件。

若首次拉取时 Git 提示本机构建文件冲突，先备份原 `dist/`，再移开冲突的构建文件并重新拉取，最后核对两个安装包。若使用独立静态目录（例如 `/var/www/the-inner-office`），需将 `dist/` 内容同步到实际站点目录。以下为 Nginx HTTPS server 块示例。

```nginx
root /var/www/the-inner-office;
index index.html;

location / {
    try_files $uri $uri/ =404;
}

location ^~ /downloads/ {
    try_files $uri =404;
    add_header Content-Disposition "attachment";
}
```

保留已有 `/Bible_talking/` 代理和 `/Bible_talking` 重定向规则、HTTPS 证书及其他路由。检查 `nginx -t` 成功后重载。这里仅提供部署文件，不会连接或修改服务器。

字体复用本机 Metalks 项目资源。网页资源全部同源加载，没有外部字体或 CDN 请求。
