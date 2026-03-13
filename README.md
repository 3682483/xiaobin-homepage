# 小彬的个人主页

> 让教育与技术相遇，让 AI 赋能每一次学习

## 项目简介

这是小彬的个人主页，展示教育技术从业人员的专业背景、工作内容、AI 学习笔记和项目案例。

## 技术栈

- **前端**：原生 HTML5 / CSS3 / JavaScript (ES6+)
- **样式**：CSS Variables + BEM 命名规范
- **布局**：CSS Grid + Flexbox
- **内容管理**：JSON 数据文件
- **部署**：GitHub Pages

## 项目结构

```
xiaobin-homepage/
├── index.html              # 主页入口
├── styles/
│   ├── variables.css       # CSS 变量
│   ├── reset.css          # 样式重置
│   ├── main.css           # 主样式
│   └── responsive.css     # 响应式样式
├── scripts/
│   ├── load-content.js    # 加载 JSON 内容
│   └── main.js            # 主脚本
├── data/
│   ├── profile.json       # 个人信息
│   ├── work.json          # 工作内容
│   ├── notes.json         # 学习笔记
│   ├── projects.json      # 项目案例
│   ├── tools.json         # AI 工具推荐
│   └── contact.json       # 联系方式
├── assets/
│   └── images/            # 图片资源
└── README.md              # 项目说明
```

## 功能模块

1. **个人介绍**：展示姓名、职业身份和个人简介
2. **工作内容**：三大工作领域的详细说明
3. **AI 学习笔记**：学习心得和应用实践分享
4. **项目案例**：编程项目和教育项目展示
5. **AI 工具推荐**：实用的 AI 工具清单
6. **联系方式**：多种联系方式和社交媒体链接

## 设计特色

- **风格**：Academic Futurism（学术未来主义）
- **配色**：温暖蓝色主色调 + AI 主题蓝绿渐变
- **字体**：DM Serif Display + DM Sans
- **响应式**：完美适配移动端、平板和桌面
- **动画**：流畅的页面加载和滚动动画

## 本地开发

1. 克隆仓库
```bash
git clone https://github.com/xiaobin/xiaobin-homepage.git
cd xiaobin-homepage
```

2. 启动本地服务器
```bash
# 使用 Python
python3 -m http.server 8000

# 或使用 Node.js
npx serve .
```

3. 访问 `http://localhost:8000`

## 内容更新

所有内容存储在 `data/` 目录下的 JSON 文件中，可以直接编辑：

- `profile.json` - 更新个人简介
- `work.json` - 更新工作内容
- `notes.json` - 添加新的学习笔记
- `projects.json` - 添加新的项目案例
- `tools.json` - 更新 AI 工具推荐

## 部署

项目自动部署到 GitHub Pages：

1. 推送代码到 `main` 分支
2. GitHub Actions 自动构建和部署
3. 访问 `https://xiaobin.github.io`

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 性能优化

- CSS Variables 减少重复代码
- 图片懒加载
- 事件委托和防抖节流
- 最小化 JavaScript 使用

## 许可证

MIT License

## 联系方式

- 邮箱：xiaobin@example.com
- GitHub：[@xiaobin](https://github.com/xiaobin)

---

© 2026 小彬. 专注于教育技术与 AI 应用
