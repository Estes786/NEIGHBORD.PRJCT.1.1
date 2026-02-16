# Architecture Document
## Hyper-Local Neighborhood Agentic Platform

**Project Code Name**: `webapp`  
**Version**: 1.0.0  
**Date**: February 16, 2026  
**Status**: Architecture Design Phase

---

## 1. Executive Summary

### 1.1 Architecture Overview

This document outlines the **Decoupled Agentic Microservices Architecture** for the Hyper-Local Neighborhood Platform. The system leverages a **Free-Tier Stacking Strategy** across multiple PaaS providers while maintaining Production-Grade reliability and Enterprise-Ready scalability.

### 1.2 Core Architecture Principles

1. **Edge-First Design**: Maximize use of Cloudflare's global edge network for low latency
2. **Agentic Intelligence**: LangGraph + CrewAI untuk autonomous decision-making
3. **Cost Optimization**: Free-tier maximization dengan graceful upgrade path
4. **Privacy by Design**: End-to-end encryption, GDPR compliance, data minimization
5. **Fail-Safe Operations**: Graceful degradation, circuit breakers, fallback mechanisms

### 1.3 Technology Stack Summary

| Layer | Technology | Hosting | Cost (Free Tier) |
|-------|-----------|---------|------------------|
| **Frontend** | React + TailwindCSS | Cloudflare Pages | Unlimited |
| **API Gateway** | Hono (TypeScript) | Cloudflare Workers | 100k req/day |
| **AI Orchestrator** | LangGraph (Python) | Northflank | 500MB RAM |
| **Multi-Agent** | CrewAI (Python) | Northflank (Docker) | 500MB RAM |
| **Database** | PostgreSQL + pgvector | Supabase | 500MB storage |
| **Realtime** | WebSocket | Supabase Realtime | Unlimited |
| **LLM** | Llama 3 (Free tier) | Groq API | 14,400 req/day |
| **Storage** | Object Storage | Cloudflare R2 | 10GB/month |
| **Auth** | JWT + OAuth | Supabase Auth | 50k users |
| **CDN** | Global Edge Network | Cloudflare CDN | Unlimited |

**Total Infrastructure Cost**: **Rp 0 - Rp 500k/month** (depending on scale)

---

## 2. System Architecture

### 2.1 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│  Web Browser (Desktop)    │    Mobile Browser (iOS/Android)     │
│  React SPA + TailwindCSS  │    PWA-enabled for offline support  │
└────────────────┬──────────────────────────────┬─────────────────┘
                 │                              │
                 │ HTTPS (TLS 1.3)             │
                 ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CLOUDFLARE EDGE LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────┐         ┌───────────────────────┐        │
