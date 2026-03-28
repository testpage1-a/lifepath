# LifePath - 人生规划器 APP

AI 驱动的个性化人生规划助手

## 功能特性

- 🤖 **AI 智能规划** - 基于用户画像生成个性化职业/人生规划
- 📊 **目标可视化** - 多种视图展示规划进度
- ✅ **任务管理** - 完成任务获得积分
- 🏆 **成就系统** - 等级成长，徽章解锁
- 🛍️ **积分商城** - 用积分兑换好物

## 技术栈

- **前端**: Next.js 14 + React + TypeScript
- **样式**: Tailwind CSS + Framer Motion
- **状态**: 本地存储 (演示模式)

## 本地开发

```bash
# 1. 克隆项目
git clone <your-repo-url>
cd lifepath

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

访问 http://localhost:3000

## 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
lifepath/
├── src/
│   ├── app/
│   │   ├── page.tsx          # 落地页
│   │   ├── dashboard/        # 仪表盘
│   │   ├── profile/         # 个人信息采集
│   │   ├── tasks/           # 任务中心
│   │   ├── mall/            # 积分商城
│   │   ├── achievements/    # 成就系统
│   │   └── api/             # API 路由
│   └── lib/
│       └── db.ts             # 内存数据库
├── public/
├── package.json
└── README.md
```

## 部署到 Vercel

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 部署
vercel
```

或者连接 GitHub 仓库到 Vercel 自动部署。

## 页面路由

| 路径 | 说明 |
|------|------|
| `/` | 落地页 |
| `/dashboard` | 用户仪表盘 |
| `/profile` | 个人信息采集 |
| `/tasks` | 任务中心 |
| `/mall` | 积分商城 |
| `/achievements` | 成就展示 |

## 后续开发

- [ ] 对接 OpenAI API 实现真正的 AI 生成
- [ ] 添加数据库持久化 (PostgreSQL/MySQL)
- [ ] 用户认证系统
- [ ] 移动端 PWA 支持
- [ ] Flutter APP 版本

## License

MIT
