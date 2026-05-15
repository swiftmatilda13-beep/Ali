## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层 (React + TypeScript)"]
        Pages["页面组件"]
        Components["通用组件"]
        Hooks["自定义Hooks"]
        Store["Zustand状态管理"]
    end
    subgraph Backend["后端层 (Express.js)"]
        Router["路由层"]
        Service["服务层"]
        DataLayer["数据层 (JSON文件)"]
    end
    Pages --> Components
    Pages --> Hooks
    Pages --> Store
    Pages -->|"HTTP请求"| Router
    Router --> Service
    Service --> DataLayer
```

## 2. 技术选型

- **前端**：React@18 + TypeScript + TailwindCSS@3 + Vite
- **状态管理**：Zustand
- **路由**：react-router-dom@6
- **图标**：lucide-react
- **后端**：Express@4 + TypeScript
- **数据存储**：JSON文件（知识库数据）
- **初始化工具**：vite-init (react-express-ts模板)

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| / | 首页 | 品牌展示与功能导航 |
| /chat | AI保险顾问 | 智能对话式保险咨询 |
| /knowledge | 保险知识库 | 险种百科与术语词典 |
| /analysis | 蚁小保产品分析 | 产品功能与运营数据分析 |
| /interview | 面试备战 | 行业趋势与面试题库 |

## 4. API定义

### 4.1 聊天接口

```
POST /api/chat
```

请求体：
```typescript
interface ChatRequest {
  message: string;
  conversationId?: string;
}
```

响应体：
```typescript
interface ChatResponse {
  reply: string;
  conversationId: string;
  relatedTopics?: string[];
  timestamp: number;
}
```

### 4.2 知识库接口

```
GET /api/knowledge/categories
GET /api/knowledge/terms?category=string
GET /api/knowledge/faq
GET /api/knowledge/guides
```

### 4.3 分析数据接口

```
GET /api/analysis/product
GET /api/analysis/metrics
GET /api/analysis/journey
```

### 4.4 面试数据接口

```
GET /api/interview/questions
GET /api/interview/trends
```

## 5. 数据模型

### 5.1 保险知识分类

```typescript
interface InsuranceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
  suitableFor: string[];
  commonProducts: string[];
}

interface InsuranceTerm {
  id: string;
  term: string;
  category: string;
  definition: string;
  plainLanguage: string;
  example: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
}
```

### 5.2 对话记录

```typescript
interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
```

### 5.3 运营数据

```typescript
interface AnalysisMetrics {
  totalUsers: number;
  avgDialogRounds: number;
  partnerCompanies: number;
  dailyServiceUsers: number;
  keyFeatures: Feature[];
  userJourney: JourneyStep[];
}
```

## 6. 目录结构

```
/workspace/
├── src/
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatBubble.tsx
│   │   ├── KnowledgeCard.tsx
│   │   ├── MetricCard.tsx
│   │   └── ...
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Chat.tsx
│   │   ├── Knowledge.tsx
│   │   ├── Analysis.tsx
│   │   └── Interview.tsx
│   ├── hooks/
│   │   ├── useChat.ts
│   │   └── useKnowledge.ts
│   ├── store/
│   │   └── chatStore.ts
│   ├── utils/
│   │   └── api.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── api/
│   ├── routes/
│   │   ├── chat.ts
│   │   ├── knowledge.ts
│   │   ├── analysis.ts
│   │   └── interview.ts
│   ├── data/
│   │   ├── insurance-knowledge.json
│   │   ├── analysis-metrics.json
│   │   └── interview-questions.json
│   ├── services/
│   │   └── chatService.ts
│   └── index.ts
├── .trae/documents/
│   ├── PRD.md
│   └── TECHNICAL.md
└── package.json
```