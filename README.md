# Zelin GO

一个轻量的静态导航页，适合部署到 GitHub Pages。

## 本地预览
直接双击 `index.html`，或在当前目录启动静态服务器。

## 如何改链接
编辑 `app.js` 里的 `links` 数组：

```js
{
  title: "GitHub",
  category: "Work",
  desc: "代码仓库、版本管理和 Pages 部署入口。",
  url: "https://github.com/"
}
```

## 结构
- `index.html`：页面结构
- `styles.css`：视觉样式
- `app.js`：导航数据与搜索/筛选逻辑
