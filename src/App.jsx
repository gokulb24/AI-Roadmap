import { useState } from "react";

const PHASES = [
  { id: 1, label: "Phase 1", title: "LLM Foundations", days: [1,18], color: "#38BDF8", dim: "#0C2A3A" },
  { id: 2, label: "Phase 2", title: "Agentic AI", days: [19,42], color: "#C084FC", dim: "#1A0A2E" },
  { id: 3, label: "Phase 3", title: "LLMOps & Deploy", days: [43,60], color: "#34D399", dim: "#052A1A" },
  { id: 4, label: "Phase 4", title: "Frontier & Portfolio", days: [61,70], color: "#FBBF24", dim: "#2A1800" },
];

function getPhase(day) {
  return PHASES.find(p => day >= p.days[0] && day <= p.days[1]);
}

const DAYS = [
  // ─────────────────── PHASE 1: LLM FOUNDATIONS (Days 1–18) ───────────────────
  {
    day: 1,
    topic: "Python Async & HTTP Foundations for AI",
    subtopics: ["asyncio event loop, await/async patterns", "httpx async client vs requests", "aiohttp basics", "Structured concurrency with TaskGroup"],
    project: "Async LLM ping tool — hit Anthropic API concurrently with 5 prompts, measure latency per call",
    resource: "Python asyncio docs + Real Python async guide",
    outcome: "You can write fully async Python code and understand why it matters for AI backends"
  },
  {
    day: 2,
    topic: "Anthropic SDK Deep Dive",
    subtopics: ["Client init, API key management, env vars", "anthropic.Anthropic() vs AsyncAnthropic()", "messages.create() params in full", "Error types: APIError, RateLimitError, APITimeoutError"],
    project: "Wrapper class with auto-retry (exponential backoff) + request logging",
    resource: "Anthropic Python SDK GitHub + official docs",
    outcome: "Production-safe Anthropic client you can reuse across all future projects"
  },
  {
    day: 3,
    topic: "OpenAI SDK + Multi-Provider Pattern",
    subtopics: ["openai.AsyncOpenAI() client", "Chat completions API params", "Provider abstraction layer design", "Fallback logic: Claude → GPT-4o on failure"],
    project: "LLMRouter class — takes model name, routes to correct provider, unified response schema",
    resource: "OpenAI Python SDK docs + cookbook",
    outcome: "Never locked to one provider — swap models without changing app code"
  },
  {
    day: 4,
    topic: "Streaming Responses",
    subtopics: ["stream=True, async iteration over chunks", "Server-Sent Events (SSE) protocol", "Delta vs full content accumulation", "Handling stream interruptions gracefully"],
    project: "FastAPI endpoint that streams Claude's response token-by-token to the browser",
    resource: "Anthropic streaming docs + FastAPI StreamingResponse",
    outcome: "Working streaming API — foundation for every chat/agent UI"
  },
  {
    day: 5,
    topic: "Prompt Engineering I — Core Patterns",
    subtopics: ["Zero-shot vs few-shot with real examples", "Role prompting and persona injection", "Instruction hierarchy: system > user > assistant", "Negative constraints and what NOT to do patterns"],
    project: "Prompt comparison harness — test 5 prompt variants on same task, score outputs",
    resource: "Anthropic prompt engineering docs + DAIR.AI guide",
    outcome: "Intuition for writing prompts that actually work vs sounding good"
  },
  {
    day: 6,
    topic: "Prompt Engineering II — Advanced",
    subtopics: ["Chain-of-thought (CoT) and zero-shot CoT", "Self-consistency: sample N, majority vote", "ReAct pattern: Reason + Act interleaved", "Meta-prompting: ask the model to improve your prompt"],
    project: "Self-consistency solver — 5 samples on a reasoning task, aggregate best answer",
    resource: "Wei et al. CoT paper + Yao et al. ReAct paper",
    outcome: "Can reliably improve model accuracy on complex tasks without fine-tuning"
  },
  {
    day: 7,
    topic: "Structured Outputs & Pydantic",
    subtopics: ["JSON mode vs tool use for extraction", "Pydantic v2 models: validators, field types", "Instructor library for LLM output parsing", "Retry on validation failure pattern"],
    project: "Resume parser — input raw text, output structured Pydantic model with validation",
    resource: "Instructor library docs + Pydantic v2 docs",
    outcome: "LLM outputs you can actually use in production code without crashing"
  },
  {
    day: 8,
    topic: "Token Economics & Cost Control",
    subtopics: ["Tokenization: how text becomes tokens (tiktoken)", "Context window limits per model", "Prompt caching (Anthropic cache_control)", "Cost estimation before sending requests"],
    project: "Token budget manager — wraps any LLM call, logs tokens used, warns when near limit",
    resource: "Anthropic pricing page + tiktoken docs",
    outcome: "Never get a surprise $100 bill — control costs programmatically"
  },
  {
    day: 9,
    topic: "Tool Use / Function Calling",
    subtopics: ["Tool schema design (name, description, input_schema)", "Tool result formatting and injection", "Parallel tool calls in one turn", "Tool error handling and graceful fallback"],
    project: "Weather + Calculator dual-tool agent — model decides which tool to call based on query",
    resource: "Anthropic tool use docs + OpenAI function calling guide",
    outcome: "Understand tool use at the API level before abstracting with frameworks"
  },
  {
    day: 10,
    topic: "FastAPI for AI Backends",
    subtopics: ["Routers, dependency injection, lifespan events", "Pydantic request/response models", "Background tasks for long LLM calls", "CORS, middleware, exception handlers"],
    project: "AI chat API with POST /chat (streaming) + GET /history endpoints",
    resource: "FastAPI docs (official) + testdriven.io FastAPI tutorial",
    outcome: "Production-grade API structure you'll use as base for all agent endpoints"
  },
  {
    day: 11,
    topic: "Conversation Memory & Context Management",
    subtopics: ["Message history as list of dicts pattern", "Sliding window truncation strategy", "Summarisation-based memory compression", "Token-aware trimming vs naive truncation"],
    project: "ConversationManager class — auto-trims history to stay under token budget, adds summary",
    resource: "LangChain memory concepts (read only, implement from scratch)",
    outcome: "Chatbots that remember context without exploding your context window"
  },
  {
    day: 12,
    topic: "Embeddings Deep Dive",
    subtopics: ["What embeddings represent geometrically", "BGE-M3: dense + sparse + colbert modes", "Cosine similarity vs dot product vs L2", "Batching embedding requests efficiently"],
    project: "Semantic search over 100 docs — embed, store in memory, query top-5 similar",
    resource: "BGE-M3 paper + FlagEmbedding repo",
    outcome: "Know exactly what embedding model to use and why for any use case"
  },
  {
    day: 13,
    topic: "Qdrant Vector Database",
    subtopics: ["Collections, vectors, payloads schema", "HNSW index params (m, ef_construct)", "Payload filtering with query conditions", "Qdrant Python client CRUD operations"],
    project: "Qdrant collection setup — insert 500 docs, filter by metadata + semantic search",
    resource: "Qdrant docs (quickstart + filtering)",
    outcome: "Can set up and query Qdrant as your production vector store"
  },
  {
    day: 14,
    topic: "Basic RAG Pipeline",
    subtopics: ["Chunking strategies: fixed, sentence, recursive", "Chunk overlap and why it matters", "Retrieval → augmentation → generation loop", "System prompt injection with retrieved context"],
    project: "RAG chatbot over a PDF — chunk, embed, store in Qdrant, query and answer",
    resource: "LlamaIndex RAG docs + Greg Kamradt chunking video",
    outcome: "Working end-to-end RAG — your first production retrieval system"
  },
  {
    day: 15,
    topic: "Advanced RAG — Hybrid Search",
    subtopics: ["BM25 sparse retrieval (keyword matching)", "Hybrid search: dense + sparse score fusion", "Reciprocal rank fusion (RRF) algorithm", "Qdrant sparse vector support"],
    project: "Upgrade Day 14 RAG to hybrid search — compare results vs dense-only",
    resource: "Qdrant hybrid search docs + BM25 explainer",
    outcome: "Retrieval that finds docs even when user uses different words than the doc"
  },
  {
    day: 16,
    topic: "Re-ranking & Contextual Compression",
    subtopics: ["Cross-encoder re-rankers vs bi-encoders", "BGE reranker model setup", "Cohere Rerank API as alternative", "Contextual compression: extract only relevant sentences"],
    project: "Add re-ranking to Day 15 pipeline — measure precision@5 before and after",
    resource: "BGE reranker paper + Cohere Rerank docs",
    outcome: "RAG that surfaces the actually-relevant content not just the topically similar"
  },
  {
    day: 17,
    topic: "RAG Evaluation with RAGAS",
    subtopics: ["RAGAS metrics: faithfulness, answer relevancy, context recall, context precision", "Building eval dataset from your docs", "LLM-as-judge pattern for scoring", "Identifying pipeline bottlenecks from scores"],
    project: "Full RAGAS eval on your RAG pipeline — score all 4 metrics, identify weakest link",
    resource: "RAGAS paper + RAGAS Python docs",
    outcome: "You can measure and defend your RAG quality with numbers, not vibes"
  },
  {
    day: 18,
    topic: "Phase 1 Capstone + Review",
    subtopics: ["Refactor all Phase 1 code into clean modules", "Write README for your RAG repo", "Identify gaps from Days 1–17", "Plan Phase 2 setup (install LangGraph, CrewAI)"],
    project: "Ship a clean GitHub repo: async LLM client + FastAPI chat API + hybrid RAG pipeline with RAGAS scores",
    resource: "Your own code from Days 1–17",
    outcome: "Public GitHub with your first production AI backend — visible proof of work"
  },

  // ─────────────────── PHASE 2: AGENTIC AI (Days 19–42) ───────────────────
  {
    day: 19,
    topic: "Agent Architectures Overview",
    subtopics: ["ReAct: Reason + Act loop", "Plan-and-Execute pattern", "Reflection / Reflexion architecture", "When to use which architecture"],
    project: "ReAct agent from scratch (no frameworks) — think, tool call, observe loop in pure Python",
    resource: "Yao et al. ReAct paper + Shinn et al. Reflexion paper",
    outcome: "Understand agent patterns at the implementation level, not just concept level"
  },
  {
    day: 20,
    topic: "LangGraph Core — StateGraph",
    subtopics: ["TypedDict state schema design", "Nodes as Python functions", "Edges: direct and conditional", "Graph compilation and invocation"],
    project: "Simple 3-node LangGraph: input → process → output with conditional branching",
    resource: "LangGraph quickstart docs",
    outcome: "Mental model of LangGraph as a state machine — everything else builds on this"
  },
  {
    day: 21,
    topic: "LangGraph — Agents with Tools",
    subtopics: ["ToolNode and tool binding", "tools_condition for routing", "Prebuilt ReAct agent vs custom", "Adding tools: web search, calculator, file reader"],
    project: "LangGraph ReAct agent with 3 tools — search, math, file — with routing logic",
    resource: "LangGraph how-to: tool-calling agent",
    outcome: "Agents that can pick and use tools autonomously in a controlled graph"
  },
  {
    day: 22,
    topic: "LangGraph — Checkpointing & Persistence",
    subtopics: ["Checkpointer concept and thread_id", "MemorySaver for in-memory state", "SqliteSaver for persistent state", "Resuming interrupted agent runs"],
    project: "Add SqliteSaver checkpointing to Day 21 agent — kill and resume mid-run",
    resource: "LangGraph persistence docs",
    outcome: "Agents that survive crashes and can be resumed — essential for production"
  },
  {
    day: 23,
    topic: "LangGraph — Human-in-the-Loop",
    subtopics: ["interrupt_before and interrupt_after", "Sending feedback back into graph state", "Approval flows for risky tool calls", "Building pause/resume UX in FastAPI"],
    project: "Agent that pauses before executing a 'delete file' tool — waits for user approval via API",
    resource: "LangGraph human-in-the-loop docs",
    outcome: "Safe agents that ask permission before irreversible actions"
  },
  {
    day: 24,
    topic: "LangGraph — Streaming & Async",
    subtopics: ["astream() vs stream() vs ainvoke()", "Streaming intermediate steps to client", "SSE integration with FastAPI for agent output", "Token streaming from nodes"],
    project: "FastAPI endpoint streaming LangGraph agent steps live to browser via SSE",
    resource: "LangGraph streaming docs + FastAPI SSE pattern",
    outcome: "Users see agent thinking in real-time — not just final output"
  },
  {
    day: 25,
    topic: "Memory Systems for Agents",
    subtopics: ["Short-term: conversation window in state", "Long-term: vector store (Qdrant) for facts", "Episodic memory: storing past task outcomes", "Semantic memory: user preferences and profile"],
    project: "Agent with dual memory — short-term conversation + long-term Qdrant fact store",
    resource: "LangGraph memory docs + Cognitive Architectures for Language Agents paper",
    outcome: "Agents that remember who the user is across sessions"
  },
  {
    day: 26,
    topic: "Tool Design Patterns",
    subtopics: ["Tool input validation with Pydantic", "Tool docstrings as LLM-readable specs", "Async tools for IO-bound operations", "Tool result formatting for maximum LLM understanding"],
    project: "Toolkit of 6 production tools: web_search, sql_query, file_read, send_email, calculator, api_call",
    resource: "Anthropic tool use best practices + LangChain tools guide",
    outcome: "A reusable tool library you'll plug into every future agent"
  },
  {
    day: 27,
    topic: "Agentic RAG",
    subtopics: ["Query routing: which knowledge base to hit", "Query rewriting before retrieval", "Iterative retrieval: re-query if answer incomplete", "Self-RAG: model grades its own retrieval"],
    project: "Agentic RAG: agent decides when to retrieve, rewrites queries, iterates until confident",
    resource: "Self-RAG paper + LangGraph agentic RAG tutorial",
    outcome: "RAG that reasons about retrieval, not just blindly fetching top-k"
  },
  {
    day: 28,
    topic: "Multi-Agent Patterns — Supervisor",
    subtopics: ["Supervisor node routes to worker agents", "Worker agents as subgraphs", "Result aggregation from multiple agents", "Preventing infinite loops in supervisor graphs"],
    project: "Supervisor agent → 2 workers (researcher + writer) — produces a research brief",
    resource: "LangGraph multi-agent supervisor tutorial",
    outcome: "Can decompose complex tasks across specialised agents"
  },
  {
    day: 29,
    topic: "Multi-Agent Patterns — Hierarchical",
    subtopics: ["Manager → team lead → worker hierarchy", "Context passing down the chain", "Error bubbling up the hierarchy", "When hierarchy beats flat supervisor"],
    project: "3-tier agent hierarchy: PM → Dev Lead → 2 Devs — plans and writes a feature spec",
    resource: "AutoGen hierarchical agent paper + LangGraph subgraphs docs",
    outcome: "Architect complex agent systems that mirror real team structures"
  },
  {
    day: 30,
    topic: "CrewAI Fundamentals",
    subtopics: ["Agent: role, goal, backstory, tools, llm", "Task: description, expected_output, agent", "Crew: agents list, tasks list, process type", "Sequential vs Hierarchical process"],
    project: "CrewAI crew: market research agent + analyst agent → investment brief on a company",
    resource: "CrewAI docs (quickstart + concepts)",
    outcome: "Can build multi-agent crews rapidly with CrewAI's higher-level API"
  },
  {
    day: 31,
    topic: "CrewAI — Advanced Features",
    subtopics: ["kickoff_async for non-blocking execution", "Custom tools in CrewAI", "Task context passing between agents", "Output parsing and Pydantic output models"],
    project: "Async CrewAI crew with structured Pydantic output — expose via FastAPI endpoint",
    resource: "CrewAI async docs + CrewAI custom tools",
    outcome: "Production-ready CrewAI integration in a real API"
  },
  {
    day: 32,
    topic: "Agent Reliability Engineering",
    subtopics: ["Output validation loops (agent checks own work)", "Fallback agents when primary fails", "Rate limit handling in multi-agent systems", "Timeout and circuit breaker patterns"],
    project: "Resilient agent wrapper: auto-retry with different model on failure, validate output schema",
    resource: "Tenacity library + circuit breaker pattern article",
    outcome: "Agents that degrade gracefully instead of crashing your app at 2am"
  },
  {
    day: 33,
    topic: "Model Context Protocol (MCP) — Concepts",
    subtopics: ["MCP architecture: host, client, server", "Resource types: tools, resources, prompts", "Transport options: stdio, SSE, HTTP", "Why MCP matters for agent ecosystems"],
    project: "Read MCP spec fully — draw architecture diagram of how Claude Desktop connects to MCP servers",
    resource: "Anthropic MCP specification docs + MCP intro video",
    outcome: "Clear mental model of MCP before writing any code"
  },
  {
    day: 34,
    topic: "Building MCP Servers with FastMCP",
    subtopics: ["FastMCP server init and tool registration", "@mcp.tool() decorator pattern", "Input schema from type hints", "Running server via stdio transport"],
    project: "MCP server with 3 tools: get_weather, search_docs, run_sql — test with MCP inspector",
    resource: "FastMCP GitHub repo + MCP Python SDK docs",
    outcome: "Working MCP server any MCP-compatible client can connect to"
  },
  {
    day: 35,
    topic: "MCP Resources & Prompts",
    subtopics: ["@mcp.resource() for exposing data", "Dynamic resources with URI templates", "@mcp.prompt() for reusable prompt templates", "Resource subscription pattern"],
    project: "Expand Day 34 server: add resources (expose files, DB rows) + 2 prompt templates",
    resource: "MCP resources spec + FastMCP resource examples",
    outcome: "Full MCP server exposing tools + data + prompts to any LLM client"
  },
  {
    day: 36,
    topic: "Connecting Agents to MCP",
    subtopics: ["MCP client in LangGraph agent", "Tool discovery from MCP server at runtime", "Calling MCP tools inside agent nodes", "Multi-server MCP setup"],
    project: "LangGraph agent that discovers and calls tools from your Day 34 MCP server dynamically",
    resource: "LangGraph MCP integration docs + anthropic-mcp-client",
    outcome: "Agent ecosystem where agents and tools are loosely coupled via MCP"
  },
  {
    day: 37,
    topic: "Code Generation Agents",
    subtopics: ["System prompts for code generation", "Code execution in sandboxed environments (e2b)", "Test-driven agent: generate → test → fix loop", "SWE-bench task framing"],
    project: "Code agent: given a task spec, writes Python, runs tests, fixes failures, max 3 iterations",
    resource: "E2b docs + SWE-bench paper + Devin architecture breakdown",
    outcome: "Foundation of a software engineering agent — highly valued skill in 2026"
  },
  {
    day: 38,
    topic: "Browser / Computer Use Agents",
    subtopics: ["Playwright for browser automation", "Anthropic Computer Use API overview", "Screenshot → action loop", "Grounding: mapping UI elements to actions"],
    project: "Playwright agent that searches Google, reads top result, extracts key info — returns structured answer",
    resource: "Anthropic Computer Use docs + Playwright Python docs",
    outcome: "Agents that can operate real UIs — opens enormous automation opportunities"
  },
  {
    day: 39,
    topic: "Agent Security & Safety",
    subtopics: ["Prompt injection attacks on agents", "Tool call validation before execution", "Sensitive data redaction in tool results", "Rate limiting agent actions to prevent runaway costs"],
    project: "Security layer for agents: detect prompt injection in user input, redact PII from tool results",
    resource: "OWASP LLM Top 10 + Simon Willison prompt injection articles",
    outcome: "Agents you can deploy without getting exploited or leaking data"
  },
  {
    day: 40,
    topic: "Agent Testing Strategies",
    subtopics: ["Unit testing individual nodes/tools", "Integration testing full agent runs", "Mocking LLM calls in tests (pytest fixtures)", "Trajectory evaluation: was the reasoning path correct?"],
    project: "Full test suite for your Day 28 supervisor agent — unit + integration + trajectory eval",
    resource: "pytest docs + LangSmith tracing for test replay",
    outcome: "Agents with test coverage — rare skill that makes you stand out"
  },
  {
    day: 41,
    topic: "DSPy — Programmatic Prompting",
    subtopics: ["DSPy signatures and modules", "Optimizers: BootstrapFewShot, MIPRO", "DSPy vs manual prompt engineering trade-offs", "When DSPy actually helps"],
    project: "DSPy pipeline for QA task — compare optimized prompts vs handwritten prompts",
    resource: "DSPy docs + Khattab et al. DSPy paper",
    outcome: "Know DSPy well enough to use it and explain it in interviews"
  },
  {
    day: 42,
    topic: "Phase 2 Capstone",
    subtopics: ["Integrate LangGraph + CrewAI + MCP in one system", "Clean up code, add docstrings, type hints", "Write architecture diagram for the system", "Record 5-min demo video"],
    project: "End-to-end agentic system: MCP server → LangGraph supervisor → CrewAI crew → structured output → FastAPI — document and demo it",
    resource: "Your own Phase 2 code",
    outcome: "A public, documented agentic system that demonstrates everything Phase 2 taught"
  },

  // ─────────────────── PHASE 3: LLMOPS & DEPLOY (Days 43–60) ───────────────────
  {
    day: 43,
    topic: "Observability Concepts for AI",
    subtopics: ["Why LLM observability differs from traditional logging", "Traces, spans, and attributes for LLM calls", "What to capture: input, output, latency, tokens, cost, model", "OpenTelemetry semantic conventions for GenAI"],
    project: "Manual trace: add timing + token logging to your FastAPI LLM endpoint without any library",
    resource: "OpenTelemetry GenAI semantic conventions + Honeycomb observability guide",
    outcome: "Deep understanding of what to observe before plugging in Langfuse"
  },
  {
    day: 44,
    topic: "Langfuse Setup & Tracing",
    subtopics: ["Langfuse OSS self-hosted vs cloud", "Python SDK: observe decorator + manual tracing", "Trace → span hierarchy for multi-step agents", "Capturing metadata: user_id, session_id, environment"],
    project: "Instrument your RAG pipeline with Langfuse — every retrieval + LLM call as a span",
    resource: "Langfuse Python SDK docs",
    outcome: "Full trace visibility into your RAG pipeline from Langfuse dashboard"
  },
  {
    day: 45,
    topic: "Langfuse — Agent Tracing",
    subtopics: ["Tracing LangGraph graphs with Langfuse callback", "Tool call spans and results", "Nested traces for multi-agent systems", "Cost tracking per agent run"],
    project: "Full Langfuse tracing for your Day 42 agentic system — every node, every tool call",
    resource: "Langfuse LangGraph integration docs",
    outcome: "Can debug any agent failure by replaying its full execution trace"
  },
  {
    day: 46,
    topic: "Prompt Management & Versioning",
    subtopics: ["Langfuse prompt registry", "Version control for prompts (v1, v2, staging, prod)", "Fetching prompts at runtime vs hardcoding", "Prompt A/B testing setup"],
    project: "Move all hardcoded prompts into Langfuse prompt registry — app fetches them at startup",
    resource: "Langfuse prompt management docs",
    outcome: "Change prompts in production without redeploying your app"
  },
  {
    day: 47,
    topic: "Evaluation Pipelines — Offline",
    subtopics: ["Building eval datasets (input → expected output pairs)", "LLM-as-judge scorer setup", "RAGAS for RAG eval, custom scorers for agents", "Langfuse dataset and experiment tracking"],
    project: "Offline eval pipeline: 50-item dataset + LLM judge + RAGAS → results logged to Langfuse",
    resource: "Langfuse evals docs + Hamel Husain eval guide",
    outcome: "Can run systematic evals and compare model/prompt changes with data"
  },
  {
    day: 48,
    topic: "Evaluation Pipelines — Online",
    subtopics: ["Sampling production traces for eval", "Async scoring on live traffic", "Alerting when quality drops below threshold", "Human annotation workflow"],
    project: "Online eval: score 10% of production requests automatically, flag low-scoring ones for review",
    resource: "Langfuse online evals docs + Weights & Biases LLM monitoring",
    outcome: "Production quality monitoring — you'll catch regressions before users do"
  },
  {
    day: 49,
    topic: "OpenTelemetry Integration",
    subtopics: ["OTel SDK setup in Python", "Instrumenting FastAPI with OTel", "Exporting spans to Langfuse via OTLP", "Custom span attributes for LLM metadata"],
    project: "Full OTel instrumentation: FastAPI → LLM calls → tool calls → exported to Langfuse",
    resource: "OpenTelemetry Python docs + OTel GenAI instrumentation",
    outcome: "Standard observability stack that works with any backend (Langfuse, Jaeger, Datadog)"
  },
  {
    day: 50,
    topic: "Async Task Queues — Celery + Redis",
    subtopics: ["Why async queues for long LLM jobs", "Celery worker setup with Redis broker", "Task result backend and status polling", "Task retry and rate limiting config"],
    project: "Move long agent runs to Celery — POST /run returns task_id, GET /status/{id} polls progress",
    resource: "Celery docs + Redis quickstart",
    outcome: "API that doesn't timeout on 60-second agent runs"
  },
  {
    day: 51,
    topic: "PostgreSQL for AI Backends",
    subtopics: ["SQLAlchemy async ORM setup", "Storing conversation history, traces, user data", "pgvector extension for embeddings in Postgres", "Database migrations with Alembic"],
    project: "Persist conversation history + agent run results to PostgreSQL via SQLAlchemy async",
    resource: "SQLAlchemy 2.0 async docs + pgvector GitHub",
    outcome: "Durable storage for all AI system state — not just in-memory"
  },
  {
    day: 52,
    topic: "Docker for AI Services",
    subtopics: ["Multi-stage Dockerfile for Python AI app", "Docker Compose: app + Redis + Postgres + Qdrant", "Environment variable management in containers", "Health checks and restart policies"],
    project: "Dockerize your full stack: FastAPI app + Celery worker + Redis + Postgres + Qdrant via compose",
    resource: "Docker docs + testdriven.io FastAPI Docker tutorial",
    outcome: "Your entire AI backend runs with `docker compose up` — portable and reproducible"
  },
  {
    day: 53,
    topic: "AWS Fundamentals for AI",
    subtopics: ["IAM roles and least-privilege policies", "ECR for Docker image registry", "S3 for artifact and document storage", "Parameter Store / Secrets Manager for API keys"],
    project: "Push your Docker image to ECR + set up S3 bucket for RAG documents + store API keys in SSM",
    resource: "AWS free tier + AWS docs (ECR, S3, SSM)",
    outcome: "Core AWS setup — foundation before deploying any service"
  },
  {
    day: 54,
    topic: "AWS ECS Deployment",
    subtopics: ["ECS Fargate vs EC2 launch types", "Task definition: containers, CPU/memory, env vars", "ECS Service with desired count and load balancer", "Rolling deployments and rollback"],
    project: "Deploy FastAPI AI app to ECS Fargate — accessible via Application Load Balancer URL",
    resource: "AWS ECS docs + Fargate getting started guide",
    outcome: "Your AI backend running in production on AWS"
  },
  {
    day: 55,
    topic: "AWS Lambda for Inference",
    subtopics: ["Lambda for lightweight LLM tasks", "Cold start mitigation strategies", "Lambda layers for dependencies", "API Gateway → Lambda integration"],
    project: "Lambda function: receives text → calls Claude → returns summary — exposed via API Gateway",
    resource: "AWS Lambda Python docs + Mangum (ASGI on Lambda)",
    outcome: "Serverless AI inference endpoint for bursty, lightweight tasks"
  },
  {
    day: 56,
    topic: "CI/CD for AI Services",
    subtopics: ["GitHub Actions workflow for Python AI apps", "Test → build Docker → push to ECR → deploy to ECS", "Running eval pipeline in CI (regression guard)", "Environment promotion: dev → staging → prod"],
    project: "Full CI/CD pipeline: push to main → tests run → Docker build → ECS deploy automatically",
    resource: "GitHub Actions docs + AWS deploy action",
    outcome: "Ship AI updates safely and automatically — no manual deploys"
  },
  {
    day: 57,
    topic: "Rate Limiting & Caching",
    subtopics: ["Redis rate limiting for API endpoints", "Semantic caching: cache LLM responses by similar query", "Cache invalidation strategies", "LLM response caching with GPTCache or custom"],
    project: "Add Redis rate limiting (10 req/min per user) + semantic cache to your LLM API",
    resource: "slowapi for FastAPI + GPTCache docs",
    outcome: "API that handles abuse gracefully and cuts LLM costs with smart caching"
  },
  {
    day: 58,
    topic: "Security Hardening",
    subtopics: ["API key authentication with FastAPI", "Input sanitisation before LLM calls", "Output filtering for sensitive data", "Audit logging all LLM interactions"],
    project: "Security layer: API key auth + input PII scan + output filter + full audit log to Postgres",
    resource: "OWASP LLM Top 10 + FastAPI security docs",
    outcome: "Production-safe AI API you can hand to real users"
  },
  {
    day: 59,
    topic: "Fine-tuning Awareness",
    subtopics: ["When to fine-tune vs RAG vs prompt engineering", "LoRA and QLoRA concepts (not hands-on)", "Datasets for fine-tuning: format, size, quality", "Fine-tuned model evaluation"],
    project: "Decision framework doc: given a use case, determine if fine-tuning is needed and why/why not",
    resource: "Hugging Face fine-tuning course (read) + Sebastian Raschka LoRA article",
    outcome: "Can advise on fine-tuning trade-offs in system design interviews and real projects"
  },
  {
    day: 60,
    topic: "Phase 3 Capstone",
    subtopics: ["Full stack running on AWS ECS", "Langfuse tracing all production calls", "CI/CD pipeline active", "Eval pipeline running in CI"],
    project: "Production deployment of your agentic system: AWS ECS + Langfuse + CI/CD + online evals + rate limiting — all working together",
    resource: "Your own Phase 3 work",
    outcome: "A real, observable, deployed AI system — not a localhost demo"
  },

  // ─────────────────── PHASE 4: FRONTIER & PORTFOLIO (Days 61–70) ───────────────────
  {
    day: 61,
    topic: "Capstone Planning — Thunai / AI Doc Editor",
    subtopics: ["Define scope: what makes it production-grade", "Architecture diagram: all components + data flows", "User journey: what can a user actually do", "Success metrics: what does 'done' look like"],
    project: "Write a 1-page product spec for your capstone: problem, solution, architecture, metrics",
    resource: "Your existing Thunai work + domain knowledge",
    outcome: "Clear plan — you know exactly what you're building for the next 9 days"
  },
  {
    day: 62,
    topic: "Capstone Build — Core Agent",
    subtopics: ["Implement main LangGraph agent for capstone", "Connect to MCP server for tool access", "Integrate RAG pipeline for document context", "Add Langfuse tracing from day one"],
    project: "Core agent working end-to-end: input → reasoning → tool use → output (rough but functional)",
    resource: "Your Phase 1 + 2 code",
    outcome: "Working MVP core — something you can demo even if rough"
  },
  {
    day: 63,
    topic: "Capstone Build — API & Streaming",
    subtopics: ["FastAPI endpoints for all user-facing operations", "Streaming agent output via SSE", "Celery tasks for long-running agent jobs", "Error handling and user-friendly error messages"],
    project: "Full API layer for capstone — all endpoints working with proper streaming and error handling",
    resource: "Your Phase 3 code",
    outcome: "API ready for a frontend to connect to"
  },
  {
    day: 64,
    topic: "Capstone Build — Eval & Quality",
    subtopics: ["Build eval dataset specific to capstone use case", "Run RAGAS / custom evals", "Fix top 3 quality issues surfaced by evals", "Add eval to CI/CD pipeline"],
    project: "Eval suite for capstone + fix issues + CI integration — quality measured, not assumed",
    resource: "Your Phase 3 eval work",
    outcome: "Capstone with measured quality — can present eval scores to employers"
  },
  {
    day: 65,
    topic: "Capstone Build — Deploy & Polish",
    subtopics: ["Deploy capstone to AWS ECS", "Custom domain with Route 53 (optional)", "Production Langfuse project for capstone", "README with architecture diagram, demo link, eval scores"],
    project: "Capstone live on AWS — share the URL and repo link",
    resource: "Your Phase 3 deployment work",
    outcome: "Live, public AI product you can share in applications and interviews"
  },
  {
    day: 66,
    topic: "Technical Write-up — Deep Dive",
    subtopics: ["Choose one technical problem you solved (RAG quality, agent reliability, MCP design)", "Structure: problem → approaches tried → solution → results", "Include code snippets, architecture diagrams, eval numbers", "Target: dev.to or personal blog"],
    project: "Publish a 1500-word technical deep-dive on one engineering decision from your capstone",
    resource: "Simon Willison's blog style + Honeycomb engineering blog",
    outcome: "Public engineering content that demonstrates depth — indexed by Google"
  },
  {
    day: 67,
    topic: "Project Showcase Write-up",
    subtopics: ["Frame capstone as a product, not just a coding project", "Lead with the problem + user value", "Architecture section with diagram", "Lessons learned section (shows maturity)"],
    project: "Publish project showcase: what it does, how it works, what you learned — LinkedIn + dev.to",
    resource: "Your capstone work + good project showcase examples",
    outcome: "Discoverable content that attracts recruiters and technical leads"
  },
  {
    day: 68,
    topic: "Frontier Paper Deep Reads",
    subtopics: ["AgentBench: evaluating LLMs as agents", "SWE-bench: real-world software engineering tasks", "Gorilla: LLM connected to APIs (tool use at scale)", "Summarise key insights from each"],
    project: "3-paper reading sprint — write a 200-word insight summary per paper in your notes",
    resource: "AgentBench, SWE-bench, Gorilla papers (arxiv)",
    outcome: "Frontier awareness — can talk intelligently about where the field is heading"
  },
  {
    day: 69,
    topic: "Interview Prep — AI Backend",
    subtopics: ["System design: design a production RAG system (whiteboard)", "Agent debugging: given a failing agent trace, what's wrong?", "LLMOps: how do you monitor an agent in production?", "Trade-off questions: fine-tune vs RAG vs prompt"],
    project: "Mock interview session with a friend or record yourself answering 5 system design questions",
    resource: "Your 70-day work as the answer source",
    outcome: "Can answer AI engineering interview questions with real depth and examples"
  },
  {
    day: 70,
    topic: "Final Review & 90-Day Plan",
    subtopics: ["Audit all GitHub repos — clean READMEs, remove debug code", "Update LinkedIn: new skills, projects, write-ups", "Identify skill gaps for next 90 days (fine-tuning? multimodal? infra?)", "Write your 90-day plan"],
    project: "Portfolio audit: 3 clean repos + 2 published articles + 1 deployed app + updated LinkedIn",
    resource: "Your entire 70-day body of work",
    outcome: "Ready to apply for AI Engineer roles — you have proof, not just knowledge"
  }
];