│  │ Cloudflare Pages │◄────────┤ Cloudflare Workers    │        │
│  │ (Static Assets)  │         │ (API Gateway + Hono)  │        │
│  └──────────────────┘         └───────────┬───────────┘        │
│           │                               │                     │
│           │  ┌────────────────────────────┼──────────────────┐ │
│           │  │ Cloudflare Services        │                  │ │
│           │  ├────────────────────────────┼──────────────────┤ │
│           └──┤ • CDN (Global Edge Cache)  │                  │ │
│              │ • DDoS Protection          │                  │ │
│              │ • WAF (Web Application FW) │                  │ │
│              │ • Rate Limiting            │                  │ │
│              │ • R2 (Object Storage)      │                  │ │
│              └────────────────────────────┘                  │ │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               │ REST API / GraphQL
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVICES LAYER                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              SUPABASE (Backend-as-a-Service)             │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │ PostgreSQL   │  │ Realtime     │  │ Auth         │  │  │
│  │  │ + pgvector   │  │ (WebSocket)  │  │ (JWT+OAuth)  │  │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │ Storage      │  │ Edge Funcs   │  │ RLS Policies │  │  │
│  │  │ (S3-like)    │  │ (Serverless) │  │ (Row Security│  │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                               │                                  │
│                               │ PostgreSQL Protocol              │
│                               ▼                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │          NORTHFLANK (Container Hosting)                  │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  ┌─────────────────────┐    ┌─────────────────────────┐ │  │
│  │  │  LangGraph Service  │    │   CrewAI Service        │ │  │
│  │  │  (AI Orchestrator)  │◄───┤   (Multi-Agent System)  │ │  │
│  │  ├─────────────────────┤    ├─────────────────────────┤ │  │
│  │  │ • Stateful Workflow │    │ • Agent Coordinator     │ │  │
│  │  │ • Intent Recognition│    │ • Task Delegation       │ │  │
│  │  │ • Context Management│    │ • Parallel Execution    │ │  │
│  │  │ • LLM Orchestration │    │ • Result Aggregation    │ │  │
│  │  └──────────┬──────────┘    └───────────┬─────────────┘ │  │
│  │             │                           │               │  │
│  │             └───────────┬───────────────┘               │  │
│  │                         │                               │  │
│  │                         │ HTTP/gRPC                     │  │
│  │                         ▼                               │  │
│  │           ┌──────────────────────────┐                 │  │
│  │           │   Shared Services        │                 │  │
│  │           ├──────────────────────────┤                 │  │
│  │           │ • Redis (Session Cache)  │                 │  │
│  │           │ • Message Queue (BullMQ) │                 │  │
│  │           │ • Metrics (Prometheus)   │                 │  │
│  │           └──────────────────────────┘                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                               │                                  │
└───────────────────────────────┼──────────────────────────────────┘
                                │
                                │ API Calls
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   THIRD-PARTY SERVICES                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌───────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │ Groq API  │  │ Midtrans │  │ Twilio   │  │ Google Maps  │  │
│  │ (LLM)     │  │ (Payment)│  │ (SMS/OTP)│  │ (Geocoding)  │  │
│  └───────────┘  └──────────┘  └──────────┘  └──────────────┘  │
│  ┌───────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │ SendGrid  │  │ Sentry   │  │ LogTail  │  │ Plausible    │  │
│  │ (Email)   │  │ (Errors) │  │ (Logs)   │  │ (Analytics)  │  │
│  └───────────┘  └──────────┘  └──────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Request Flow Example

#### Scenario: User Booking Service via AI Chat

```
1. User types: "Cariin tukang AC yang bisa sore ini"
   │
   ├─> [Client] Send message via WebSocket (Supabase Realtime)
   │
2. [Supabase] Broadcast to AI Agent listeners
   │
   ├─> [Cloudflare Worker] Trigger LangGraph endpoint
   │
3. [LangGraph Service] Process message
   │
   ├─> Intent Classification: "book_service"
   ├─> Entity Extraction: { service: "AC repair", time: "afternoon" }
   ├─> State Machine: user_input → search_providers
   │
   ├─> [LangGraph] Call CrewAI for complex task
   │
4. [CrewAI] Multi-agent execution
   │
   ├─> Agent 1 (Searcher): Query Supabase for providers
   │   └─> SELECT * FROM service_providers 
   │       WHERE category = 'AC' AND available = true
   │
   ├─> Agent 2 (Ranker): Score providers
   │   └─> Factors: distance, rating, price, availability
   │
   ├─> Agent 3 (Formatter): Create response cards
   │
5. [CrewAI] Return results to LangGraph
   │
6. [LangGraph] Generate natural language response
   │
   ├─> LLM Call (Groq API): 
   │   "Given these 3 providers, format a friendly response"
   │
   ├─> Response: "Ketemu 3 tukang AC yang available:
   │              1. Pak Budi (⭐4.8, Rp150k, 200m)
   │              2. Mas Andi (⭐4.5, Rp120k, 300m)
   │              3. Bang Yudi (⭐4.9, Rp180k, 500m)"
   │
7. [Supabase] Broadcast AI response via WebSocket
   │
8. [Client] Render message with interactive cards
   │
9. User clicks "Booking Pak Budi"
   │
   ├─> [LangGraph] State transition: search_providers → confirm_booking
   │
   ├─> [CrewAI Agent] Check Pak Budi's real-time availability
   │
   ├─> [Supabase] Create booking record (status: pending)
   │
   ├─> [Supabase] Send notification to Pak Budi via Realtime
   │
10. Pak Budi confirms booking
    │
    ├─> [Supabase] Update booking (status: confirmed)
    │
    ├─> [Supabase] Trigger Edge Function (send confirmation email)
    │
    ├─> [Client] Show success message + calendar reminder
```

**Total Latency**: 2-4 seconds (including LLM generation)

---

## 3. Frontend Architecture

### 3.1 Technology Stack

- **Framework**: React 18 (via Vite)
- **Styling**: TailwindCSS 3.4+ (via CDN)
- **State Management**: Zustand (lightweight alternative to Redux)
- **Routing**: React Router v6
- **Real-time**: Supabase Realtime Client
- **HTTP Client**: Axios (via CDN)
- **Build Tool**: Vite (for development), Cloudflare Pages (production)

### 3.2 Project Structure

```
/home/user/webapp/
├── public/
│   └── static/
│       ├── images/          # Static images
│       ├── icons/           # App icons, favicons
│       └── manifest.json    # PWA manifest
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Badge.tsx
│   │   ├── chat/            # Chat-related components
│   │   │   ├── ChatBubble.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   └── ChatList.tsx
│   │   ├── marketplace/     # Marketplace components
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── ServiceDetail.tsx
│   │   │   └── BookingForm.tsx
│   │   └── layout/          # Layout components
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       └── BottomNav.tsx
│   ├── pages/
│   │   ├── Home.tsx         # Dashboard
│   │   ├── Chat.tsx         # Chat interface
│   │   ├── Marketplace.tsx  # Service listing
│   │   ├── Profile.tsx      # User profile
│   │   └── Admin.tsx        # Admin dashboard
│   ├── stores/              # Zustand stores
│   │   ├── authStore.ts     # Authentication state
│   │   ├── chatStore.ts     # Chat state
│   │   └── marketplaceStore.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useRealtime.ts
│   │   └── useAI.ts
│   ├── services/            # API service layer
│   │   ├── api.ts           # Axios instance
│   │   ├── authService.ts
│   │   ├── chatService.ts
│   │   └── marketplaceService.ts
│   ├── utils/               # Utility functions
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   ├── types/               # TypeScript types
│   │   ├── user.ts
│   │   ├── chat.ts
│   │   └── service.ts
│   ├── App.tsx              # Root component
│   └── index.tsx            # Entry point
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # TailwindCSS configuration
└── package.json             # Dependencies
```

### 3.3 State Management Strategy

#### Global State (Zustand)
```typescript
// src/stores/authStore.ts
import create from 'zustand';

interface AuthState {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  isAuthenticated: false,
  
  login: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;
    set({ user: data.user, session: data.session, isAuthenticated: true });
  },
  
  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null, isAuthenticated: false });
  },
  
  updateProfile: async (data) => {
    // Implementation
  }
}));
```

#### Local State (React useState/useReducer)
- Component-specific UI state (modals, dropdowns, form inputs)
- Transient state that doesn't need global access

#### Server State (React Query alternative: custom hook)
```typescript
// src/hooks/useServices.ts
export function useServices(filters: ServiceFilters) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const data = await api.get('/services', { params: filters });
        setServices(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchServices();
  }, [filters]);
  
  return { services, loading, error };
}
```

### 3.4 Real-time Integration

```typescript
// src/services/realtimeService.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export class RealtimeService {
  subscribeToChat(chatId: string, callback: (message: Message) => void) {
    return supabase
      .channel(`chat:${chatId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `chat_id=eq.${chatId}`
        },
        (payload) => callback(payload.new as Message)
      )
      .subscribe();
  }
  
  sendMessage(chatId: string, content: string, userId: string) {
    return supabase
      .from('messages')
      .insert({
        chat_id: chatId,
        content,
        user_id: userId,
        created_at: new Date().toISOString()
      });
  }
}
```

---

## 4. Backend Architecture (Hono API Gateway)

### 4.1 Cloudflare Workers + Hono

```typescript
// src/index.tsx
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serveStatic } from 'hono/cloudflare-workers';
import { jwt } from 'hono/jwt';

