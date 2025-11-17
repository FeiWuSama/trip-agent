# AI旅行助手前端项目

这是一个基于Vue3的前端项目，包含两个AI聊天应用：AI旅游规划大师和AI超级智能体。

## 项目结构

```
trip-agent-front/
├── src/
│   ├── components/          # 公共组件
│   ├── views/              # 页面组件
│   │   ├── Home.vue        # 主页
│   │   ├── TripMaster.vue  # AI旅游规划大师页面
│   │   └── ManuChat.vue    # AI超级智能体页面
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── utils/              # 工具函数
│   │   └── api.js          # API请求和SSE处理
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── index.html              # HTML模板
├── vite.config.js          # Vite配置
└── package.json            # 项目依赖
```

## 功能特点

### 主页
- 提供两个应用的入口
- 美观的卡片式布局
- 响应式设计

### AI旅游规划大师
- 聊天室界面，用户消息在右侧，AI消息在左侧
- 自动生成唯一的聊天ID
- 通过SSE方式实时接收AI响应
- 支持多行输入和回车发送

### AI超级智能体
- 与旅游规划大师相似的聊天界面
- 调用不同的后端接口
- 实时显示对话内容

## 技术栈

- Vue 3
- Vue Router 4
- Axios
- Vite
- SSE (Server-Sent Events)

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

## API接口

项目已配置反向代理，将`/api`请求转发到`http://localhost:8152`。

### AI旅游规划大师接口
- 端点：`/api/ai/trip_master/chat/sse`
- 方法：GET
- 参数：
  - `message`: 用户消息
  - `chatId`: 聊天会话ID

### AI超级智能体接口
- 端点：`/api/ai/manus/chat`
- 方法：GET
- 参数：
  - `message`: 用户消息

## 注意事项

- 确保后端服务运行在`http://localhost:8152`
- SSE连接在组件卸载时会自动关闭
- 输入框支持Shift+Enter换行，Enter发送消息
- 项目已配置响应式设计，支持移动端访问