const WEEKS = Array.from({length: 10}, (_, i) => ({
  week: i + 1,
  days: DAYS.slice(i * 7, (i + 1) * 7)
}));

const THEMES = {
  dark: {
    bg: "#07090D",
    headerBg: "#0B0E15",
    textPrimary: "#DDE3ED",
    textSecondary: "#4A5568",
    textHeading: "#F0F4FF",
    border: "#181F2E",
    borderLight: "#1E2533",
    cardBg: "#0B0E15",
    muted: "#2A3348",
    detailPanel: "#0B0E15",
    scrollbar: "#2A3348"
  },
  light: {
    bg: "#F1F5F9",
    headerBg: "#FFFFFF",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
    textHeading: "#1E293B",
    border: "#E2E8F0",
    borderLight: "#CBD5E1",
    cardBg: "#FFFFFF",
    muted: "#94A3B8",
    detailPanel: "#FFFFFF",
    scrollbar: "#CBD5E1"
  }
};

export default function App() {
  const [selectedDay, setSelectedDay] = useState(null);
  const [activePhaseFilter, setActivePhaseFilter] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const theme = isDarkMode ? THEMES.dark : THEMES.light;

  const dayData = selectedDay ? DAYS[selectedDay - 1] : null;
  const phase = dayData ? getPhase(dayData.day) : null;

  const filteredWeeks = activePhaseFilter === 0
    ? WEEKS
    : WEEKS.filter(w => w.days.some(d => {
        const p = getPhase(d.day);
        return p && p.id === activePhaseFilter;
      }));

  return (
    <div style={{
      minHeight: "100vh",
      background: theme.bg,
      color: theme.textPrimary,
      fontFamily: "'IBM Plex Mono', 'Fira Code', monospace",
      display: "flex",
      flexDirection: "column",
      transition: "background 0.3s, color 0.3s",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-thumb { background: ${theme.scrollbar}; border-radius: 2px; }
        .day-cell { cursor: pointer; transition: all 0.15s ease; border-radius: 6px; }
        .day-cell:hover { transform: scale(1.05); z-index: 10; position: relative; box-shadow: 0 10px 20px rgba(0,0,0,${isDarkMode ? 0.3 : 0.05}); }
        .phase-tab { cursor: pointer; transition: all 0.2s; border: none; }
        .close-btn { cursor: pointer; transition: opacity 0.15s; }
        .close-btn:hover { opacity: 0.7; }
        .chip { animation: fadeIn 0.2s ease; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        .glow-line { animation: glowPulse 3s ease-in-out infinite; }
        @keyframes glowPulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
        .theme-toggle { cursor: pointer; border: 1px solid ${theme.border}; background: ${theme.cardBg}; border-radius: 8px; display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; padding: 0; color: ${theme.textPrimary}; transition: all 0.2s; }
        .theme-toggle:hover { background: ${isDarkMode ? "#181F2E" : "#F8FAFC"}; border-color: ${theme.textSecondary}; }
      `}</style>

      {/* Header */}
      <div style={{ background: theme.headerBg, borderBottom: `1px solid ${theme.border}`, padding: "20px 20px 14px", transition: "background 0.3s, border-color 0.3s" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(32px,5vw,48px)", letterSpacing: 3, color: theme.textHeading, lineHeight: 1 }}>
              70-DAY AI ENGINEER ROADMAP
            </h1>
            <span style={{ fontSize: 13, color: theme.textSecondary, letterSpacing: 3, textTransform: "uppercase" }}>GenAI + Agentic · 6hrs/day</span>
            
            <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} title={`Switch to ${isDarkMode ? "Light" : "Dark"} Mode`}>
              {isDarkMode ? "☼" : "☾"}
            </button>
          </div>

          {/* Phase filter tabs */}
          <div style={{ display: "flex", gap: 6, marginTop: 14, flexWrap: "wrap" }}>
            {[{ id: 0, label: "All Phases", color: theme.textSecondary }, ...PHASES].map(p => (
              <button key={p.id} className="phase-tab"
                onClick={() => setActivePhaseFilter(p.id)}
                style={{
                  padding: "6px 16px", borderRadius: 20, fontSize: 12, letterSpacing: 1,
                  background: activePhaseFilter === p.id ? (p.color || theme.textSecondary) + "22" : "transparent",
                  border: `1px solid ${activePhaseFilter === p.id ? (p.color || theme.textSecondary) : theme.border}`,
                  color: activePhaseFilter === p.id ? (p.color || theme.textPrimary) : theme.textSecondary,
                  cursor: "pointer",
                }}>
                {p.label}{p.title ? `: ${p.title}` : ""}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, maxWidth: 980, margin: "0 auto", width: "100%", padding: "0 0 40px" }}>

        {/* Calendar Grid */}
        <div style={{ flex: 1, padding: "20px 16px", overflowY: "auto" }}>
          {filteredWeeks.map(({ week, days }) => {
            const firstDay = days[0];
            const weekPhase = getPhase(firstDay.day);
            return (
              <div key={week} style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 13, letterSpacing: 3, color: weekPhase?.color || theme.textSecondary, textTransform: "uppercase", flexShrink: 0 }}>
                    WK {week}
                  </span>
                  <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg, ${weekPhase?.color || theme.border}44, transparent)` }} />
                  <span style={{ fontSize: 12, color: theme.textSecondary, letterSpacing: 1 }}>
                    Day {days[0].day}–{days[days.length - 1].day}
                  </span>
                </div>

                {/* Day cells */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
                  {days.map(d => {
                    const p = getPhase(d.day);
                    const isSelected = selectedDay === d.day;
                    return (
                      <div key={d.day} className="day-cell"
                        onClick={() => setSelectedDay(isSelected ? null : d.day)}
                        style={{
                          padding: "10px 8px",
                          background: isSelected
                            ? `${p?.color}${isDarkMode ? "22" : "15"}`
                            : isDarkMode ? `${p?.color}09` : "transparent",
                          border: `1px solid ${isSelected ? p?.color : isDarkMode ? p?.color + "33" : theme.border}`,
                          minHeight: 80,
                          position: "relative",
                          boxShadow: isSelected ? `0 0 12px ${p?.color}${isDarkMode ? "33" : "15"}` : "none",
                        }}>
                        <div style={{ fontSize: 19, fontWeight: 700, color: isSelected ? p?.color : p?.color + "AA", lineHeight: 1, marginBottom: 5 }}>
                          {String(d.day).padStart(2, "0")}
                        </div>
                        <div style={{ fontSize: 11, lineHeight: 1.4, color: isSelected ? theme.textPrimary : theme.textSecondary }}>
                          {d.topic.length > 38 ? d.topic.slice(0, 36) + "…" : d.topic}
                        </div>
                        {isSelected && (
                          <div style={{ position: "absolute", top: 4, right: 5, width: 6, height: 6, borderRadius: "50%", background: p?.color }} className="glow-line" />
                        )}
                      </div>
                    );
                  })}
                  {/* Fill empty cells */}
                  {Array.from({ length: 7 - days.length }).map((_, i) => (
                    <div key={`empty-${i}`} style={{ minHeight: 80 }} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div style={{
          width: selectedDay ? 340 : 0,
          overflow: "hidden",
          transition: "width 0.3s ease",
          flexShrink: 0,
        }}>
          {dayData && phase && (
            <div className="chip" style={{
              width: 340,
              height: "100%",
              background: theme.detailPanel,
              borderLeft: `1px solid ${phase.color}33`,
              overflowY: "auto",
              padding: "24px 20px",
            }}>
              {/* Day Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 12, letterSpacing: 3, color: phase.color, textTransform: "uppercase", marginBottom: 6 }}>
                    {phase.label} · Day {dayData.day}
                  </div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, letterSpacing: 2, color: theme.textHeading, lineHeight: 1.1 }}>
                    {dayData.topic}
                  </div>
                </div>
                <button className="close-btn" onClick={() => setSelectedDay(null)}
                  style={{ color: "#4A5568", fontSize: 18, background: "none", border: "none", cursor: "pointer", marginLeft: 8, flexShrink: 0 }}>✕</button>
              </div>

              <div style={{ height: 1, background: `${phase.color}33`, marginBottom: 16 }} />

              {/* Subtopics */}
              <Section label="What to Cover" color={phase.color}>
                {dayData.subtopics.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                    <span style={{ color: phase.color, flexShrink: 0, fontSize: 12, marginTop: 2 }}>◆</span>
                    <span style={{ fontSize: 13, color: theme.textSecondary, lineHeight: 1.6 }}>{s}</span>
                  </div>
                ))}
              </Section>

              {/* Project */}
              <Section label="Build Today" color={phase.color}>
                <div style={{ background: `${phase.color}0D`, border: `1px solid ${phase.color}33`, borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 13, color: theme.textPrimary, lineHeight: 1.65 }}>▸ {dayData.project}</div>
                </div>
              </Section>

              {/* Resource */}
              <Section label="Resource" color={phase.color}>
                <div style={{ fontSize: 13, color: theme.textSecondary, lineHeight: 1.5, padding: "10px 12px", background: isDarkMode ? "#0F1420" : "#F8FAFC", borderRadius: 8, border: `1px solid ${theme.border}` }}>
                  📖 {dayData.resource}
                </div>
              </Section>

              {/* Outcome */}
              <Section label="End-of-Day Outcome" color={phase.color}>
                <div style={{ fontSize: 14, color: phase.color, lineHeight: 1.6, padding: "10px 12px", background: `${phase.color}0A`, borderRadius: 8, border: `1px solid ${phase.color}33`, fontStyle: "italic" }}>
                  ✓ {dayData.outcome}
                </div>
              </Section>

              {/* Nav */}
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                {selectedDay > 1 && (
                  <button onClick={() => setSelectedDay(d => d - 1)}
                    style={{ flex: 1, padding: "10px", background: isDarkMode ? "#0F1420" : "#F8FAFC", border: `1px solid ${theme.border}`, borderRadius: 8, color: theme.textSecondary, fontSize: 13, cursor: "pointer" }}>
                    ← Day {selectedDay - 1}
                  </button>
                )}
                {selectedDay < 70 && (
                  <button onClick={() => setSelectedDay(d => d + 1)}
                    style={{ flex: 1, padding: "10px", background: `${phase.color}15`, border: `1px solid ${phase.color}44`, borderRadius: 8, color: phase.color, fontSize: 13, cursor: "pointer" }}>
                    Day {selectedDay + 1} →
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {!selectedDay && (
        <div style={{ textAlign: "center", padding: "0 0 20px", color: theme.muted, fontSize: 13, letterSpacing: 2 }}>
          CLICK ANY DAY TO SEE FULL BREAKDOWN
        </div>
      )}
    </div>
  );
}

function Section({ label, color, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 11, letterSpacing: 4, color: color, textTransform: "uppercase", marginBottom: 10, opacity: 0.9 }}>
        {label}
      </div>
      {children}
    </div>
  );
}
