# AI工作助手 - 技术架构文档

## 1. Architecture Design

```mermaid
flowchart TD
    subgraph Frontend
        A[React Components] --> B[Zustand Store]
        B --> C[API Client]
    end
    
    subgraph Backend
        D[Express Server] --> E[LLM Integration]
        D --> F[Data Storage]
    end
    
    subgraph External Services
        G[OpenAI API]
        H[WeChat Auth]
    end
    
    C --> D
    E --> G
    D --> H
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- Backend: Express@4 + TypeScript
- State Management: Zustand
- Icons: lucide-react
- API: RESTful endpoints

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，功能入口 |
| /chat | AI聊天界面 |
| /knowledge | 产品知识展示 |
| /interview | 面试辅导 |
| /resume | 简历分析 |

## 4. API Definitions

### 4.1 Chat API
- POST `/api/chat` - 发送消息获取AI回复
  ```typescript
  interface ChatRequest {
    message: string;
    history: ChatMessage[];
  }
  
  interface ChatResponse {
    response: string;
  }
  ```

### 4.2 Knowledge API
- GET `/api/knowledge` - 获取产品知识列表
- GET `/api/knowledge/:id` - 获取知识详情

### 4.3 Interview API
- GET `/api/interview/questions` - 获取面试问题列表
- POST `/api/interview/simulate` - 模拟面试

### 4.4 Resume API
- POST `/api/resume/analyze` - 分析简历

## 5. Server Architecture Diagram

```mermaid
flowchart TD
    A[Controller] --> B[Service]
    B --> C[LLM Client]
    B --> D[Data Repository]
    D --> E[(Database)]
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    USER {
        id string PK
        name string
        avatar string
        wechat_id string
        created_at datetime
    }
    
    CHAT_SESSION {
        id string PK
        user_id string FK
        title string
        created_at datetime
    }
    
    CHAT_MESSAGE {
        id string PK
        session_id string FK
        content string
        role string
        created_at datetime
    }
    
    KNOWLEDGE {
        id string PK
        title string
        category string
        content text
        created_at datetime
    }
    
    INTERVIEW_QUESTION {
        id string PK
        category string
        question string
        answer_framework text
        created_at datetime
    }
    
    USER ||--o{ CHAT_SESSION : has
    CHAT_SESSION ||--o{ CHAT_MESSAGE : contains
```

### 6.2 Data Definition Language
```sql
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    name TEXT,
    avatar TEXT,
    wechat_id TEXT UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id),
    title TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_messages (
    id TEXT PRIMARY KEY,
    session_id TEXT REFERENCES chat_sessions(id),
    content TEXT,
    role TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE knowledge (
    id TEXT PRIMARY KEY,
    title TEXT,
    category TEXT,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE interview_questions (
    id TEXT PRIMARY KEY,
    category TEXT,
    question TEXT,
    answer_framework TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 7. WeChat Integration
- 使用微信开放平台进行OAuth2授权登录
- 获取用户基本信息（昵称、头像）
- 支持微信扫码登录