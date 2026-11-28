# Taba Workbench

Payload 3.94.2、Next.js 和 PostgreSQL 的项目底座。后台入口为 `/admin`。

## 本地开发

需要 Node.js 24.22.3 或兼容的更新版本、npm 和 Docker Compose。

```sh
npm ci
cp .env.example .env
docker compose up -d --wait
```

将 `openssl rand -hex 32` 生成的值填入本地 `.env` 的 `PAYLOAD_SECRET`，然后运行：

```sh
npm run db:migrate
npm run dev
```

访问 [本地后台](http://localhost:3000/admin)。空的开发数据库可在后台页面创建初始账号。生产构建可用 `npm run typecheck && npm run build` 核验。

## Vercel

在 Vercel 导入本项目的 GitHub 仓库，Node.js 选择 24.x。设置服务端环境变量 `DATABASE_URL` 和 `PAYLOAD_SECRET`。云端 PostgreSQL 需允许该连接用户创建 `payload` schema。预览和生产使用各自的数据库。

Vercel 构建按 `vercel.json` 先执行迁移，再构建 Next.js。生产构建的首次管理员必须用下方命令从可信环境创建。执行命令时，将 `DATABASE_URL`、`PAYLOAD_SECRET`、`PAYLOAD_OWNER_EMAIL` 和 `PAYLOAD_OWNER_PASSWORD` 注入进程环境。

```sh
npm run payload -- run ./scripts/create-owner.ts
```
