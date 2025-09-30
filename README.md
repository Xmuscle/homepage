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
- **温暖配色** - 奶油色配合浅橙色，营造温馨舒适的氛围
- **动态背景** - 温暖渐变色彩球体漂浮动画
- **响应式布局** - 完美适配桌面和移动设备

### 📚 书签管理
- **分类管理** - 书签按类别组织（社交媒体、开发工具、新闻资讯等）
- **预设书签** - 包含常用网站（YouTube、GitHub、Twitter等）
- **自定义书签** - 为每个分类添加你喜欢的网站
- **自动图标** - 自动获取网站favicon或使用Emoji图标
- **配置文件** - 在`config.js`中统一管理所有书签配置
- **本地存储** - 自定义书签保存在浏览器本地

### ⌨️ 快捷键支持
- `Ctrl/Cmd + K` - 快速聚焦搜索框
- `Enter` - 执行搜索
- `Esc` - 关闭搜索建议/关闭对话框
- `↑/↓` - 在搜索建议中导航

## 🚀 使用方法

### 方法 1: 直接打开
1. 下载本项目的所有文件（`index.html`、`style.css`、`script.js`、`config.js`）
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
3. 查看实时搜索建议（会自动切换到对应搜索引擎的建议）
4. 按 `Enter` 或点击搜索按钮执行搜索

### 添加书签
1. 找到你想添加书签的分类
2. 点击该分类中的 "+" 按钮
3. 输入网站名称和URL
4. 点击 "添加" 保存

### 管理书签
- **访问书签**: 点击书签卡片即可在新标签页打开
- **删除书签**: 将鼠标悬停在自定义书签上，点击右上角的 `×` 按钮删除

## 🎨 自定义配置

### 使用 config.js 配置文件

所有的主要配置都集中在 `config.js` 文件中，方便统一管理。

#### 修改默认搜索引擎

```javascript
defaultSearchEngine: 'google',  // 改为 'bing' 或 'baidu'
```

#### 添加/修改书签分类

```javascript
bookmarkCategories: [
    {
        id: 'custom',           // 分类ID（唯一标识）
        name: '我的分类',        // 分类名称
        icon: '⭐',             // 分类图标（Emoji）
        bookmarks: [
            {
                name: '网站名',
                url: 'https://example.com',
                icon: 'https://example.com/favicon.ico'  // 图标 URL
            }
        ]
    }
]
```

#### 添加书签到现有分类

在 `config.js` 中找到对应的分类，在 `bookmarks` 数组中添加：

```javascript
{
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'https://github.githubassets.com/favicons/favicon.svg'  // 图标 URL
}
```

**图标配置说明：**
- **URL 形式**：直接使用网站的 favicon URL（推荐）
  ```javascript
  icon: 'https://www.example.com/favicon.ico'
  ```
- **Emoji 形式**：也可以使用单个 Emoji 字符
  ```javascript
  icon: '🌐'
  ```
- **自动获取**：设置为 `null` 将自动通过 Google API 获取
  ```javascript
  icon: null
  ```

**如何获取网站图标 URL：**
1. 访问目标网站
2. 在浏览器地址栏右键点击网站图标，选择"复制图片地址"
3. 或者访问 `https://www.网站域名/favicon.ico`
4. 或使用 Google Favicon API: `https://www.google.com/s2/favicons?domain=网站域名&sz=64`

#### 创建新的书签分类

```javascript
{
    id: 'shopping',          // 唯一ID
    name: '购物',            // 显示名称
    icon: '🛒',              // 分类图标（Emoji）
    bookmarks: [
        { 
            name: '淘宝', 
            url: 'https://www.taobao.com', 
            icon: 'https://www.taobao.com/favicon.ico' 
        },
        { 
            name: '京东', 
            url: 'https://www.jd.com', 
            icon: 'https://www.jd.com/favicon.ico' 
        }
    ]
}
```

### 修改主题配色

编辑 `style.css` 文件中的 CSS 变量：

```css
:root {
    --primary-color: #7D8E95;      /* 主色调（蓝灰色） */
    --secondary-color: #FFBB98;    /* 次要色调（浅橙色） */
    --accent-color: #FFBB98;       /* 强调色（浅橙色） */
    --bg-start: #FBE0C3;           /* 背景渐变起始色（奶油色） */
    --bg-end: #f5e5d3;             /* 背景渐变结束色（浅米色） */
    --text-primary: #344648;       /* 主文本颜色（深蓝灰） */
    --text-secondary: #7D8E95;     /* 次要文本颜色（蓝灰） */
}
```

**当前配色方案：**
- 温暖舒适的配色，以暖色调为主
- 奶油色背景柔和护眼
- 浅橙色作为强调色，温暖而不刺眼
- 蓝灰色提供稳定的对比
- 深蓝灰色文字确保良好的可读性

## 🛠️ 技术栈

- **HTML5** - 语义化标记
- **CSS3** - 现代CSS特性
  - CSS Grid & Flexbox 布局
  - CSS Variables 主题变量
  - Backdrop Filter 毛玻璃效果
  - CSS Animations 动画效果
- **Vanilla JavaScript** - 无依赖纯JS
  - 动态DOM生成
  - LocalStorage
  - JSONP 跨域请求
- **配置驱动** - `config.js` 统一管理配置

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

## 📂 文件结构

```
homepage/
├── index.html      # 主HTML文件
├── style.css       # 样式文件
├── script.js       # 脚本文件
├── config.js       # 配置文件（书签、搜索引擎等）
└── README.md       # 说明文档
```

## 📝 更新日志

### v2.1.0 (2025-09-30)
- 🎨 更新配色方案为温暖舒适的配色
- 🌅 奶油色背景配合浅橙色强调色
- 🖼️ 优化动态背景渐变效果
- 🎯 提升整体视觉舒适度

### v2.0.0 (2025-09-30)
- ✨ 新增书签分类功能
- 📦 新增配置文件 `config.js`
- 🎯 优化书签管理体验
- 🔄 切换搜索引擎自动更新建议
- 🔗 书签图标改为 URL 形式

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
