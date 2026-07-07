# Stack Overflow 克隆项目 - 前端

[![Version](https://img.shields.io/static/v1?label=version&message=2.0.0&color=blue)](https://shields.io/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](https://shields.io/)

## 项目简介

本项目是一个 Stack Overflow 的克隆版本，是一个面向程序员的问答社区网站。用户可以在这里提问、回答问题、评论、投票，并通过标签系统组织和发现内容。

**后端代码仓库**: [Stackoverflow-Clone-Backend](https://github.com/Mayank0255/Stackoverflow-Clone-Backend)

**线上演示**: [stackoverflow-clone-client.vercel.app](https://stackoverflow-clone-client.vercel.app)

## 技术架构

### 前端技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React.js | ^17.0.2 | 前端框架 |
| Redux | ^4.1.2 | 状态管理 |
| React Router DOM | ^5.3.0 | 路由管理 |
| SASS | ^1.45.2 | CSS 预处理器 |
| Axios | ^0.24.0 | HTTP 请求库 |
| Moment.js | ^2.29.4 | 日期处理 |
| Material UI | ^5.5.0 | UI 组件库 |
| Stack Overflow Stacks Icons | ^2.25.1 | 图标库 |

### 项目架构

```
src/
├── api/              # API 接口层
├── assets/           # 静态资源
├── components/       # 通用组件
│   ├── atoms/        # 原子组件
│   ├── molecules/    # 分子组件
│   └── organisms/    # 组织组件
├── config/           # 配置文件
├── hooks/            # 自定义 Hooks
├── modules/          # 页面模块
├── redux/            # Redux 状态管理
└── utils/            # 工具函数
```

## 页面模块

### 首页 (HomePage)
- 展示热门问题列表
- 支持按时间筛选（今日/本周/本月/本年）
- 分页功能
- 提问入口

### 问题列表页 (QuestionsPage)
- 展示所有问题
- 支持搜索功能
- 支持排序（最新/热门/浏览量/最早）
- 分页功能

### 问题详情页 (Post)
- 展示问题详情
- 回答列表
- 评论功能
- 投票计数

### 提问页 (PostForm)
- Markdown 编辑器
- 标签选择
- 表单验证

### 标签页 (AllTagsPage / TagPage)
- 标签列表
- 标签搜索和排序
- 标签详情及相关问题

### 用户页 (AllUsersPage / ProfilePage)
- 用户列表
- 用户搜索和排序
- 用户个人资料
- 用户活动记录

### 认证页 (Login / Register)
- 用户注册
- 用户登录
- 表单验证

## API 接口设计

### 认证接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/auth` | GET | 获取当前用户信息 |
| `/api/auth` | POST | 用户登录 |
| `/api/users` | POST | 用户注册 |

### 用户接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/users` | GET | 获取所有用户列表 |
| `/api/users/{id}` | GET | 获取用户详情 |

### 问题接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/posts` | GET | 获取所有问题 |
| `/api/posts/{id}` | GET | 获取问题详情 |
| `/api/posts` | POST | 创建新问题 |
| `/api/posts/{id}` | DELETE | 删除问题 |
| `/api/posts/tag/{tagName}` | GET | 获取标签相关问题 |

### 回答接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/posts/answers/{id}` | GET | 获取问题的所有回答 |
| `/api/posts/answers/{postId}` | POST | 创建回答 |
| `/api/posts/answers/{answerId}` | DELETE | 删除回答 |

### 评论接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/posts/comments/{id}` | GET | 获取评论列表 |
| `/api/posts/comments/{postId}` | POST | 创建评论 |
| `/api/posts/comments/{commentId}` | DELETE | 删除评论 |

### 标签接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/tags` | GET | 获取所有标签 |
| `/api/tags/{tagName}` | GET | 获取标签详情 |

### 投票接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/posts/vote/{id}` | POST | 问题投票（upvote/downvote） |
| `/api/posts/answers/vote/{id}` | POST | 回答投票（upvote/downvote） |

## 功能特性

- **用户认证**: 注册、登录、退出
- **问题管理**: 创建、查看、删除问题
- **回答管理**: 创建、查看、删除回答
- **评论管理**: 创建、查看、删除评论
- **标签系统**: 标签分类、搜索、筛选
- **投票系统**: 问题和回答的点赞/点踩功能
- **搜索功能**: 问题搜索
- **排序筛选**: 多维度排序和筛选
- **分页功能**: 列表分页
- **响应式设计**: 支持移动端

## 快速开始

### 环境要求

- Node.js >= 10.12.8
- npm >= 6.8.5

### 安装步骤

1. **克隆项目**

```bash
git clone https://github.com/Mayank0255/Stackoverflow-Clone-Frontend.git
cd Stackoverflow-Clone-Frontend
```

2. **安装依赖**

```bash
npm install
```

3. **配置环境变量**

创建 `.env` 文件：

```bash
REACT_APP_API_URL=https://stackoverflow-clone-api.onrender.com
```

可选的后端地址：
- https://stackoverflow-clone-api.onrender.com (主地址)
- https://stackoverflow-clone-backend.herokuapp.com (备用地址)

4. **启动开发服务器**

```bash
npm start
```

应用将在 http://localhost:3000 运行。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `build/` 目录。

## Docker 部署

项目支持 Docker 部署，根目录下提供了 `Dockerfile`。

```bash
# 构建镜像
docker build -t stackoverflowclone .

# 运行容器
docker run -d -p 3000:3000 stackoverflowclone
```

## 项目结构说明

### 组件层级

- **Atoms**: 最小的组件单元，如按钮、输入框等
- **Molecules**: 由多个原子组件组合而成，如搜索框、用户卡片等
- **Organisms**: 复杂组件，如头部导航、侧边栏、表单等
- **Modules**: 页面级组件，包含完整的页面逻辑

### 状态管理

使用 Redux 进行全局状态管理，分为以下模块：
- `auth`: 用户认证状态
- `posts`: 问题数据
- `answers`: 回答数据
- `comments`: 评论数据
- `tags`: 标签数据
- `users`: 用户数据
- `alert`: 提示信息

## 贡献指南

请参阅 `CONTRIBUTING.md` 文件了解贡献规范。

## 许可证

MIT License - 请参阅 `LICENSE` 文件了解详情。