type Bindings = {
  DB: D1Database;       // Jika pakai D1
  KV: KVNamespace;      // Session cache
  R2: R2Bucket;         // File storage
  SUPABASE_URL: string;
  SUPABASE_KEY: string;
  LANGGRAPH_URL: string;
  GROQ_API_KEY: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Middleware
app.use('/api/*', cors());
app.use('/static/*', serveStatic({ root: './public' }));

// Auth middleware untuk protected routes
app.use('/api/protected/*', async (c, next) => {
  const token = c.req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return c.json({ error: 'Unauthorized' }, 401);
  
  try {
    // Verify JWT dengan Supabase
    const { data, error } = await verifyToken(token, c.env.SUPABASE_URL, c.env.SUPABASE_KEY);
    if (error) throw error;
    c.set('user', data.user);
    await next();
  } catch (err) {
    return c.json({ error: 'Invalid token' }, 401);
  }
});

// Routes
app.get('/', (c) => {
  return c.html(/* HTML content */);
});

// AI Chat endpoint
app.post('/api/chat', async (c) => {
  const { message, userId, chatId } = await c.req.json();
  
  // Forward to LangGraph service
  const response = await fetch(`${c.env.LANGGRAPH_URL}/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, userId, chatId })
  });
  
  const data = await response.json();
  return c.json(data);
});

// Marketplace endpoints
app.get('/api/services', async (c) => {
  const { category, maxDistance, minRating } = c.req.query();
  
  // Query Supabase
  const supabaseClient = createClient(c.env.SUPABASE_URL, c.env.SUPABASE_KEY);
  const { data, error } = await supabaseClient
    .from('service_providers')
    .select('*')
    .eq('category', category)
    .gte('rating', minRating || 0)
    .limit(20);
  
  if (error) return c.json({ error: error.message }, 500);
  return c.json(data);
});

app.post('/api/bookings', async (c) => {
  const user = c.get('user');
  const { serviceId, scheduledAt } = await c.req.json();
  
  // Create booking
  const supabaseClient = createClient(c.env.SUPABASE_URL, c.env.SUPABASE_KEY);
  const { data, error } = await supabaseClient
    .from('bookings')
    .insert({
      user_id: user.id,
      service_id: serviceId,
      scheduled_at: scheduledAt,
      status: 'pending'
    })
    .select()
    .single();
  
  if (error) return c.json({ error: error.message }, 500);
  
  // Trigger notification to service provider (via Supabase Realtime)
  // ...
  
  return c.json(data, 201);
});

export default app;
```

### 4.2 API Endpoints

#### Authentication
```
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
GET  /api/auth/me
```

#### Chat & AI
```
POST /api/chat                    # Send message to AI
GET  /api/chat/:chatId/messages  # Get chat history
POST /api/chat/:chatId/messages  # Send message to chat
```

#### Marketplace
```
GET  /api/services                # List services (with filters)
GET  /api/services/:id            # Get service detail
POST /api/services                # Create service (providers only)
PUT  /api/services/:id            # Update service
GET  /api/services/search         # Search services (AI-powered)
```

#### Bookings
```
POST /api/bookings                # Create booking
GET  /api/bookings                # List user bookings
GET  /api/bookings/:id            # Get booking detail
PUT  /api/bookings/:id            # Update booking status
POST /api/bookings/:id/review     # Submit review
```

#### Community
```
GET  /api/announcements           # List announcements
POST /api/announcements           # Create announcement (admins only)
GET  /api/events                  # List community events
POST /api/events                  # Create event
```

#### Admin
```
GET  /api/admin/stats             # Dashboard statistics
GET  /api/admin/users             # User management
PUT  /api/admin/users/:id/verify  # Verify user
GET  /api/admin/transactions      # Transaction history
```

---

## 5. AI Layer Architecture

### 5.1 LangGraph Orchestrator

#### Architecture
```python
# langgraph_service/app.py
from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq
from typing import TypedDict, Annotated
import operator

# Define state
class AgentState(TypedDict):
    messages: Annotated[list, operator.add]
    user_id: str
    chat_id: str
    intent: str
    entities: dict
    context: dict
    next_action: str

# Initialize LLM
llm = ChatGroq(
    api_key=os.getenv("GROQ_API_KEY"),
    model_name="llama-3.1-70b-versatile"
)

# Define nodes
def classify_intent(state: AgentState) -> AgentState:
    """Classify user intent from message"""
    message = state["messages"][-1]["content"]
    
    prompt = f"""Classify the intent of this message:
    Message: {message}
    
    Possible intents:
    - book_service: User wants to book a service
    - ask_info: User asking for information
    - complaint: User has a complaint
    - greet: User greeting
    - other: Other intent
    
    Respond with only the intent name.
    """
    
    response = llm.invoke(prompt)
    state["intent"] = response.content.strip()
    
    return state

def extract_entities(state: AgentState) -> AgentState:
    """Extract entities like service type, time, location"""
    message = state["messages"][-1]["content"]
    
    prompt = f"""Extract entities from this message:
    Message: {message}
    
    Extract as JSON:
    {{
        "service_type": "AC repair" or null,
        "time": "afternoon" or null,
        "location": "home" or null
    }}
    """
    
    response = llm.invoke(prompt)
    state["entities"] = json.loads(response.content)
    
    return state

def route_to_crewai(state: AgentState) -> AgentState:
    """For complex tasks, delegate to CrewAI"""
    if state["intent"] == "book_service":
        # Call CrewAI service
        crewai_response = requests.post(
            f"{CREWAI_SERVICE_URL}/search_providers",
            json={
                "service_type": state["entities"]["service_type"],
                "user_id": state["user_id"],
                "location": state["context"]["user_location"]
            }
        ).json()
        
        state["context"]["search_results"] = crewai_response
        state["next_action"] = "present_options"
    else:
        state["next_action"] = "respond_directly"
    
    return state

def generate_response(state: AgentState) -> AgentState:
    """Generate natural language response"""
    if state["next_action"] == "present_options":
        results = state["context"]["search_results"]
        prompt = f"""Create a friendly response presenting these service options:
        {json.dumps(results)}
        
        Format as natural Indonesian conversation.
        """
    else:
        prompt = f"""Respond to this query naturally:
        Query: {state["messages"][-1]["content"]}
        Context: {json.dumps(state["context"])}
        """
    
    response = llm.invoke(prompt)
    state["messages"].append({
        "role": "assistant",
        "content": response.content
    })
    
    return state

# Build graph
workflow = StateGraph(AgentState)

workflow.add_node("classify_intent", classify_intent)
workflow.add_node("extract_entities", extract_entities)
workflow.add_node("route_to_crewai", route_to_crewai)
workflow.add_node("generate_response", generate_response)

workflow.set_entry_point("classify_intent")
workflow.add_edge("classify_intent", "extract_entities")
workflow.add_edge("extract_entities", "route_to_crewai")
workflow.add_edge("route_to_crewai", "generate_response")
workflow.add_edge("generate_response", END)

app = workflow.compile()

# FastAPI endpoint
from fastapi import FastAPI

api = FastAPI()

@api.post("/process")
async def process_message(request: dict):
    state = {
        "messages": [{"role": "user", "content": request["message"]}],
        "user_id": request["userId"],
        "chat_id": request["chatId"],
        "intent": "",
        "entities": {},
        "context": {},
        "next_action": ""
    }
    
    result = app.invoke(state)
    return {
        "response": result["messages"][-1]["content"],
        "intent": result["intent"],
        "entities": result["entities"]
    }
```

### 5.2 CrewAI Multi-Agent System

```python
# crewai_service/app.py
from crewai import Agent, Task, Crew
from langchain_groq import ChatGroq
from typing import List

llm = ChatGroq(
    api_key=os.getenv("GROQ_API_KEY"),
    model_name="llama-3.1-70b-versatile"
)

# Define agents
searcher_agent = Agent(
    role='Service Searcher',
    goal='Find relevant service providers based on criteria',
    backstory='You are expert at searching and filtering service providers',
    llm=llm,
    tools=[database_tool]  # Custom tool to query Supabase
)

ranker_agent = Agent(
    role='Service Ranker',
    goal='Rank service providers based on multiple factors',
    backstory='You analyze ratings, distance, price, and availability',
    llm=llm
)

coordinator_agent = Agent(
    role='Booking Coordinator',
    goal='Coordinate booking process and send notifications',
    backstory='You handle scheduling and communication',
    llm=llm,
    tools=[notification_tool, calendar_tool]
)

@api.post("/search_providers")
async def search_providers(request: dict):
    # Define tasks
    search_task = Task(
        description=f"""
        Search for {request['service_type']} providers near {request['location']}.
        Return top 5 providers with: name, rating, distance, price, availability.
        """,
        agent=searcher_agent
    )
    
    rank_task = Task(
        description="""
        Rank the providers based on:
        - Rating (40% weight)
        - Distance (30% weight)
        - Price (20% weight)
        - Availability (10% weight)
        
        Return top 3 providers.
        """,
        agent=ranker_agent
    )
    
    # Create crew
    crew = Crew(
        agents=[searcher_agent, ranker_agent],
        tasks=[search_task, rank_task],
        verbose=True
    )
    
    result = crew.kickoff()
    
    return {
        "providers": result,
        "timestamp": datetime.now().isoformat()
    }

@api.post("/coordinate_booking")
async def coordinate_booking(request: dict):
    task = Task(
        description=f"""
        Coordinate booking for user {request['user_id']} with provider {request['provider_id']}.
        
        Steps:
        1. Check provider's real-time availability
        2. Create booking record in database
        3. Send notification to provider
        4. Send confirmation to user
        5. Add to both calendars
        """,
        agent=coordinator_agent
    )
    
    crew = Crew(agents=[coordinator_agent], tasks=[task], verbose=True)
    result = crew.kickoff()
    
    return {"status": "success", "booking_id": result["booking_id"]}
```

### 5.3 LLM Provider Strategy

#### Free Tier: Groq API
- **Model**: Llama 3.1 70B Versatile
- **Rate Limit**: 14,400 requests/day (10 req/minute)
- **Cost**: $0 (free tier)
- **Use Case**: All non-premium users

#### Paid Tier: OpenAI GPT-4o
- **Model**: GPT-4o
- **Rate Limit**: Based on billing
- **Cost**: $5/1M input tokens, $15/1M output tokens
- **Use Case**: Premium users only

#### Fallback: Cached Responses
- Cache common queries (e.g., "apa itu AI assistant?")
- Use Redis/KV for caching
- TTL: 24 hours

---

## 6. Database Architecture (Supabase)

### 6.1 Schema Design

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  address TEXT,
  neighborhood VARCHAR(100),  -- RT/RW
  is_verified BOOLEAN DEFAULT FALSE,
  role VARCHAR(20) DEFAULT 'user',  -- user, provider, admin
  subscription_tier VARCHAR(20) DEFAULT 'free',  -- free, pro, family
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Service providers table
CREATE TABLE service_providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(100) NOT NULL,  -- AC, laundry, catering, etc.
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price_range VARCHAR(50),
  min_price DECIMAL(10, 2),
  max_price DECIMAL(10, 2),
  location GEOGRAPHY(POINT),  -- PostGIS for geolocation
  address TEXT,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  total_reviews INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  availability_schedule JSONB,  -- { "monday": ["09:00-17:00"], ... }
  images JSONB,  -- Array of image URLs
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create spatial index for location-based queries
CREATE INDEX idx_service_providers_location ON service_providers USING GIST(location);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider_id UUID REFERENCES service_providers(id) ON DELETE CASCADE,
  service_name VARCHAR(255) NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  completed_at TIMESTAMPTZ,
  status VARCHAR(20) DEFAULT 'pending',  -- pending, confirmed, completed, cancelled
  price DECIMAL(10, 2),
  commission DECIMAL(10, 2),  -- Platform commission (2-5%)
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider_id UUID REFERENCES service_providers(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chats table
CREATE TABLE chats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type VARCHAR(20) DEFAULT 'direct',  -- direct, group, ai_assistant
  name VARCHAR(255),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat participants table
CREATE TABLE chat_participants (
  chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  last_read_at TIMESTAMPTZ,
  PRIMARY KEY (chat_id, user_id)
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  type VARCHAR(20) DEFAULT 'text',  -- text, image, file, action_card
  metadata JSONB,  -- For action cards, buttons, etc.
  is_ai_generated BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Announcements table
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  priority VARCHAR(20) DEFAULT 'normal',  -- low, normal, high, urgent
  target_neighborhood VARCHAR(100),  -- null for all, or specific RT/RW
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  location TEXT,
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  price DECIMAL(10, 2) DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event participants table
CREATE TABLE event_participants (
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'registered',  -- registered, attended, cancelled
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (event_id, user_id)
);

-- AI context/memory table (for personalization)
CREATE TABLE ai_context (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  key VARCHAR(255) NOT NULL,
  value TEXT NOT NULL,
  embedding VECTOR(1536),  -- pgvector for semantic search
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for vector similarity search
CREATE INDEX idx_ai_context_embedding ON ai_context USING ivfflat (embedding vector_cosine_ops);

-- Transactions table (for financial tracking)
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  provider_id UUID REFERENCES service_providers(id) ON DELETE SET NULL,
  type VARCHAR(20) NOT NULL,  -- booking_payment, subscription, commission
  amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',  -- pending, success, failed
  payment_method VARCHAR(50),
  payment_gateway_ref VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 6.2 Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Users can only read/update their own profile
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Service providers visibility
CREATE POLICY "Anyone can view service providers" ON service_providers
  FOR SELECT USING (TRUE);

CREATE POLICY "Providers can update own listing" ON service_providers
  FOR UPDATE USING (auth.uid() = user_id);

-- Bookings privacy
CREATE POLICY "Users can view own bookings" ON bookings
  FOR SELECT USING (
    auth.uid() = user_id OR 
    auth.uid() = (SELECT user_id FROM service_providers WHERE id = provider_id)
  );

CREATE POLICY "Users can create bookings" ON bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Messages visibility (only chat participants)
CREATE POLICY "Chat participants can view messages" ON messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM chat_participants 
      WHERE chat_id = messages.chat_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Chat participants can send messages" ON messages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM chat_participants 
      WHERE chat_id = messages.chat_id AND user_id = auth.uid()
    )
  );
```

### 6.3 Database Functions (Stored Procedures)

```sql
-- Function to update provider rating
CREATE OR REPLACE FUNCTION update_provider_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE service_providers
  SET 
    rating = (
      SELECT AVG(rating)::DECIMAL(3, 2)
      FROM reviews
      WHERE provider_id = NEW.provider_id
    ),
    total_reviews = (
      SELECT COUNT(*)
      FROM reviews
      WHERE provider_id = NEW.provider_id
    )
  WHERE id = NEW.provider_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_provider_rating
AFTER INSERT ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_provider_rating();

-- Function to calculate distance between user and provider
CREATE OR REPLACE FUNCTION nearby_providers(
  user_lat FLOAT,
  user_lng FLOAT,
  max_distance_km FLOAT DEFAULT 5.0,
  service_category VARCHAR DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  name VARCHAR,
  category VARCHAR,
  rating DECIMAL,
  distance_km FLOAT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    sp.id,
    sp.name,
    sp.category,
    sp.rating,
    ST_Distance(
      sp.location::geography,
      ST_MakePoint(user_lng, user_lat)::geography
    ) / 1000 AS distance_km
  FROM service_providers sp
  WHERE 
    (service_category IS NULL OR sp.category = service_category) AND
    ST_DWithin(
      sp.location::geography,
      ST_MakePoint(user_lng, user_lat)::geography,
      max_distance_km * 1000
    ) AND
    sp.is_available = TRUE
  ORDER BY distance_km ASC
  LIMIT 20;
END;
$$ LANGUAGE plpgsql;
```

---

## 7. Deployment Architecture

### 7.1 Environment Strategy

#### Development (Local)
- **Frontend**: Vite dev server (http://localhost:5173)
- **Backend**: Wrangler pages dev (http://localhost:3000)
- **LangGraph**: Local Python server (http://localhost:8000)
- **CrewAI**: Local Python server (http://localhost:8001)
- **Database**: Supabase remote (shared staging DB)

#### Staging (Pre-production)
- **Frontend**: Cloudflare Pages (branch: staging)
- **Backend**: Cloudflare Workers (staging environment)
- **LangGraph/CrewAI**: Northflank (staging project)
- **Database**: Supabase (staging project)

#### Production
- **Frontend**: Cloudflare Pages (branch: main)
- **Backend**: Cloudflare Workers (production environment)
- **LangGraph/CrewAI**: Northflank (production project with autoscaling)
- **Database**: Supabase (production project with replicas)

### 7.2 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: webapp
          directory: dist
          branch: main
  
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy Workers
        run: |
          npm install -g wrangler
          wrangler deploy --env production
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
  
  deploy-ai-services:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build and push Docker images
        run: |
          docker build -t ghcr.io/${{ github.repository }}/langgraph:latest ./langgraph_service
          docker build -t ghcr.io/${{ github.repository }}/crewai:latest ./crewai_service
          echo ${{ secrets.GITHUB_TOKEN }} | docker login ghcr.io -u ${{ github.actor }} --password-stdin
          docker push ghcr.io/${{ github.repository }}/langgraph:latest
          docker push ghcr.io/${{ github.repository }}/crewai:latest
      
      - name: Deploy to Northflank
        uses: northflank/deploy-action@v1
        with:
          token: ${{ secrets.NORTHFLANK_TOKEN }}
          project: webapp
          services: langgraph,crewai
```

### 7.3 Monitoring & Observability

#### Application Monitoring
- **Service**: Sentry (free tier: 5k events/month)
- **Metrics**: 
  - Error rate
  - Response time (p50, p95, p99)
  - Success rate

#### Infrastructure Monitoring
- **Cloudflare Analytics**: Built-in, free
- **Supabase Dashboard**: Real-time DB metrics
- **Northflank Metrics**: CPU, memory, network usage

#### Logging Strategy
```typescript
// Structured logging
const logger = {
  info: (message: string, meta?: object) => {
    console.log(JSON.stringify({
      level: 'info',
      message,
      timestamp: new Date().toISOString(),
      ...meta
    }));
  },
  
  error: (message: string, error: Error, meta?: object) => {
    console.error(JSON.stringify({
      level: 'error',
      message,
      error: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      ...meta
    }));
    
    // Send to Sentry
    Sentry.captureException(error, { extra: meta });
  }
};
```

#### Alerting Rules
- **Critical**: Response time > 5s (Sentry alert)
- **High**: Error rate > 5% (Sentry alert)
- **Medium**: Database CPU > 80% (Supabase email)
- **Low**: Unusual traffic spike (Cloudflare notification)

---

## 8. Security Architecture

### 8.1 Authentication Flow

```
1. User submits email + password
   │
2. [Client] Hash password with bcrypt client-side (optional, for extra security)
   │
3. [Cloudflare Worker] Forward to Supabase Auth
   │
4. [Supabase] Verify credentials
   │
   ├─ Valid → Generate JWT (access token + refresh token)
   │
   └─ Invalid → Return 401 error
   │
5. [Client] Store tokens in localStorage
   │
6. Subsequent requests: Include JWT in Authorization header
   │
7. [Cloudflare Worker] Verify JWT signature using Supabase public key
   │
   ├─ Valid → Allow request, inject user context
   │
   └─ Invalid/Expired → Return 401, trigger refresh flow
```

### 8.2 Authorization (RBAC)

```typescript
enum Role {
  USER = 'user',
  PROVIDER = 'provider',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin'
}

const permissions = {
  [Role.USER]: [
    'read:services',
    'create:booking',
    'read:own_bookings',
    'create:review'
  ],
  [Role.PROVIDER]: [
    ...permissions[Role.USER],
    'create:service',
    'update:own_service',
    'read:provider_bookings'
  ],
  [Role.ADMIN]: [
    ...permissions[Role.PROVIDER],
    'create:announcement',
    'read:all_users',
    'update:user_verification',
    'read:analytics'
  ],
  [Role.SUPER_ADMIN]: ['*']  // All permissions
};

function hasPermission(userRole: Role, requiredPermission: string): boolean {
  const userPermissions = permissions[userRole];
  return userPermissions.includes('*') || userPermissions.includes(requiredPermission);
}
```

### 8.3 Data Encryption

#### At Rest
- **Database**: Supabase uses AES-256 encryption for data at rest
- **File Storage**: Cloudflare R2 uses AES-256
- **Secrets**: Stored in Cloudflare Workers environment variables (encrypted)

#### In Transit
- **TLS 1.3**: All API communications use TLS 1.3
- **WebSocket**: WSS (WebSocket Secure) for real-time chat
- **Certificate**: Cloudflare automatic SSL/TLS certificates

#### End-to-End Encryption (for private messages)
```typescript
// Client-side encryption for sensitive messages
import { encrypt, decrypt } from 'crypto-js';

async function sendPrivateMessage(content: string, recipientPublicKey: string) {
  const encryptedContent = encrypt(content, recipientPublicKey);
  
  await supabase.from('messages').insert({
    content: encryptedContent,
    is_encrypted: true
  });
}

async function readPrivateMessage(encryptedContent: string, userPrivateKey: string) {
  return decrypt(encryptedContent, userPrivateKey);
}
```

### 8.4 Rate Limiting

```typescript
// Rate limiting with Cloudflare Workers KV
async function checkRateLimit(userId: string, action: string, limit: number, window: number) {
  const key = `ratelimit:${userId}:${action}`;
  const current = await KV.get(key);
  
  if (current && parseInt(current) >= limit) {
    throw new Error('Rate limit exceeded');
  }
  
  const newCount = current ? parseInt(current) + 1 : 1;
  await KV.put(key, newCount.toString(), { expirationTtl: window });
  
  return true;
}

// Usage
app.post('/api/chat', async (c) => {
  const user = c.get('user');
  
  // Limit: 60 messages per minute
  await checkRateLimit(user.id, 'chat', 60, 60);
  
  // Process message...
});
```

### 8.5 Input Validation & Sanitization

```typescript
import { z } from 'zod';

const bookingSchema = z.object({
  serviceId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  notes: z.string().max(500).optional()
});

app.post('/api/bookings', async (c) => {
  const body = await c.req.json();
  
  try {
    const validated = bookingSchema.parse(body);
    // Process validated data...
  } catch (error) {
    return c.json({ error: 'Invalid input', details: error.errors }, 400);
  }
});
```

---

## 9. Performance Optimization

### 9.1 Caching Strategy

#### Edge Caching (Cloudflare CDN)
```typescript
// Cache static assets aggressively
app.get('/static/*', serveStatic({ 
  root: './public',
  cacheControl: 'public, max-age=31536000, immutable'
}));

// Cache API responses (with smart invalidation)
app.get('/api/services', async (c) => {
  const cacheKey = `services:${c.req.query('category')}:${c.req.query('location')}`;
  
  // Check cache first
  const cached = await c.env.KV.get(cacheKey);
  if (cached) {
    return c.json(JSON.parse(cached), 200, {
      'Cache-Control': 'public, max-age=300',  // 5 minutes
      'X-Cache': 'HIT'
    });
  }
  
  // Fetch from database
  const data = await fetchServices();
  
  // Cache for 5 minutes
  await c.env.KV.put(cacheKey, JSON.stringify(data), { expirationTtl: 300 });
  
  return c.json(data, 200, {
    'Cache-Control': 'public, max-age=300',
    'X-Cache': 'MISS'
  });
});
```

#### Application-Level Caching
- **AI Responses**: Cache common questions (e.g., "apa itu RT?")
- **User Sessions**: Cache user profile in KV (5-minute TTL)
- **Service Listings**: Cache by category + location (5-minute TTL)

### 9.2 Database Query Optimization

```sql
-- Use indexes for frequent queries
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_provider_id ON bookings(provider_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_messages_chat_id_created_at ON messages(chat_id, created_at DESC);

-- Use partial indexes for common filters
CREATE INDEX idx_service_providers_available ON service_providers(category, rating DESC) 
WHERE is_available = TRUE;

-- Use covering indexes to avoid table lookups
CREATE INDEX idx_bookings_list ON bookings(user_id, status, scheduled_at DESC) 
INCLUDE (service_name, price);
```

### 9.3 Frontend Performance

#### Code Splitting
```typescript
// Lazy load routes
import { lazy, Suspense } from 'react';

const Marketplace = lazy(() => import('./pages/Marketplace'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/Admin'));

<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/marketplace" element={<Marketplace />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/admin" element={<Admin />} />
  </Routes>
</Suspense>
```

#### Image Optimization
```html
<!-- Use modern formats with fallbacks -->
<picture>
  <source srcset="/images/hero.webp" type="image/webp">
  <source srcset="/images/hero.jpg" type="image/jpeg">
  <img src="/images/hero.jpg" alt="Hero" loading="lazy" decoding="async">
</picture>

<!-- Responsive images -->
<img 
  srcset="
    /images/service-small.webp 480w,
    /images/service-medium.webp 768w,
    /images/service-large.webp 1200w
  "
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  src="/images/service-medium.webp"
  alt="Service"
  loading="lazy"
>
```

---

## 10. Disaster Recovery & Business Continuity

### 10.1 Backup Strategy

#### Database Backups (Supabase)
- **Frequency**: Daily automatic backups (included in free tier)
- **Retention**: 7 days (free tier), 30 days (paid tier)
- **Manual Backups**: Before major schema changes

#### Code Backups
- **Git**: All code versioned in GitHub
- **Cloudflare Workers**: Automatic versioning (rollback available)
- **Docker Images**: Stored in GitHub Container Registry

### 10.2 Failover Procedures

#### Scenario 1: Cloudflare Workers Down
```
1. Cloudflare has 100% SLA, extremely rare
2. If down: Users see static error page from Cloudflare Pages
3. Backend falls back to direct Supabase calls (slower but functional)
4. Monitoring alerts team immediately
5. ETA: < 5 minutes (Cloudflare auto-recovery)
```

#### Scenario 2: Supabase Database Down
```
1. Read-only mode activated (use cached data)
2. Write operations queued in Workers KV
3. Show banner: "Some features temporarily unavailable"
4. Monitor Supabase status page
5. Once recovered: Replay queued operations
6. ETA: < 1 hour (Supabase SLA)
```

#### Scenario 3: AI Services (LangGraph/CrewAI) Down
```
1. Graceful degradation: Disable AI chat button
2. Fallback to manual marketplace browsing
3. Show message: "AI Assistant temporarily offline"
4. Restart services on Northflank
5. ETA: < 10 minutes
```

### 10.3 Data Recovery Procedures

```bash
# Restore database from backup
supabase db restore --project-ref <PROJECT_REF> --backup-id <BACKUP_ID>

# Verify data integrity
psql -h db.project.supabase.co -U postgres -d postgres -c "
  SELECT 
    COUNT(*) AS total_users,
    COUNT(CASE WHEN created_at::date = CURRENT_DATE THEN 1 END) AS new_today
  FROM users;
"

# Rollback Cloudflare Workers deployment
wrangler rollback --name webapp --message "Rollback to previous version"
```

---

## 11. Scalability Plan

### 11.1 Current Capacity (Free Tier)

| Service | Free Tier Limit | Estimated Capacity |
|---------|----------------|-------------------|
| **Cloudflare Workers** | 100k req/day | ~2,000 DAU |
| **Supabase DB** | 500MB storage | ~10,000 users |
| **Supabase Auth** | 50k active users | 50,000 users |
| **Groq API** | 14,400 req/day | ~1,000 AI queries/day |
| **Northflank** | 500MB RAM | ~100 concurrent AI tasks |

### 11.2 Scaling Triggers

| Metric | Threshold | Action |
|--------|-----------|--------|
| **Workers requests** | > 80k/day | Upgrade to Paid plan ($5/10M req) |
| **DB storage** | > 400MB | Upgrade to Supabase Pro ($25/month) |
| **AI queries** | > 10k/day | Migrate to OpenAI API with billing |
| **Concurrent users** | > 1,000 | Add read replicas (Supabase) |

### 11.3 Horizontal Scaling Strategy

#### Phase 1: Vertical Scaling (Month 1-3)
- Upgrade Northflank to 1GB RAM ($10/month)
- Enable Supabase connection pooling
- Implement aggressive caching

#### Phase 2: Horizontal Scaling (Month 4-6)
- Deploy multiple LangGraph instances (load balanced)
- Use Supabase read replicas for queries
- Implement CDN for heavy assets

#### Phase 3: Multi-Region (Month 7+)
- Deploy workers globally (Cloudflare auto)
- Database replication (Supabase Pro feature)
- Regional LLM providers (reduce latency)

---

## 12. Cost Projections

### 12.1 Infrastructure Costs (Monthly)

| Service | Free Tier | Month 1-3 | Month 4-6 | Month 7-12 |
|---------|-----------|-----------|-----------|------------|
| **Cloudflare Pages** | $0 | $0 | $0 | $0 |
| **Cloudflare Workers** | $0 | $0 | $5 | $10 |
| **Supabase** | $0 | $0 | $25 | $25 |
| **Northflank** | $0 | $10 | $20 | $50 |
| **Groq API** | $0 | $0 | $0 | $0 |
| **OpenAI API** | $0 | $0 | $50 | $200 |
| **Monitoring (Sentry)** | $0 | $0 | $29 | $29 |
| **Email (SendGrid)** | $0 | $0 | $0 | $15 |
| **SMS (Twilio)** | $0 | $10 | $20 | $50 |
| **Total** | **$0** | **$20** | **$149** | **$379** |

### 12.2 Break-Even Analysis

**Assumptions**:
- Infrastructure cost: Rp 380k/month (Month 7-12)
- Average revenue per user (ARPU): Rp 5k/month
- Break-even users: 380k / 5k = **76 paying users**

**Reality Check**:
- Target: 2,000 users total
- 5% conversion rate = 100 paying users
- Revenue: 100 × Rp 25k = Rp 2.5 juta
- Profit: Rp 2.5 juta - Rp 380k = **Rp 2.12 juta/month** 🎉

---

## 13. Technical Debt Management

### 13.1 Known Limitations (Current Architecture)

1. **AI Token Costs**: Groq free tier insufficient untuk > 1,000 users
   - **Mitigation**: Implement aggressive caching, upgrade to OpenAI API when needed
   
2. **No CDN for AI Services**: Northflank is single-region (EU/US)
   - **Mitigation**: Use Cloudflare Workers as caching proxy
   
3. **Manual Database Migrations**: Supabase doesn't auto-migrate
   - **Mitigation**: Use migration scripts in CI/CD pipeline
   
4. **Limited Observability**: No distributed tracing
   - **Mitigation**: Add OpenTelemetry in Phase 2

### 13.2 Refactoring Priorities (Post-MVP)

**Priority 1 (Month 4-6)**:
- Migrate to monorepo structure (Nx or Turborepo)
- Implement comprehensive E2E testing (Playwright)
- Add distributed tracing (OpenTelemetry)

**Priority 2 (Month 7-9)**:
- Migrate to GraphQL API (Hasura on top of Supabase)
- Implement event-driven architecture (Kafka or RabbitMQ)
- Add mobile apps (React Native)

**Priority 3 (Month 10-12)**:
- Implement microservices architecture (split LangGraph/CrewAI)
- Add ML-powered recommendations (collaborative filtering)
- Build custom LLM fine-tuned for Indonesian neighborhood context

---

## Document Control

**Version History**:
- v1.0.0 (Feb 16, 2026): Initial Architecture Document

**Related Documents**:
- Product Requirements Document (PRD.md)
- Design Document (DESIGN.md)
- TODO Document (TODO.md)

**Architecture Diagrams**:
- High-Level Architecture: See Section 2.1
- Database Schema: See Section 6.1
- Request Flow: See Section 2.2

**Status**: ✅ Ready for Implementation

---

*End of Architecture Document*
