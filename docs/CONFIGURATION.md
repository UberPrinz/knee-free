# 配置说明

本文档详细说明 `config.json` 的所有配置项。

## 基础配置 (basic)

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
|------|------|------|------|
| title | string | 是 | 页面标题 |
| partnerName | string | 是 | 伴侣昵称 |
| occasion | string | 否 | 场合 (情人节/纪念日/生日等) |
| date | string | 否 | 日期 (YYYY-MM-DD) |

## 主题配置 (theme)

```json
{
  "theme": {
    "name": "sweet-pink"
  }
}
```

支持的主题:
- `sweet-pink` - 甜蜜粉 (默认)
- `cyberpunk` - 赛博朋克 (即将推出)
- `minimalist` - 极简风 (即将推出)

## 模块配置 (modules)

### 抽奖模块 (lottery)

```json
{
  "modules": {
    "lottery": {
      "enabled": true,
      "order": 1,
      "config": {
        "title": "点击礼盒,开启惊喜",
        "subtitle": "副标题",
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

#### 保底机制 (guaranteedWin)

防止伴侣连续抽中安慰奖:

- `enabled` - 是否启用保底
- `afterAttempts` - 第几次抽奖必中
- `prizeId` - 必中的奖品 ID

#### 奖品配置 (prizes)

```json
{
  "prizes": [
    {
      "id": 1,
      "name": "¥5200 现金红包",
      "desc": "描述文字",
      "icon": "🧧",
      "weight": 60
    }
  ]
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | number | 是 | 唯一标识 |
| name | string | 是 | 奖品名称 |
| desc | string | 是 | 奖品描述 |
| icon | string | 是 | 图标 (emoji 或图片 URL) |
| weight | number | 是 | 权重 (决定概率) |

**概率计算**: 奖品概率 = 该奖品权重 / 所有奖品权重之和

例如: weight=60, 总权重=100 → 概率=60%
