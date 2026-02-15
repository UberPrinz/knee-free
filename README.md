# Project Cupid

**Compile your love, Deploy your surprise.**

一个为程序员打造的情人节/纪念日惊喜页面生成器。通过简单的 JSON 配置,快速创建个性化的浪漫互动页面。

## ✨ 特性

- 🎁 **量子纠缠抽奖机** - 带保底机制的互动抽奖
- 📅 **时光回溯轴** - 记录恋爱里程碑 (开发中)
- 🎫 **爱情兑换券** - 电子化承诺券系统 (开发中)
- 🔐 **通关密语** - 答题解锁终极惊喜 (开发中)
- 🎨 **多主题支持** - 甜蜜粉/赛博朋克/极简风
- ⚙️ **零代码配置** - 只需修改 config.json

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装

```bash
# 克隆项目
git clone https://github.com/yourusername/project-cupid.git
cd project-cupid

# 安装依赖
npm install

# 复制配置文件
cp config.example.json public/config.json

# 编辑配置
# 修改 public/config.json 填入你的信息

# 启动开发服务器
npm run dev
```

### 部署

#### GitHub Pages

1. Fork 本项目
2. 修改 `public/config.json`
3. Push 到 GitHub
4. 在仓库设置中启用 GitHub Pages,选择 gh-pages 分支
5. 等待自动部署完成

#### Vercel

1. 导入 GitHub 仓库到 Vercel
2. 自动部署

## 📖 配置说明

查看 [配置文档](docs/CONFIGURATION.md) 了解如何自定义你的惊喜页面。

## 🧪 开发

```bash
# 运行测试
npm run test

# 运行测试 (UI 模式)
npm run test:ui

# 生成测试覆盖率
npm run test:coverage

# 构建生产版本
npm run build
```

## 📝 许可证

MIT

## 🙏 致谢

灵感来源于一位程序员给老婆的情人节惊喜 MVP。
