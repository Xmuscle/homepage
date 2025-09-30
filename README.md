# 个人主页 Homepage

一个现代化的、采用苹果风格液体玻璃效果的个人浏览器主页。提供多搜索引擎支持、实时搜索建议和自定义书签管理功能。

![Homepage Preview](https://img.shields.io/badge/style-glassmorphism-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ 特性

### 🔍 多搜索引擎支持
- **Google 搜索** - 全球最大的搜索引擎
- **Bing 搜索** - 微软必应搜索
- **百度搜索** - 中文搜索首选

### 💡 智能搜索建议
- 实时获取搜索建议
- 支持键盘导航（↑↓方向键）
- 防抖优化，减少API请求

### 🎨 现代化设计
- **液体玻璃效果（Glassmorphism）** - 采用苹果风格的毛玻璃设计
- **护眼配色** - 柔和的蓝绿色调，长时间使用不疲劳
- **动态背景** - 渐变色彩球体漂浮动画
- **响应式布局** - 完美适配桌面和移动设备

### 📚 书签管理
- **预设书签** - 包含常用网站（YouTube、GitHub、Twitter等）
- **自定义书签** - 添加你喜欢的网站
- **自动图标** - 自动获取网站favicon
- **本地存储** - 书签保存在浏览器本地

### ⌨️ 快捷键支持
- `Ctrl/Cmd + K` - 快速聚焦搜索框
- `Ctrl/Cmd + B` - 打开添加书签对话框
- `Enter` - 执行搜索
- `Esc` - 关闭搜索建议/关闭对话框
- `↑/↓` - 在搜索建议中导航

## 🚀 使用方法

### 方法 1: 直接打开
1. 下载本项目的所有文件（`index.html`、`style.css`、`script.js`）
2. 双击 `index.html` 即可在浏览器中打开

### 方法 2: 设为浏览器主页
1. 将项目文件放在合适的位置
2. 在浏览器设置中，将主页URL设置为 `index.html` 的完整路径
   - Chrome: `设置` > `外观` > `主页` > `打开特定网页或一组网页`
   - Firefox: `选项` > `主页` > `自定义网址`
   - Edge: `设置` > `外观` > `启动、主页和新建标签页`

### 方法 3: 部署到服务器（推荐）
1. 将文件上传到你的Web服务器或使用GitHub Pages
2. 访问部署后的URL
3. 设置为浏览器主页

#### 部署到 GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin master
```
然后在仓库设置中启用 GitHub Pages。

## 📖 功能说明

### 搜索功能
1. 点击顶部的搜索引擎标签选择你想使用的搜索引擎
2. 在搜索框中输入关键词
3. 查看实时搜索建议（如果可用）
4. 按 `Enter` 或点击搜索按钮执行搜索

### 添加书签
1. 点击底部的 "添加书签" 按钮
2. 输入网站名称和URL
3. 点击 "添加" 保存

### 管理书签
- **访问书签**: 点击书签卡片即可在新标签页打开
- **删除书签**: 将鼠标悬停在自定义书签上，点击右上角的 `×` 按钮

## 🎨 自定义配置

### 修改配色
编辑 `style.css` 文件中的 CSS 变量：

```css
:root {
    --primary-color: #6b9bd1;      /* 主色调 */
    --secondary-color: #8ab4d8;    /* 次要色调 */
    --accent-color: #a8d5ba;       /* 强调色 */
    --bg-start: #e8f4f8;           /* 背景渐变起始色 */
    --bg-end: #f5f9fc;             /* 背景渐变结束色 */
}
```

### 添加默认书签
编辑 `index.html` 文件，在 `bookmarks-grid` 内添加：

```html
<div class="bookmark-card glass-card" data-url="https://example.com">
    <img src="https://example.com/favicon.ico" alt="网站名" class="bookmark-icon">
    <span class="bookmark-name">网站名</span>
</div>
```

### 修改默认搜索引擎
编辑 `script.js` 文件，修改：

```javascript
let currentEngine = 'google'; // 改为 'bing' 或 'baidu'
```

## 🛠️ 技术栈

- **HTML5** - 语义化标记
- **CSS3** - 现代CSS特性
  - CSS Grid & Flexbox 布局
  - CSS Variables 主题变量
  - Backdrop Filter 毛玻璃效果
  - CSS Animations 动画效果
- **Vanilla JavaScript** - 无依赖纯JS
  - Fetch API
  - LocalStorage
  - JSONP 跨域请求

## 📱 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**注意**: 毛玻璃效果（backdrop-filter）需要现代浏览器支持。

## 🔒 隐私说明

- 所有数据存储在本地浏览器，不上传到任何服务器
- 搜索建议通过各搜索引擎的公开API获取
- 网站图标通过Google Favicon API获取
- 不使用任何追踪或分析代码

## 📝 更新日志

### v1.0.0 (2025-09-30)
- ✨ 初始版本发布
- 🎨 液体玻璃设计风格
- 🔍 三大搜索引擎支持
- 💡 实时搜索建议
- 📚 书签管理功能
- ⌨️ 快捷键支持

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License - 可自由使用和修改

## 💖 鸣谢

- 设计灵感来自 Apple 的人机界面设计
- 图标来自 Material Design Icons
- 搜索建议API由各搜索引擎提供

---

**享受你的新主页！** 🎉

如有问题或建议，欢迎提出 Issue。
