# Project Cupid

**Compile your love, Deploy your surprise.**

一个为程序员打造的情人节/纪念日惊喜页面生成器。通过简单的 JSON 配置，快速创建个性化的浪漫互动页面。

## ✨ 特性

| 模块 | 说明 | 状态 |
|------|------|------|
| 🎁 量子纠缠抽奖机 | 带保底机制的互动抽奖，支持自定义奖品和概率 | ✅ 可用 |
| 📅 时光回溯轴 | 记录恋爱里程碑时间线 | 🚧 开发中 |
| 🎫 爱情兑换券 | 电子化承诺券系统 | 🚧 开发中 |
| 🔐 通关密语 | 答题解锁终极惊喜 | 🚧 开发中 |
| 🎨 多主题支持 | 甜蜜粉/赛博朋克/极简风 | 🚧 开发中 |

---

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

# 启动开发服务器
npm run dev
```

打开浏览器访问 http://localhost:5173 即可看到效果。

---

## 📖 配置详解

配置文件位于 `public/config.json`，下面详细说明每个配置项。

### 完整配置示例

```json
{
  "version": "1.0",
  "basic": {
    "title": "老婆,情人节快乐!",
    "partnerName": "亲爱的",
    "occasion": "情人节",
    "date": "2024-02-14"
  },
  "theme": {
    "name": "sweet-pink"
  },
  "modules": {
    "lottery": {
      "enabled": true,
      "order": 1,
      "config": {
        "title": "点击礼盒,开启惊喜",
        "subtitle": "没来得及准备礼物,想把运气交给你",
        "allowRetry": true,
        "guaranteedWin": {
          "enabled": true,
          "afterAttempts": 3,
          "prizeId": 1
        },
        "prizes": [...]
      }
    }
  }
}
```

---

### 基础信息 (basic)

```json
{
  "basic": {
    "title": "老婆,情人节快乐!",
    "partnerName": "亲爱的",
    "occasion": "情人节",
    "date": "2024-02-14"
  }
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|:----:|------|
| `title` | string | ✅ | 页面顶部显示的主标题 |
| `partnerName` | string | ✅ | 伴侣昵称，用于个性化文案 |
| `occasion` | string | ❌ | 场合名称：情人节/纪念日/生日/求婚等 |
| `date` | string | ❌ | 特殊日期，格式：YYYY-MM-DD |

---

### 主题配置 (theme)

```json
{
  "theme": {
    "name": "sweet-pink"
  }
}
```

| 主题 | 名称 | 说明 |
|------|------|------|
| 甜蜜粉 | `sweet-pink` | 默认主题，温馨浪漫的粉色系 |
| 赛博朋克 | `cyberpunk` | 🚧 开发中 |
| 极简风 | `minimalist` | 🚧 开发中 |

---

### 🎁 抽奖模块 (lottery)

抽奖模块是最核心的功能，让伴侣点击礼盒抽取惊喜奖品。

#### 启用抽奖模块

```json
{
  "modules": {
    "lottery": {
      "enabled": true,
      "order": 1,
      "config": { ... }
    }
  }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `enabled` | boolean | 是否启用此模块 |
| `order` | number | 模块显示顺序（多模块时有效） |
| `config` | object | 模块详细配置 |

#### 抽奖配置项

```json
{
  "config": {
    "title": "点击礼盒,开启惊喜",
    "subtitle": "没来得及准备礼物,想把运气交给你",
    "allowRetry": true,
    "guaranteedWin": {
      "enabled": true,
      "afterAttempts": 3,
      "prizeId": 1
    },
    "prizes": [...]
  }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `title` | string | 抽奖区域标题 |
| `subtitle` | string | 抽奖区域副标题 |
| `allowRetry` | boolean | 是否允许重新抽取 |
| `guaranteedWin` | object | 保底机制配置 |
| `prizes` | array | 奖品列表 |

#### 保底机制 (guaranteedWin)

防止伴侣手气太差连续抽中安慰奖，设置 N 次后必中指定奖品：

```json
{
  "guaranteedWin": {
    "enabled": true,
    "afterAttempts": 3,
    "prizeId": 1
  }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `enabled` | boolean | 是否启用保底 |
| `afterAttempts` | number | 第几次抽奖必中（推荐 3-5） |
| `prizeId` | number | 必中的奖品 ID |

💡 **使用建议**：设置保底为「最高价值奖品」，让伴侣在第 3-5 次必中，既增加期待感又保证惊喜。

#### 奖品配置 (prizes)

```json
{
  "prizes": [
    {
      "id": 1,
      "name": "¥5200 现金红包",
      "desc": "520,就是我对你最直接的爱!",
      "icon": "🧧",
      "weight": 60
    },
    {
      "id": 2,
      "name": "¥10000 巨额红包",
      "desc": "哇!欧气爆发!老婆你太旺夫了!",
      "icon": "💰",
      "weight": 13
    }
  ]
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|:----:|------|
| `id` | number | ✅ | 奖品唯一标识，用于保底机制引用 |
| `name` | string | ✅ | 奖品名称，显示在弹窗中 |
| `desc` | string | ✅ | 奖品描述，可以在里面写情话 |
| `icon` | string | ✅ | 奖品图标，支持 emoji 或图片 URL |
| `weight` | number | ✅ | 权重，决定中奖概率 |

#### 概率计算

```
中奖概率 = 该奖品权重 ÷ 所有奖品权重之和
```

**示例**：假设有 5 个奖品，总权重 = 60 + 13 + 13 + 7 + 7 = 100

| 奖品 | 权重 | 概率 |
|------|:----:|:----:|
| ¥5200 现金红包 | 60 | 60% |
| ¥10000 巨额红包 | 13 | 13% |
| 10克黄金金条 | 13 | 13% |
| iPhone 17 Pro | 7 | 7% |
| 老公全天带娃券 | 7 | 7% |

💡 **技巧**：把最想送但也最实际的礼物设为最高权重（如现金红包），既保证大概率抽中，又是真实心意。

#### 创意奖品示例

```json
{
  "prizes": [
    { "id": 1, "name": "¥5200 现金红包", "desc": "520,就是我对你最直接的爱!", "icon": "🧧", "weight": 50 },
    { "id": 2, "name": "清空购物车券", "desc": "购物车里的东西，我全包了！", "icon": "🛒", "weight": 10 },
    { "id": 3, "name": "一周不做家务券", "desc": "家务我全包，你就负责美美的", "icon": "🧹", "weight": 15 },
    { "id": 4, "name": "按摩服务券", "desc": "专业技师（我）上门服务，随时预约", "icon": "💆", "weight": 15 },
    { "id": 5, "name": "无条件认错券", "desc": "吵架时出示此券，我立刻认错", "icon": "🙏", "weight": 10 }
  ]
}
```

---

### 📅 时光回溯轴 (timeline)

> 🚧 开发中，敬请期待

记录你们的恋爱里程碑：

```json
{
  "modules": {
    "timeline": {
      "enabled": false,
      "config": {
        "events": [
          { "date": "2020-02-14", "title": "第一次表白", "desc": "在这个特殊的日子..." },
          { "date": "2020-06-01", "title": "正式在一起", "desc": "你答应了！" }
        ]
      }
    }
  }
}
```

---

### 🎫 爱情兑换券 (coupons)

> 🚧 开发中，敬请期待

电子化承诺券：

```json
{
  "modules": {
    "coupons": {
      "enabled": false,
      "config": {
        "coupons": [
          { "name": "按摩券", "count": 5, "desc": "随时兑换一次按摩服务" },
          { "name": "奶茶券", "count": 10, "desc": "想喝奶茶我来买" }
        ]
      }
    }
  }
}
```

---

### 🔐 通关密语 (quiz)

> 🚧 开发中，敬请期待

答题解锁终极惊喜：

```json
{
  "modules": {
    "quiz": {
      "enabled": false,
      "config": {
        "questions": [
          { "q": "我们第一次见面是哪里？", "a": "星巴克" },
          { "q": "我最爱吃的菜？", "a": "红烧肉" }
        ],
        "reward": "恭喜解锁终极惊喜！"
      }
    }
  }
}
```

---

## 🎨 自定义样式

### 修改主题色

编辑 `tailwind.config.js`：

```javascript
theme: {
  extend: {
    colors: {
      'sweet': {
        primary: '#ff6b6b',    // 主色
        secondary: '#ffe3e3',  // 次要色
        accent: '#c2255c',     // 强调色
        bg: '#fff5f5'          // 背景色
      }
    }
  }
}
```

### 修改动画

在 `tailwind.config.js` 的 `animation` 和 `keyframes` 中自定义：

```javascript
animation: {
  'float': 'float 3s ease-in-out infinite',
  'shake': 'shake 0.5s infinite',
  'pop-in': 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
}
```

---

## 🚀 部署

### GitHub Pages

1. Fork 本项目
2. 修改 `public/config.json` 配置你的内容
3. Push 到 GitHub
4. 仓库设置 → Pages → 选择 main 分支
5. 访问 `https://你的用户名.github.io/project-cupid`

### Vercel

1. 导入 GitHub 仓库到 [Vercel](https://vercel.com)
2. 自动部署完成
3. 获得免费 HTTPS 域名

### 静态部署

```bash
# 构建
npm run build

# dist 目录就是静态文件，可部署到任何静态服务器
```

---

## 🧪 开发命令

```bash
# 启动开发服务器
npm run dev

# 运行测试
npm run test

# 运行测试 (UI 模式)
npm run test:ui

# 生成测试覆盖率报告
npm run test:coverage

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

---

## 📁 项目结构

```
project-cupid/
├── public/
│   └── config.json        # 用户配置文件
├── src/
│   ├── components/        # Vue 组件
│   │   └── lottery/       # 抽奖模块组件
│   ├── stores/            # Pinia 状态管理
│   ├── utils/             # 工具函数
│   └── styles/            # 样式文件
├── tests/                 # 测试文件
├── config.example.json    # 配置示例
└── package.json
```

---

## 📝 许可证

MIT License

---

## 🙏 致谢

灵感来源于一位程序员给老婆的情人节惊喜 MVP。
