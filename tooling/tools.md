# Tooling

A curated collection of tools, frameworks, and infrastructure for architecture and AI.

## Categories

- [Academic & Research](#academic--research)
- [Agent Runtimes & Frameworks](#agent-runtimes--frameworks)
- [Agent Skills](#agent-skills)
- [AI Coding Assistants & Harnesses](#ai-coding-assistants--harnesses)
- [Computer Vision](#computer-vision)
- [Data & Open Data](#data--open-data)
- [Data & OSINT](#data--osint)
- [Databases & Vector Stores](#databases--vector-stores)
- [Developer Tools & CLI](#developer-tools--cli)
- [Developer Utilities](#developer-utilities)
- [Diagramming & Architecture](#diagramming--architecture)
- [Finance & Trading](#finance--trading)
- [French Admin & Finance Skills](#french-admin--finance-skills)
- [Git & Version Control](#git--version-control)
- [Infrastructure & Eventing](#infrastructure--eventing)
- [Legal & Compliance](#legal--compliance)
- [LLM APIs & Routing](#llm-apis--routing)
- [LLM Inference & Compute](#llm-inference--compute)
- [LLM Training & Education](#llm-training--education)
- [Memory & Context Management](#memory--context-management)
- [Model Context Protocol (MCP)](#model-context-protocol-mcp)
- [Obsidian Ecosystem](#obsidian-ecosystem)
- [Productivity & Workflow](#productivity--workflow)
- [RAG & Knowledge Graphs](#rag--knowledge-graphs)
- [Security, Privacy & Pentesting](#security-privacy--pentesting)
- [Time Series & Tabular Models](#time-series--tabular-models)
- [UI/UX & Design Tools](#uiux--design-tools)
- [Video & Media Generation](#video--media-generation)
- [Voice & Audio AI](#voice--audio-ai)
- [Web & App Frameworks](#web--app-frameworks)
- [Web Scraping & Automation](#web-scraping--automation)

## Academic & Research

Tools for academic writing, research synthesis, and scientific document generation.

| Tool | Description | Language |
|------|-------------|----------|
| [thesisai.io](https://www.thesisai.io/fr/) | AI platform for academic writing with accurate inline citations | SaaS |
| [AutoScientists](https://github.com/mims-harvard/AutoScientists) | Self-organizing AI agent teams for long-running scientific experimentation | Python |
| [OpenMed](https://github.com/maziyarpanahi/openmed) | Open-source medical AI models and datasets for healthcare research. | Various |
| [GeoLibre](https://github.com/opengeos/GeoLibre) | Lightweight, cloud-native GIS platform for visualizing and analyzing geospatial data with 1,000+ in-browser WebAssembly geoprocessing tools. Runs everywhere: web, desktop, mobile, and Jupyter. | TypeScript |
| [Google Artemis](https://github.com/google/artemis) | Natural-language Android automation achieving 99%+ success on AndroidWorld benchmark. Integrates with coding assistants via MCP. | Python |
| [open-science](https://github.com/ai4s-research/open-science) | Open Science Desktop — local-first, model-agnostic AI research workbench for macOS, Windows & Linux. Open-source Claude Science desktop alternative built on Tauri + MCP + agent skills. | TypeScript |
| [OpenResearch](https://openresearch.sh/) | Run ML experiments effortlessly — an alphaXiv project for streamlining research workflows. | SaaS |
| [GeoNeMo](https://github.com/NVIDIA/GeoNeMo) | Toolkit that turns general-purpose AI agents into geospatial agents with skills, knowledge, tools, and agent designs for geospatial data. | Python |
| [HazyResearch/ncm](https://github.com/HazyResearch/ncm) | Next Concept Modeling: coarse-to-fine parallel text generation with multiscale VQ tokenizer for 9-31× faster generation. | Python |
| [NVlabs/ASPIRE](https://github.com/NVlabs/ASPIRE) | Agentic skill discovery for robotics with continual learning through skill refinement instead of gradient descent. | Python |
| [Prefrontal-AI/latent-sparse-attention](https://github.com/Prefrontal-AI/latent-sparse-attention) | Subquadratic ultra-long context attention by clustering keys hierarchically in learned latent space. | Python |
| [City2Graph](https://github.com/c2g-dev/city2graph) | Transform geospatial relations into spatial and heterogeneous graphs for GNN and urban analytics from GeoPandas to PyTorch Geometric. | Python |
| [Omni Extract Bench](https://github.com/datalab-to/omni_extract_bench) | Consistent, fair benchmark for structured extraction systems with deterministic field-matching scorer. | Python |
| [PaperOrchestra](https://github.com/google-research/paper-orchestra) | Multi-agent framework for automated AI research paper writing from raw materials to submission-ready LaTeX manuscripts. | Python |
| [LoCoMo](https://github.com/snap-research/locomo) | Long-term conversational memory evaluation benchmark for LLM agents tracking dialog across sessions | Python |
| [OpenAI Math](https://github.com/openai/math) | Mathematical manuscripts and proof artifacts produced by OpenAI's internal models | Lean |

## Agent Runtimes & Frameworks

Tools for building, running, and managing AI agents.

| Tool | Description | Language |
|------|-------------|----------|
| [ruflo](https://github.com/ruvnet/ruflo) | The original agent harness — deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems | TypeScript |
| [Orca](https://github.com/stablyai/orca) | Run a fleet of AI agents with your own subscription — desktop, mobile, remote runtime for Claude Code, Codex, Grok, and more | TypeScript |
| [ZeroClaw](zeroclaw.md) | Fully autonomous AI personal assistant infrastructure | Rust |
| [AionUi](https://github.com/iOfficeAI/AionUi) | Local multi-agent cowork application for desktop collaboration | Various |
| [browserbase skills](https://github.com/browserbase/skills) | Reusable browser automation skills for AI agents | Various |
| [DeerFlow](deer-flow.md) | Long-horizon SuperAgent harness for orchestrating sub-agents, memory, and sandboxes | Python |
| [eigent-ai](https://github.com/eigent-ai/eigent) | Open-source desktop automation platform with personal AI workforce | Various |
| [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) | Performance optimization system for AI agents like Claude Code, Codex, and Cursor | Various |
| [openwork](https://github.com/different-ai/openwork) | GUI-based alternative to Claude Cowork powered by OpenCode | Various |
| [Oz](https://www.warp.dev/oz) | Warp's built-in AI agent and cloud orchestration platform | SaaS |
| [Herdr](https://herdr.dev/) | Terminal-native agent runtime allowing multiple agents to run in one interface | Rust |
| [Superpowers](https://github.com/obra/superpowers) | An agentic skills framework and software development methodology that works | Various |
| [Awesome Claude Code](https://github.com/hesreallyhim/awesome-claude-code) | A curated list of skills, hooks, commands, orchestrators, and plugins for Claude Code | Markdown |
| [Pika Skills](https://github.com/Pika-Labs/Pika-Skills) | AI agent skills for the Pika Labs platform enabling automated video generation | Various |
| [Autonovel](https://github.com/NousResearch/autonovel) | An autonomous novel writing pipeline powered by Hermes Agent for creative storytelling | Python |
| [Agency Agents](https://github.com/msitarzewski/agency-agents) | A complete AI agency with specialized expert agents for diverse tasks | Python |
| [Hyperbrowser App Examples](https://github.com/hyperbrowserai/hyperbrowser-app-examples/tree/main/hyperdesign) | A collection of fully functional Hyperbrowser-powered web apps built with TypeScript | TypeScript |
| [AgentField](https://agentfield.ai/) | A platform for building and managing AI agents to automate tasks and workflows | SaaS |
| [CocoIndex](https://github.com/cocoindex-io/cocoindex) | Incremental engine for long horizon AI agents enabling real-time data indexing | Python |
| [Awesome Hermes Agent](https://github.com/0xNyk/awesome-hermes-agent) | A curated list of skills, tools, integrations, and resources for Hermes Agent | Markdown |
| [ACPX](https://github.com/openclaw/acpx) | Headless CLI client for managing stateful Agent Client Protocol (ACP) sessions | Go |
| [Career Ops](https://github.com/santifer/career-ops) | AI-powered job search system with 14 skill modes, Go dashboard, PDF generation | TypeScript |
| [Open Source Codex Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/) | Open-source orchestration framework for Codex-based AI workflows | Blog |
| [Paperasse](https://github.com/romainsimon/paperasse) | French AI agent skills specialized in bureaucratic tasks (accounting, notary) | Markdown |
| [Statewright](https://github.com/statewright/statewright) | State machine guardrails for AI agents. | Various |
| [Route](https://github.com/phodal/routa) | Workspace-first multi-agent coordination platform with shared Specs, Kanban, MCP/ACP/A2A support | TypeScript |
| [Ruflo](https://github.com/ruvnet/ruflo) | Agent orchestration platform for Claude — deploy multi-agent swarms, autonomous workflows, conversational AI | TypeScript |
| [InsForge](https://github.com/InsForge/InsForge) | Platform for building, deploying, and managing AI agents and their tools. | Various |
| [agent-gate](https://github.com/chopratejas/agent-gate) | MCP server for fail-closed quality gates and hash-chained receipts for agents. | Python |
| [goose](https://github.com/block/goose) | Native open source AI agent for code and workflows. | Rust |
| [forkd](forkd.md) | Fork() for AI agent microVMs; spawn 100 children in ~100ms from a warm parent. | Rust |
| [google/skills](https://github.com/google/skills) | Agent Skills for Google products and technologies (GCP, Gemini API, etc.). | Python |
| [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Open-source cloud-native sandboxing platform for executing untrusted code. | Various |
| [shaojunda/skills](https://github.com/shaojunda/skills) | A collection of AI agent skills and tools for enhanced productivity. | Various |
| [shizidushu/skills](https://github.com/shizidushu/skills) | A library of specialized skills for AI agents and LLM-based workflows. | Various |
| [Omnigent](https://github.com/omnigent-ai/omnigent) | Multi-agent orchestration framework for complex task solving. | Python |
| [AgentScope](agentscope.md) | Developer-centric multi-agent framework designed for building, orchestrating, and deploying LLM-powered systems. | Python |
| [adk-python](adk-python.md) | Code-first Python SDK for building, evaluating, and deploying AI agents with Google Cloud integration. | Python |
| [cc-fleet](https://github.com/ethanhq/cc-fleet) | 🚢 Run Claude Code's ⚙️ Dynamic Workflows, 👥 Agent Teams & ⚡ Subagents on any third-party model — DeepSeek · GLM · Kimi · Qwen … or your Codex subscription. No Anthropic subscription needed. ｜ 🚢 让 Claude Code 的 ⚙️ Dynamic Workflow、👥 Agent Team、⚡ Subagent 用上任意第三方模型 — DeepSeek · GLM · Kimi · Qwen…… 或你的 Codex 订阅,无需 Claude 订阅 | Go |
| [zeroshot](https://github.com/the-open-engine/zeroshot) | Your autonomous engineering team in a CLI. The agent loop produces senior-level code that you can actually trust in prod because of non-negotiable feedback from independent reviewers. Supports Claude Code, OpenAI Codex, OpenCode, and Gemini CLI with trivial setup. | JavaScript |
| [fabro](https://github.com/fabro-sh/fabro) | ⚒️ The open source dark software factory for expert engineers. | Rust |
| [smolfs](https://github.com/CelestoAI/smolfs) | Durable workspace folders for AI agents. | Rust |
| [tinyagents](https://github.com/tinyhumansai/tinyagents) | A recursive language-model (RLM) harness for Rust. | Rust |
| [agentic-orchestrator](https://github.com/doordash-oss/agentic-orchestrator) | An AI development workflow orchestrator that runs research, planning, implementation, code review, and pull requests concurrently from a single terminal. | Go |
| [Ornith-1](https://github.com/deepreinforce-ai/Ornith-1) | Self-improving open-source coding models (9B–397B MoE, post-trained on Gemma 4 and Qwen 3.5) achieving state-of-the-art performance on coding benchmarks such as SWE-Bench and Terminal-Bench. | Various |
| [hermes-synapse](https://github.com/pauloberezini/hermes-synapse) | Visual multi-agent orchestrator with a drag-and-drop DAG canvas, dynamic LLM planning loops, permission-based tool execution, and local Qdrant RAG. | Python |
| [peerd](https://github.com/NotASithLord/peerd) | The first AI agent harness native to the browser. A browser extension that runs a full agent loop where you already work: it drives your tabs, spins up sandboxed compute (JS notebooks, WASM Linux VMs, client-side apps), and shares what it builds peer-to-peer. BYOK, no backend, no telemetry. | JavaScript |
| [cruxible](https://github.com/cruxible-ai/cruxible) | Hard, verifiable state layer for AI agents | Python |
| [talon](https://github.com/dylanneve1/talon) | 🦅 Multi-platform agentic AI harness — runs on Telegram, Discord, Teams & Terminal with a pluggable backend (Claude, Kilo, OpenCode, Codex, OpenAI Agents), full MCP tool access, and persistent background agents (Goals, Heartbeat, Dream). | TypeScript |
| [ard-spec](https://github.com/ards-project/ard-spec) | Agentic Resource Discovery (ARD) specification | Python |
| [mesh-llm](https://github.com/Mesh-LLM/mesh-llm) | Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat. | Rust |
| [anything-llm](anything-llm.md) | Stop renting your intelligence. Own it with AnythingLLM. Everything you need for a powerful local-first agent experience | JavaScript |
| [AI Commander](https://aicommander.dev) | Remote shell relay that lets Claude, Codex, ChatGPT, or any MCP/HTTP client run real shell commands on your machines over a secure relay — no exposed SSH, open ports, or VPN. | SaaS |
| [beam_weaver](https://github.com/caudena/beam_weaver) | Elixir-native LangChain, LangGraph, and DeepAgents for traceable LLM apps: OTP workflows, tools, memory, human-in-the-loop, streaming, and WeaveScope tracing. | Elixir |
| [GitAgent Protocol](https://www.gitagent.sh/) | A framework-agnostic, git-native standard for defining AI agents. Your repository becomes your agent — clone a repo, get an agent. Supports compliance, versioning, and export to multiple frameworks. | TypeScript |
| [clawk](https://github.com/clawkwork/clawk) | Give coding agents a disposable Linux VM, not your laptop. Agents work inside a disposable Linux VM with your code mounted in, root in the guest, no permission prompts, while your files and keychain stay out of reach. | Go |
| [Hiver](https://hiver.sh) | Replayable sandboxes for AI agents. Provides isolated environments with governed workspaces, policy-gated actions, and full end-to-end replay across every browser action, file change, network request, tool call, and approval. | TypeScript |
| [Halley](https://github.com/A-Wattamwar/halley) | OpenTelemetry-native observability backend that records production agent runs as bit-fidelity cassettes, turning them into deterministic regression tests in CI at zero LLM cost. | Rust |
| [Contractor](https://github.com/chrstian6/contractor) | A delegation-driven operating system for Claude Code that uses a multi-agent swarm (orchestrator, architect, builder swarm, reviewers) for disciplined, research-first development workflows. | JavaScript |
| [cwc-long-running-agents](https://github.com/anthropics/cwc-long-running-agents) | Harness primitives for long-running Claude agents — default-FAIL contracts, fresh-context evaluators, and agent-maintained handoff hooks. From Anthropic's Code with Claude 2026. | Shell |
| [qm](https://github.com/yc-software/qm) | Multiplayer agent harness for work. | TypeScript |
| [jcode](https://github.com/1jehuang/jcode) | The most RAM efficient harness. | Rust |
| [OpenTag](https://github.com/CopilotKit/OpenTag) | Open-source, self-hosted on-call triage assistant for Slack and Microsoft Teams — clone it, customize it, ship your own. Built on the Channels SDK. | TypeScript |
| [channels-sdk](https://github.com/CopilotKit/channels-sdk) | Open-source SDK for bringing AI agents into chat platforms — Slack, MS Teams, Discord, Telegram — with native interactive UI. | TypeScript |
| [all-agentic-architectures](https://github.com/FareedKhan-dev/all-agentic-architectures) | 35 production-grade agentic AI architectures (Reflexion, LATS, GraphRAG, MemGPT, Voyager, BrowserAgent…) as a Python library and runnable textbook with a 17-task benchmark leaderboard. | Jupyter Notebook |
| [prime-agent](https://github.com/PrimeIntellect-ai/prime-agent) | A self-improving RLM (recursive language-model) agent for coding workflows and long-running autonomous tasks. | TypeScript |
| [OpenWorker](https://github.com/andrewyng/openworker) | Open-source AI coworker that lives on your desktop and delivers finished work, not just chat — BYO key, runs on your machine. | Python |
| [LifeOS](https://github.com/danielmiessler/LifeOS) | A general hill-climbing AI harness that helps you move from Current State to Ideal State in both Life and Work. | TypeScript |
| [LibreChat](https://github.com/danny-avila/LibreChat) | Enhanced self-hosted ChatGPT clone with Agents, MCP, Skills, multi-model switching, and secure multi-user auth. | TypeScript |
| [loopx](https://github.com/huangruiteng/loopx) | Lightweight loop-engineering state kernel for long-running AI agent teams — durable goals, quota-aware auto-wake, executable todos, evidence logs, verifiable handoffs. | Python |
| [AgentENV](https://github.com/kvcache-ai/AgentENV) | A distributed platform for running agent environments at scale. | Rust |
| [Dify](https://github.com/langgenius/dify) | Build agentic workflows and RAG pipelines with rich AI model and tool support on one collaborative workspace — cloud, VPC, or self-hosted. | TypeScript |
| [computer](https://github.com/cloudflare/computer) | Give your agent a computer. | TypeScript |
| [Paperclip](https://github.com/paperclipai/paperclip) | The open-source app everyone uses to manage agents at work. | TypeScript |
| [SoL-Pi](https://github.com/NVlabs/SoL-Pi) | Scaling auto-research loops for efficient agent harnesses | TypeScript |
| [Utopia](https://github.com/deeplethe/utopia) | Open-source enterprise world model | Rust |
| [teamai-cli](https://github.com/Tencent/teamai-cli) | CLI for making every team AI-native with collaborative agent workflows | TypeScript |
| [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | Open-source Grok Bot alternative with a virtual machine bots can use | TypeScript |
| [rakazo](https://github.com/elie222/rakazo) | Open-source Grok Bot alternative — choose your own model and sandbox | TypeScript |
| [helix-foundry](https://github.com/HelixDB/helix-foundry) | Local-first data workspace built on HelixDB and DuckDB — connect your tools, get a connected ontology | TypeScript |
| [nao](https://github.com/getnao/nao) | Open-source analytics agent — create context with CLI, deploy chat interface for everyone | Python |
| [laya](https://github.com/NandhaKishorM/laya) | Non-autoregressive System 1 decision engine — typed choice, score and yes/no decisions in a single forward pass, 100+ languages | Python |
| [openrig](https://github.com/mvschwarz/openrig) | Build your own network of agents from Claude Code, Codex and Pi — persistent teams with roles, shared context and owned work | TypeScript |
| [Octop](https://github.com/TencentCloud/Octop) | Self-hosted AI assistant — multi-user, multi-agent with expert library, connectors, and ACP integration | Python |
| [OpenIntelligentUI](https://github.com/CopilotKit/OpenIntelligentUI) | Open-Source Generative UI Framework — answers you can interact with (3D, charts, tools, maps) | TypeScript |
| [Agent Substrate](https://github.com/agent-substrate/substrate) | Security-hardened, zero-trust runtime for sandboxed agents with 10x higher density than containers. Supports microVMs and gVisor with sub-500ms resume operations. | Rust |
| [Board](https://github.com/vercel/board) | Message board for teams and AI agents with channels, threads, and tasks. Lives in Vercel's API with no deployment needed. | TypeScript |
| [kagent](https://github.com/kagent-dev/kagent) | Cloud-native Kubernetes framework for building, deploying, and managing AI agents with ADK (Go/Python), Codex, Claude, MCP tools, and observability. | Go |
| [Rivet](https://github.com/rivet-dev/rivet) | Fast, high-density, scalable orchestrator for agentic workloads. 72 KB per Actor, 4.99ms p99 cold starts, built on S3 at SSD speeds. One Actor per agent/user/session. | TypeScript |
| [AgentPilot](https://github.com/HKUDS/AgentPilot) | 9B strategy model guides agent's next move. Better decisions, fewer wasted tokens. Online policy learning + agent workspaces for algorithm dev, research, computer use. | Python |
| [CompanyOS](https://github.com/kortix-ai/CompanyOS) | Open-source operating system for AI-native companies. Connect data sources, orchestrate agents, ship custom pi-based agents from one git repo. Event-driven, multiplayer, any model. | TypeScript |
| [exxperts](https://github.com/EXXETA/exxperts) | Free, open-source desktop AI app that shows you what it would remember before saving. One room per project, sign in with ChatGPT/Claude/Copilot. | TypeScript |
| [PipesHub](https://github.com/pipeshub-ai/pipeshub-ai) | Open-source context layer for AI agents and enterprise search. Permission-aware search across 30+ sources (Slack, Drive, Jira, GitHub, M365) for agents via MCP/SDKs. | TypeScript |
| [Raven](https://github.com/EverMind-AI/Raven) | The harness of harnesses — recursive self-improving multi-agent ecosystem with built-in agents for research, coding, design, and automation | Python |
| [CopilotKit/OpenDuet](https://github.com/CopilotKit/OpenDuet) | Proactive AI agent with its own computer that briefs you each morning and asks before acting on sensitive operations. | TypeScript |
| [Th0rgal/orb](https://github.com/Th0rgal/orb) | Unified AI agent orchestrator connecting providers, machines, and harnesses with native desktop and Android clients. | Lean |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 100+ open-source AI agents, agent skills, and RAG apps with hand-built end-to-end templates. | Python |
| [AI-DLC Workflows](https://github.com/awslabs/aidlc-workflows) | AI-Driven Development Life Cycle adaptive workflow steering for AI coding agents across Claude Code, Codex, Cursor, and GitHub Copilot. | TypeScript |
| [AgentCraft](https://github.com/blendi-remade/agentcraft) | Manage real AI coding agents inside a Minecraft studio with multi-agent workflows and git worktree isolation. | Java |
| [Nod](https://github.com/n8n-io/nod) | Local-first personal agent with computer use, task queues, and multi-agent collaboration | TypeScript |
| [OpenBot](https://github.com/nightly-labs/openbot) | Local-first desktop workspace for persistent AI teammates with Codex, Claude, and Grok support | TypeScript |
| [Mini Harness](https://github.com/phuryn/mini-harness) | Educational AI coding harness in ~1,500 lines of Python with goal mode, permissions, and MCP | Python |
| [Box](https://github.com/strands-agents/box) | Sandbox for running AI agents with policy-based restrictions on execution, files, and network | Rust |
| [Humanbound](https://github.com/humanbound/humanbound) | Open-source adversarial testing engine for AI agents with multi-turn attacks and security scoring | Python |
| [Mobile Agent Testers](https://github.com/pierridotite/mobile-agent-testers) | 20 AI testers on 20 different phones in parallel on GitHub free runners finding broken flows and accessibility bugs | JavaScript |
| [Switch](https://github.com/sandbox-quantum/switch) | Multi-agent orchestration in Slack, Teams, Discord with self-hosted rooms and GitHub/Jira connectors | TypeScript |
| [NOCA](https://github.com/NVIDIA/NOCA) | NVIDIA Open Computer Agent — CLI computer-use agent for desktop, browser, and terminal workflows on isolated target machines. | Python |

## AI Coding Assistants & Harnesses

Tools for building deterministic, repeatable AI coding workflows.

| Tool | Description | Language |
|------|-------------|----------|
| [harness2](https://github.com/google-research/harness2) | Plug-and-play framework for recursive agent harnessing in an open world — task-level and harnessing-level recursion with parallel/sequential modes | Python |
| [free-claude-code](https://github.com/Alishahryar1/free-claude-code) | Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode for free (1.3B+ free tokens) with 12 supported harnesses and 61 providers | TypeScript |
| [t3code](https://github.com/pingdotgg/t3code) | Open-source control plane for coding agents — run Claude Code, Codex, Cursor, OpenCode on your machine with desktop, web, and phone interface | TypeScript |
| [open-code-review](https://github.com/alibaba/open-code-review) | Secure, fast, efficient code review tool — hybrid deterministic pipelines + LLM Agent with line-level precision and built-in security rulesets | TypeScript |
| [Get Sh*t Done (GSD)](https://github.com/gsd-build/get-shit-done) | Light-weight meta-prompting and spec-driven development system for Claude Code | Various |
| [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | Breakthrough Method for Agile AI-Driven Development in JavaScript projects | JavaScript |
| [Archon](https://github.com/coleam00/Archon) | The first open-source harness builder for AI coding to make AI coding deterministic | Python |
| [book-to-skill](https://github.com/virgiliojr94/book-to-skill) | Converts technical books into structured Claude Code skills | Various |
| [claude-hud](https://github.com/jarrodwatts/claude-hud) | Real-time status display plugin for Claude Code tracking context and tools | TypeScript |
| [codegraph](https://github.com/colbymchenry/codegraph) | Semantic knowledge graph of codebases to reduce token usage and tool calls | Various |
| [codewiki.google](https://codewiki.google/) | Automatically generates and maintains structured documentation and architecture diagrams | SaaS |
| [junction](https://github.com/Plaer1/junction) | VS Code chat sidebar that unifies local AI coding agents (OpenClaw, Hermes, etc.). | TypeScript |
| [Freebuff](https://freebuff.com/) | Free coding agent with specialized subagents and ChatGPT support | TypeScript |
| [Harness Engineering](https://openai.com/index/harness-engineering/) | Blog post detailing harness engineering techniques for building reliable AI systems | Blog |
| [html-anything](https://github.com/nexu-io/html-anything) | Turns Markdown, CSV, or JSON into single-file HTML artifacts using agent sessions | Various |
| [openui](https://github.com/thesysdev/openui) | Full-stack Generative UI framework for streaming interactive components | TypeScript |
| [Understand-Anything](https://github.com/Lum1104/Understand-Anything) | Scans codebases to build interactive knowledge graphs and dashboards | Various |
| [zero](https://github.com/vercel-labs/zero) | Systems programming language designed for AI agents with JSON diagnostics | Zero |
| [Spec Kit](https://github.com/github/spec-kit) | An open source toolkit that allows you to focus on product scenarios and predictable outcomes instead of vibe coding every piece from scratch. | Various |
| [Agent of Empires](https://github.com/njbrake/agent-of-empires) | Manage multiple Claude Code, OpenCode, and other AI coding agents via TUI or Web | Go |
| [IBM Bob](https://bob.ibm.com/) | Enterprise AI coding agent with agentic modes, literate coding (human language), real-time code reviews, enterprise ecosystem integration | SaaS |
| [Crush](https://github.com/charmbracelet/crush) | Glamourous agentic coding for all. Terminal-based coding assistant with multi-model and LSP support. | Go |
| [Spec-Kit](https://github.com/github/spec-kit) | Toolkit to help you get started with Spec-Driven Development. | Various |
| [Claude Code Harness](https://github.com/Chachamaru127/claude-code-harness) | Dedicated development harness with autonomous Plan→Work→Review cycle for high-quality output | Shell |
| [code-review-skill](https://github.com/awesome-skills/code-review-skill) | Comprehensive code review skill for Claude Code covering React 19, Vue 3, Rust, TypeScript, and more | HTML |
| [AWS Well-Architected Skills](https://github.com/aws-samples/sample-well-architected-skills-and-steering) | Reusable skills teaching AI coding agents to apply the AWS Well-Architected Framework | Python |
| [oh-my-pi](https://github.com/can1357/oh-my-pi) | AI coding agent for the terminal with hash-anchored edits, LSP, subagents, and browser | TypeScript |
| [OpenHuman](https://github.com/tinyhumansai/openhuman) | Personal AI superintelligence — private, simple, and extremely powerful | Rust |
| [aider](https://github.com/paul-gauthier/aider) | AI pair programming in your terminal; connects to LLMs to edit code in your local git repo. | Python |
| [agents-cli](agents-cli.md) | Command-line tool and skills package to streamline the Agent Development Lifecycle (ADLC) on Google Cloud. | Python |
| [Foreman](foreman.md) | Boris-style agentic orchestrator TUI that supervises headless Claude Code agents through a gated delivery pipeline. | Python |
| [hunk](https://github.com/modem-dev/hunk) | Review-first terminal diff viewer for agentic coders | TypeScript |
| [Code-Duo](https://github.com/norika1207-lab/Code-Duo) | Two AI coding agents — Claude & Codex — in one window. Stream every step, cross-review, watch the cost, and catch the AI that claims it did the work but didn't. Subscription-driven, no API. | Python |
| [donecheck](https://github.com/AtharvaMaik/donecheck) | Proof-of-done for AI coding agents. Local evidence receipts for Codex, Claude Code, Cursor, and GitHub Actions. | Python |
| [soba-agent](https://github.com/avacadorun-dev/soba-agent) | Proactive CLI coding agent with self-modifying skills, context management, and hybrid visual tooling. | TypeScript |
| [loop-engineering](https://github.com/cobusgreyling/loop-engineering) | Practical patterns, starters & CLI tools for loop engineering with AI coding agents. Design systems that prompt and orchestrate agents (inspired by Addy Osmani and Boris Cherny). Includes loop-audit, loop-init, loop-cost. | JavaScript |
| [cli-continues](https://github.com/yigitkonur/cli-continues) | resume any AI coding session in another tool — Claude Code, Copilot, Gemini, Codex, Cursor | TypeScript |
| [Godcoder](https://github.com/eli-labz/Godcoder) | A local-first, open-source coding agent for your desktop. Bring your own LLM key; your code stays on your machine and only ever leaves to the model provider. The AI Agent builds its own Harnes. | Rust |
| [openwiki](https://github.com/langchain-ai/openwiki) | OpenWiki is a CLI that writes and maintains agent documentation for your codebase. | TypeScript |
| [deepwiki-rs](https://github.com/sopaco/deepwiki-rs) | Turn code into clarity. Generate accurate technical docs and AI-ready context in minutes—perfectly structured for human teams and intelligent agents. | Rust |
| [cc-switch-cli](https://github.com/SaladDay/cc-switch-cli) | ⭐️ A cross-platform CLI All-in-One assistant tool for Claude Code, Codex & Gemini CLI. | Rust |
| [loopy](https://github.com/Forward-Future/loopy) | A library of practical AI-agent loops and an installable skill for finding, adapting, and designing repeatable agent workflows. | JavaScript |
| [code-review-graph](https://github.com/tirth8205/code-review-graph) | Local-first code intelligence graph for MCP and CLI. Builds a persistent map of your codebase so AI coding tools read only what matters, with benchmarked context reductions on reviews and large-repo workflows. | Python |
| [claude-token-efficient](https://github.com/drona23/claude-token-efficient) | One CLAUDE.md file. Keeps Claude responses terse. Reduces output verbosity on heavy workflows. Drop-in, no code changes. | Python |
| [groundtruth](https://github.com/akahkhanna/groundtruth) | Groundtruth — a Claude Code plugin that audits whether an agent actually did what it was asked; catches the false 'Done' on Stop (missed subtasks, stubs, false 'tests pass', overridden rules). | JavaScript |
| [learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | Project-based course on building AI coding agent harnesses from 0 to 1 | Markdown |
| [ts-rust](https://github.com/pingdotgg/ts-rust) | Rust port of the TypeScript compiler achieving 4.35× faster type checking than tsc 7 | Rust |
| [OpenSpec](OpenSpec.md) | Spec-driven development (SDD) for AI coding assistants. | TypeScript |
| [Factory Droid](https://docs.factory.ai/cli/getting-started/overview) | Factory's power in your terminal — a CLI coding agent ('droid') for agentic software development. | SaaS |
| [Factory AutoWiki](https://docs.factory.ai/cli/features/wiki/overview) | Generates comprehensive, structured wikis and documentation for your repositories automatically. | SaaS |
| [DeepWiki](https://deepwiki.com/) | AI documentation you can talk to — up-to-date docs for every repo, powered by Devin (Think Deep Research for GitHub). | SaaS |
| [MiMo Code](https://mimo.xiaomi.com/coder?lang=en) | Xiaomi's MiMo open-source coding models and agent playground for agentic software engineering. | SaaS |
| [Abralo](https://abralo.com) | Runs many Claude Code agents at once in one native window — lightweight, local, multi-agent management for your own Claude. | SaaS |
| [improve](https://github.com/shadcn/improve) | Use your most capable model to audit your codebase and write plans for cheaper models to execute. | Various |
| [Supacode](https://github.com/supabitapp/supacode) | Native terminal coding agents command center — run 50+ worktree coding agents in parallel. | Swift |
| [Codex Plugin for Claude Code](https://github.com/openai/codex-plugin-cc) | Official OpenAI plugin to use Codex from inside Claude Code — review code, delegate tasks, run adversarial reviews, and manage background jobs. | JavaScript |
| [aidermacs](https://github.com/MatthewZMD/aidermacs) | AI pair programming in Emacs with Aider. | Emacs Lisp |
| [Termic](https://termic.dev) | Run claude, codex, antigravity and more in parallel, each in its own git worktree — spawns the real CLIs in PTYs, free and open source (AGPL-3.0). | Desktop |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | Plugin-based harness where everything is a plugin | TypeScript |
| [Graft](https://github.com/trailhq/Graft) | Context layer for Claude Code, Cursor, Codex & Gemini — faster, cheaper, codebase-aware | TypeScript |
| [Orca](https://github.com/stablyai/orca) | ADE for working with a fleet of parallel coding agents, on desktop, mobile, or remote | TypeScript |
| [Impeccable](https://github.com/pbakaus/impeccable) | Design vocabulary and polish system for coding agents with commands for critique, audit, and catching AI design slop. | TypeScript |
| [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | Bug hunting and red-team skill bundle with 85 skills, 681 disclosed patterns across 24 vulnerability classes, plus enterprise attack matrices. | Markdown |
| [Trail-Code](https://github.com/trailhq/Trail-Code) | Self-learning context layer for coding agents providing a code map and team learnings. 46% fewer tool calls, 60% less time on SWE-bench. | TypeScript |
| [OpenCode](https://github.com/anomalyco/opencode) | The open-source AI coding agent with build and plan modes. | TypeScript |
| [CodeKB](https://github.com/awslabs/codekb) | Cross-repository code understanding for autonomous software factories with semantic search, space overviews, and Agent Hopper. | Python |
| [Microsoft Copilot SDK](https://github.com/microsoft/copilot-sdk) | Multi-platform SDK for integrating GitHub Copilot Agent runtime into apps. Available in Python, TypeScript, Go, .NET, Java, and Rust. | Various |
| [CodeAF](https://github.com/Agent-Field/CodeAF) | Open-source software factory for open models - #1 on DeepSWE benchmark, lowest cost per solved issue | Go |
| [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) | Proactive coding agent for GitHub repositories packaged as DeepSeek Harness bundle with autonomous work-item handling. | TypeScript |
| [DevVM](https://github.com/devvmhq/devvm) | One isolated VM per project with project-specific toolchain, ready for coding agents with network tiers and git worktree safety. | Go |
| [OpenComputer](https://github.com/diggerhq/opencomputer) | Open-source self-hostable Devin alternative with Slack integration, 3.3× faster than Devin in benchmarks. | TypeScript |
| [Elephant Goldfish Model](https://github.com/google/elephant-goldfish-model) | Plugin for designing and reviewing software with agents using context-rich drafting and fresh-eye review. | Various |
| [code-proof](https://github.com/facebookresearch/code-proof) | Agentic skill that finds bugs in real code with Lean 4 and proves their absence in C. | Lean |
| [nanolize](https://github.com/NVlabs/nanolize) | Rewrites any existing repository into a compact nano repo while preserving every behavior you select; keeps agent-written code lean. | Python |

## Data & OSINT

Tools for open-source intelligence and real-time data aggregation.

| Tool | Description | Language |
|------|-------------|----------|
| [osiris](https://github.com/simplifaisoul/osiris) | Real-time OSINT dashboard and intelligence platform with flight tracking and CCTV | Various |
| [FlowSint](https://github.com/reconurge/flowsint) | Visual, flexible graph-based investigation platform for cybersecurity analysts and investigators | TypeScript |

---
| [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees. | Python |
| [worldmonitor](worldmonitor.md) | Real-time global intelligence dashboard. AI-powered news aggregation, geopolitical monitoring, and infrastructure tracking in a unified situational awareness interface | TypeScript |

## Diagramming & Architecture

Tools for creating software architecture diagrams and visualizations.

| Tool | Description | Language |
|------|-------------|----------|
| [archify](https://github.com/tt-a1i/archify) | Agent skill for verifiable architecture, sequence, and data-flow diagrams in self-contained HTML | JavaScript |
| [Architecture Diagram Generator](https://github.com/Cocoon-AI/architecture-diagram-generator) | Generate beautiful dark-themed system architecture diagrams as standalone HTML/SVG | TypeScript |
| [D2](https://github.com/terrastruct/d2) | A modern diagram scripting language that turns text into diagrams | Go |
| [D2 MCP](https://github.com/i2y/d2mcp) | An MCP server enabling D2 diagram generation and manipulation via Model Context Protocol | TypeScript |
| [Draw.io](https://github.com/jgraph/drawio) | JavaScript, client-side editor for general diagramming | JavaScript |
| [Draw.io MCP](https://github.com/jgraph/drawio-mcp) | MCP integration server for the draw.io diagramming tool | JavaScript |
| [Arc Kit](https://github.com/tractorjuice/arc-kit) | Toolkit for Enterprise Architecture Governance and Vendor Procurement processes | Various |
| [Structurizr](https://github.com/structurizr/structurizr) | Models-as-code tool for creating software architecture diagrams using the C4 model | Java |
| [Structurizr MCP](https://github.com/structurizr/structurizr/tree/master/structitizr-mcp) | Java-based models-as-code tool for creating C4 software architecture diagrams | Java |
| [LikeC4](https://github.com/likec4/likec4) | Visualize, collaborate, and evolve software architecture with live diagrams from code | TypeScript |
| [drawio-skill](https://github.com/chopratejas/drawio-skill) | Reusable draw.io skills for AI agents enabling automated diagramming. | JavaScript |

---
| [drawio-skill (Agents365)](https://github.com/Agents365-ai/drawio-skill) | Generate draw.io diagrams from natural language — 6 presets, vision self-check + up to 5-round refinement, codebase-to-diagram, 10,000+ official shapes & 321 AI/LLM brand logos. Exports PNG/SVG/PDF/JPG. | Python |
| [city-roads](https://github.com/anvaka/city-roads) | Visualization of all roads within any city | JavaScript |
| [codeflow](https://github.com/braedonsaunders/codeflow) | Paste any GitHub URL → interactive architecture map. See how files connect, find what breaks if you change something. No install, no accounts — runs entirely in your browser. | HTML |
| [Tech Tank](https://aitechtank.com/) | Ranked, filterable index of the architecture and dev tooling landscape, with treemap and list views. | Web |
| [C4 model](https://c4model.com/) | The C4 model — a hierarchical set of software architecture diagrams (context, container, component, code) for visualising and documenting systems. | Web |
| [Claude Code Flow Visualizer](https://github.com/oyekamal/claude-code-flow-visualizer) | A 100% client-side tool that parses Claude Code configurations (agents, skills, hooks, MCP servers) and renders them as an interactive flow graph for debugging and architectural review. | JavaScript |
| [Flint](https://github.com/microsoft/flint-chart) | A visualization language that lets AI agents reliably create expressive, good-looking charts from simple, human-editable chart specs. | TypeScript |
| [diagram-design](https://github.com/cathrynlavery/diagram-design) | 38 editorial diagram types for Claude Code, Codex, and Pi as self-contained HTML + SVG | HTML |
| [Plannotator](https://github.com/backnotprop/plannotator) | The workspace to stay in the loop with agents — shape, decide, plan, annotate, review code, share with team. Inbox surface, artifacts, code review in browser. | TypeScript |
| [archify](https://github.com/tt-a1i/archify) | Agent skill for verifiable architecture, sequence, and data-flow diagrams in self-contained HTML | JavaScript |

## Databases & Vector Stores

Specialized databases for AI applications and vector storage.

| Tool | Description | Language |
|------|-------------|----------|
| [Milvus](milvus.md) | High-performance, cloud-native vector database for scalable ANN search | Go |
| [ZVec](https://github.com/alibaba/zvec) | A lightweight, lightning-fast, in-process vector database for semantic search | Rust |
| [HelixDB](https://github.com/HelixDB/helix-db) | An open-source graph-vector database built from scratch in Rust | Rust |
| [TurboVec](https://github.com/RyanCodrai/turbovec) | A vector index built on TurboQuant, written in Rust with Python bindings. | Rust |
| [meilisearch](https://github.com/meilisearch/meilisearch) | Lightning-fast, ultra-relevant, and typo-tolerant open-source search engine. | Rust |
| [convex-backend](https://github.com/get-convex/convex-backend) | The open-source reactive database for app developers | TypeScript |
| [pgGraph](https://github.com/Evokoa/pgGraph) | Open-source graph database superpowers for your existing Postgres data. | Rust |
| [Dolt](https://github.com/dolthub/dolt) | Git for Data — version-controlled, forkable SQL database. | Go |
| [rainfrog](https://github.com/achristmascarl/rainfrog) | A database tool for the terminal. | Rust |
| [Ghost](https://ghost.build) | Hosted Postgres for developers and their agents — spin up, fork, and throw away; unlimited databases, MCP ready. | SaaS |
| [Harlequin](https://github.com/tconbeer/harlequin) | The SQL IDE for your terminal. | Python |
| [pgbot](https://github.com/pgrundev/pgbot) | Postgres intelligence for AI agents and apps | Go |
| [pg-jev](https://github.com/realZachi/pg-jev) | Ask your Postgres tables questions in plain language — PostgreSQL extension powered by TypeSafe's Jev | Rust |
| [GraphJin](https://github.com/dosco/graphjin) | One governed graph for AI agents — GraphQL + MCP over your databases, files, APIs, and code | Go |
| [Relate](https://github.com/relatedb/relate) | Embedded local, agent-native graph database supporting Cypher 25 written in Rust. Memory or transactional filesystem. | Rust |
| [Cube](https://github.com/cube-js/cube) | Open-source semantic layer for AI, BI, and embedded analytics. | Rust |
| [Unity Catalog](https://github.com/unitycatalog/unitycatalog) | Open, multi-modal catalog for data and AI, with an ontology branch extending it for semantic knowledge organization. | Java |

## Developer Tools & CLI

Command-line tools and utilities for developers.

| Tool | Description | Language |
|------|-------------|----------|
| [gitlogue](https://github.com/unhappychoice/gitlogue) | Cinematic Git commit replay tool for the terminal — turn your Git history into a living, animated story with realistic typing and syntax highlighting | Rust |
| [qlty](https://github.com/qltysh/qlty) | Code quality CLI for universal linting, auto-formatting, security scanning, and maintainability across 70+ tools for 40+ languages | Rust |
| [mimic](https://github.com/littledivy/mimic) | Intercept any app traffic (mobile, web), extract auth credentials, and generate a Python client library from captured endpoints | Python |
| [baml](https://github.com/BoundaryML/baml) | Domain-specific language for LLM functions with type safety and structured output | BAML |
| [ccusage](https://ccusage.com/) | Fast local CLI tool for tracking token usage and costs across AI coding agents | TypeScript |
| [Claudoscope](https://claudoscope.com) | Native macOS session viewer and cost analytics for Claude Code | Swift |
| [cmux](https://github.com/manaflow-ai/cmux) | Native macOS terminal optimized for managing multiple AI coding agent workspaces | Swift |
| [honker.dev](https://honker.dev/) | SQLite extension adding Postgres-style NOTIFY/LISTEN for event streams | C |
| [jamshid](https://github.com/PapaDanielVi/jamshid) | CLI tool for managing multiple Claude Code configuration profiles | Go |
| [SafePrompt](https://github.com/MarijaStavric24/SafePrompt) | Security-focused tool to mitigate prompt injection and ensure prompt hygiene | Various |
| [Sakutto](https://github.com/jammaru/sakutto) | Browser extension for on-device translation with local LLM supporting web pages, PDFs, images, and video captions | JavaScript |
| [WorkOS CLI](https://github.com/workos/cli) | AI-powered CLI that automatically integrates WorkOS AuthKit into 15+ frameworks | Go |
| [Ziggity](https://github.com/simoarpe/ziggity) | Ultra-fast keyboard-driven terminal UI for Git written in Zig with 3.2ms startup | Zig |
| [SmolVM](https://github.com/smol-machines/smolvm) | Tool to build and run portable, lightweight, self-contained VMs in Rust | Rust |
| [AWS Quick](https://aws.amazon.com/quick/) | Quick-start portal for launching and managing AWS resources | SaaS |
| [Atch](https://github.com/mobydeck/atch) | Lets you attach and detach terminal sessions for better session management | Rust |
| [Television](https://github.com/alexpasmantier/television) | A very fast, portable, and hackable fuzzy finder for the terminal | Rust |
| [CLI Printing Press](https://github.com/mvanhorn/cli-printing-press) | GOAT CLI tool for AI agents with SQLite sync, offline search, and compound insight | Go |
| [RTK](https://github.com/rtk-ai/rtk) | CLI proxy that cuts LLM token use by 60-90% on dev commands with a single Rust binary | Rust |
| [lean-ctx](https://github.com/yvgude/lean-ctx) | Context runtime for AI agents that reduces token waste by 60-95% via shell hook + MCP server | Rust |
| [rmux](https://github.com/helvesec/rmux) | Universal Rust multiplexer with typed SDK for driving any CLI or TUI app from code | Rust |
| [iii](https://github.com/iii-hq/iii) | Compose, extend, and observe every service in real-time | Rust |
| [Infracost](https://github.com/infracost/infracost) | Cloud cost intelligence for engineers, AI coding agents, and CI/CD — shift FinOps left | Go |
| [Microsoft FinOps Toolkit](https://github.com/microsoft/finops-toolkit) | Tools and resources to adopt and implement FinOps capabilities across the Microsoft Cloud | PowerShell |
| [MarkItDown](https://github.com/microsoft/markitdown) | Python tool for converting files and office documents to Markdown | Python |
| [gogcli](https://github.com/openclaw/gogcli) | Google Workspace in your terminal — CLI for Gmail, Calendar, Drive, and more | Go |
| [wacli](https://github.com/openclaw/wacli) | WhatsApp CLI: sync, search, send messages from the terminal | Go |
| [SlaCrawl](https://github.com/steipete/slacrawl) | CLI terminal app for Slack with SQLite backend | Go |
| [github.gg](https://www.github.gg/) | GitHub tooling and developer utilities platform | SaaS |
| [ponytail](https://github.com/chopratejas/ponytail) | "The lazy senior dev" agent ruleset; designed to write 80-94% less code. | JavaScript |
| [opik](opik.md) | Debug, evaluate, and monitor LLM applications, RAG systems, and agentic workflows. | Python |
| [ccglass](ccglass.md) | Local observability tool for AI agents (Claude Code, Codex, Kimi) to inspect prompts and tool calls. | Node |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Engineering-first agent skills designed for real software development workflows. | Shell |
| [ast-grep](ast-grep.md) | CLI tool for structural search, lint, and rewrite based on AST. | Rust |
| [ntfy.sh](https://ntfy.sh/) | Send push notifications to your phone or desktop via PUT/POST. | Go |
| [langfuse](https://github.com/langfuse/langfuse) | Open-source LLM engineering platform for observability, evaluation, and prompt management. | TypeScript/Python |
| [testcontainers](https://testcontainers.com/) | Library for providing throwaway docker containers for integration testing. | Java |
| [k3d](https://k3d.io/) | Lightweight CLI wrapper to run k3s (minimal Kubernetes distribution) inside Docker containers. | Go |
| [AWS Emulator](https://github.com/aws/aws-emulator) | Local emulator of AWS APIs for testing without AWS account. No graphical interface, works with AWS CLI/SDKs. | Rust |
| [Arnis](https://github.com/louis-e/arnis) | Generate any real-world location in Minecraft with high detail. Processes OpenStreetMap and elevation data. | Rust |
| [cogit](https://github.com/erensrtky/cogit) | Git for the intent behind agent-written code. Records what agents decided and why, links every commit to the thought. | TypeScript |

---
| [claude-pulse](https://github.com/nikitadoudikov/claude-pulse) | Local, zero-dependency dashboard for Claude Code: live token usage and context, lost-session recovery, full-text search, and approve tool calls from your phone. | JavaScript |
| [tmux-agent-state](https://github.com/Gentleman-Programming/gentle-agent-state) | See which AI coding agent needs you — right in your tmux tab bar. A colored dot per window (working/blocked/idle) with off-screen sound alerts. Works with opencode, pi, Claude Code & Codex. | Shell |
| [abtop](https://github.com/graykode/abtop) | Like htop, but for AI coding agents. Monitor Claude    Code & Codex CLI sessions, tokens, context window,    rate limits, and ports in real-time. | Rust |
| [tokscale](https://github.com/junhoyeo/tokscale) | 🛰️ A CLI tool for tracking token usage from OpenCode, Claude Code, 🦞OpenClaw, Pi, Codex, Gemini, Cursor, AmpCode, Factory Droid, Kimi, and more! • 🏅Global Leaderboard + 2D/3D Contributions Graph | Rust |
| [awesome-tuis](https://github.com/rothgar/awesome-tuis) | List of projects that provide terminal user interfaces | Various |
| [ctx](https://github.com/ctxrs/ctx) | Search the coding agent history already on your machine | Rust |
| [reclaim](https://github.com/Ysh204/reclaim) | A blazing fast CLI tool to find and clean up regenerable developer junk (node_modules, target, .venv, etc.) across your workspace. | Rust |
| [retok](https://github.com/d-date/retok) | Token-efficiency analyzer for AI coding agents (Claude Code, OpenAI Codex CLI): cost estimates, cache analysis, and savings advice. Zero dependencies. | Python |
| [claude-history](https://github.com/raine/claude-history) | Fuzzy-search Claude Code conversation history | Rust |
| [pokayoke](https://pokayoke.codes) | Repo policy tooling for checks that sit between linting and project reachability. | Various |
| [Apache OptaPlanner](https://kie.apache.org/components/optaplanner) | Open-source AI constraint solver for optimization at scale — vehicle routing, employee rostering, and other planning problems. | Java |
| [Fresh](https://getfresh.dev/) | The Terminal IDE — one static binary with instant startup, broad LSP coverage, magit-style diff review, project-wide search, huge-file editing, SSH remote editing, and TypeScript plugins. | Various |
| [mise](https://mise.jdx.dev/) | mise-en-place — a dev environment and task runner that activates tools/languages per project and replaces nvm/pyenv/asdf. | Rust |
| [SocratiCode](https://github.com/giancarloerra/SocratiCode) | Enterprise-grade codebase intelligence with hybrid semantic search, polyglot dependency graphs, and symbol-level impact analysis — zero-setup, local & private as Plugin/Skill/Extension or MCP. | TypeScript |
| [Blume](https://github.com/haydenbleasel/blume) | A zero-config, AI-ready documentation generator that produces production-grade docs sites from Markdown/MDX folders, built on Astro with built-in search and LLM-friendly exports. | TypeScript |
| [Atuin](https://atuin.sh/) | Shell history manager that syncs, searches, and backs up your command-line history with end-to-end encryption across machines. Includes built-in AI assistance for debugging. | Rust |
| [Agent Flow](https://github.com/patoles/agent-flow) | Real-time visualization of Claude Code and Codex agent orchestration — watch agents think, branch, and coordinate as an interactive node graph. | TypeScript |
| [tuistore](https://github.com/Gheat1/tuistore) | TUI app store — browse, search, and one-key-install terminal apps, seeded from awesome-tuis. | Python |
| [cc-dejavu](https://github.com/Michaelliv/cc-dejavu) | CLI tool to search and browse Claude Code bash command history. | TypeScript |
| [tuicr](https://github.com/agavra/tuicr) | A code review TUI with vim keybindings. | Rust |
| [mindwalk](https://github.com/cosmtrek/mindwalk) | A visualization tool that replays coding-agent sessions on a 3D map of your codebase. | Go |
| [posting](https://github.com/darrenburns/posting) | The modern API client that lives in your terminal. | Python |
| [Netdata](https://github.com/netdata/netdata) | The fastest path to AI-powered full-stack observability, even for lean teams. | Go |
| [beautify-github-readme](https://github.com/oil-oil/beautify-github-readme) | Design clear, theme-specific GitHub README homepages with SVG titles and maintainable Markdown. | Python |
| [crabbox](https://github.com/openclaw/crabbox) | Generic remote software testing and exec control plane — warm a box, sync the diff, run the suite on cloud, SSH hosts, or sandbox providers. | Go |
| [netboot.xyz](https://netboot.xyz/) | A small iPXE bootloader that opens to a menu of network installers, live distros, and rescue tools fetched over the network. | iPXE |
| [tgrep](https://github.com/microsoft/tgrep) | Trigram-indexed grep with client/server architecture for fast regex search in large codebases | Rust |
| [terminal-code](https://github.com/zenbu-labs/terminal-code) | VS Code in the terminal | TypeScript |
| [terminal-browser](https://github.com/zenbu-labs/terminal-browser) | A web browser inside your terminal | Rust |
| [GitReverse](https://www.gitreverse.com/) | Reverse-engineers a GitHub repo or website into a prompt you can build from | SaaS |
| [typesafe-computer-use](https://github.com/awlevin/typesafe-computer-use) | Computer use for ~$0.0002/step: OCR the screen, classify next action with TypeSafe, click. macOS. | Python |
| [e2e](https://github.com/tester-army/e2e) | Next generation e2e testing framework for web and mobile apps — describe a goal in natural language, agent drives the app | TypeScript |
| [waza](https://github.com/microsoft/waza) | CLI/Framework for Agent Skills — create, test, measure and improve skill quality and effectiveness | Go |
| [ARahim3/DigUp](https://github.com/ARahim3/DigUp) | Search your computer by what's in files using EmbeddingGemma 2 for photos, PDFs, documents, recordings, and code on-device. | Various |
| [EL4CTEO/shrink-anything](https://github.com/EL4CTEO/shrink-anything) | Delete dead code, files, dependencies and assets in any codebase while running tests to keep only what passes. | Rust |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | Profile your app and port hot functions to Rust with coding agents, proving behavior equivalence on recorded calls. | Rust |
| [FinanceFlash/unvibecode](https://github.com/FinanceFlash/unvibecode) | Reverse engineer complex codebases into business workflows, connected code, edge cases, and evidence-backed risks. | Python |
| [alexeyw/lot-map](https://github.com/alexeyw/lot-map) | Live map beside Claude Code chat showing tool calls, model steps, hooks, and skills lighting up in real-time. | TypeScript |
| [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | Remove NVIDIA's FP16/BF16/TF32 tensor core speed cap on GeForce 20/30/40 series cards for 2× AI throughput. | C |
| [anderspitman/awesome-tunneling](https://github.com/anderspitman/awesome-tunneling) | Curated list of ngrok alternatives and tunneling software with focus on self-hosting. | Markdown |
| [AgentMon Live](https://github.com/codenotary/agentmon-live) | Done gate for Claude Code plus live session viewer for Claude Code, Codex, and Kiro Crew beside chat or in browser. | TypeScript |
| [terminal-mac](https://github.com/govijr/terminal-mac) | Separate macOS desktop for computer-use agents viewed and controlled from terminal with MCP tools and inline graphics. | Swift |
| [rust-anything](https://github.com/erkamyaman/rust-anything) | Migrate apps to Rust piece by piece while checking behavioral equivalence against the original at every step. | Rust |
| [rscode](https://github.com/rokartur/rscode) | Visual Studio Code rebuilt in Rust. | Rust |
| [WireMock](https://github.com/wiremock/wiremock) | Mock HTTP services for testing with flexible request matching and response stubbing. | Java |

## Developer Utilities

Developer utilities for enhanced productivity and code quality.

| Tool | Description | Language |
|------|-------------|----------|
| [handwired](https://github.com/chenglou/handwired) | Turn regular JavaScript code into a fully differentiable neural net with no training required using matrix multiplication. | JavaScript |
| [Handwritten2PDF](https://github.com/cometscome/handwritten2pdf) | Codex skill for transforming handwritten lecture notes and images into readable LaTeX/PDF teaching materials with figure verification. | Various |

## Finance & Trading

| Tool | Description | Language |
|------|-------------|----------|
| [Anthropic Financial Services](https://github.com/anthropics/financial-services) | Anthropic financial services reference implementation using Claude | Python |
| [Microsoft QLib](https://github.com/microsoft/qlib) | AI-driven quant investment platform for research, modeling, and automated R&D | Python |
| [AI4Trade](https://ai4trade.ai/) | AI-powered platform offering advanced tools for trading and market analysis | SaaS |
| [Corgi Insure](https://www.corgi.insure/) | Insurance products and services platform | SaaS |

---

## Legal & Compliance

AI tools and agent skills specialized for legal professionals and compliance workflows.

| Tool | Description | Language |
|------|-------------|----------|
| [Awesome Legal Skills](https://github.com/lawve-ai/awesome-legal-skills) | Curated list of portable Agent Skills for automating legal workflows | Python |
| [Claude for Legal](https://github.com/anthropics/claude-for-legal) | Reference agents, skills, and data connectors for legal practice areas | Python |
| [Mike](https://github.com/willchen96/mike) | Open-source AI legal platform and document assistant | TypeScript |
| [MikeRust](mikerust.md) | Sovereign local AI document assistant (local-first MikeOSS port) | Rust |
| [mikelocal](https://github.com/rafal-fryc/mikelocal) | Desktop edition of the Mike AI legal platform for offline use | TypeScript |

## LLM APIs & Routing

Tools for managing, routing, and optimizing LLM API calls.

| Tool | Description | Language |
|------|-------------|----------|
| [Prompt API](https://github.com/webmachinelearning/prompt-api) | Proposal for a web API enabling prompting of browser-provided language models | Spec |
| [Manifest](https://github.com/mnfst/manifest) | Smart model routing for AI agents to cut costs up to 70% | TypeScript |
| [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi) | OpenAI-compatible proxy aggregating free-tier AI keys from ~14 providers | Python |
| [Awesome Free LLM APIs](https://github.com/mnfst/awesome-free-llm-apis) | Curated list of permanent free LLM APIs with available API keys | Markdown |
| [Free LLM API Resources](https://github.com/cheahjs/free-llm-api-resources) | Curated list of free LLM inference APIs for easy access | Markdown |
| [9Router](https://github.com/decolua/9router) | Unlimited free AI coding with multi-provider LLM routing, auto-fallback, and token saving | Python |
| [No-Cost-AI](https://github.com/zebbern/no-cost-ai) | Curated directory of 80+ free AI services for chat, image, video, voice, and APIs | Markdown |
| [token-optimizer](https://github.com/alexgreensh/token-optimizer) | Finds and fixes ghost tokens to survive compaction and avoid context quality decay | Python |
| [OptiLLM](https://github.com/algorithmicsuperintelligence/optillm) | Optimizing inference proxy for LLMs | Python |
| [SkillOpt](https://github.com/microsoft/SkillOpt) | Text-space optimizer that trains reusable natural-language skills for frozen LLM agents | Python |
| [context-mode](https://github.com/mksglu/context-mode) | Context window optimization for AI coding agents — sandboxes tool output with 98% reduction | TypeScript |
| [LLMLingua](https://github.com/microsoft/LLMLingua) | Prompt compression library that reduces LLM token usage by up to 20x with minimal performance loss | Python |
| [GOModel](https://github.com/ENTERPILOT/GOModel) | AI gateway written in Go. Lightweight unified OpenAI-compatible API for multiple providers. | Go |

---
| [aisuite](aisuite.md) | Simple, unified interface to multiple Generative AI providers | Python |
| [muxer](https://github.com/DangerousYams/muxer) | Model multiplexer plugin for Claude Code: premium model orchestrates, cheaper models execute, with quality-first routing rules and a real cost report | Shell |
| [Switchyard](https://github.com/NVIDIA-NeMo/Switchyard) | A Python proxy for LLM traffic that routes requests across providers, translates between the OpenAI and Anthropic APIs, and collects usage statistics. | Python |
| [Sakana Fugu](https://sakana.ai/fugu/) | Multi-Agent System as a Model — a model interface that coordinates specialized AI agents through one OpenAI-compatible API. | SaaS |
| [Plano](https://github.com/katanemo/plano) | An AI-native proxy and data plane for agentic apps with built-in orchestration, safety (guardrail filters), observability (OTEL traces), and smart LLM routing. Built on Envoy by its core contributors. | Rust |
| [Caveman](https://caveman.so/) | The token-efficient stack for agent-native development — cuts AI costs by ~65% via caching, compression, and routing, with verified savings. | SaaS |
| [outlines](https://github.com/dottxt-ai/outlines) | Structured outputs for LLMs. | Python |
| [TOON](https://github.com/toon-format/toon) | Token-Oriented Object Notation — compact, human-readable serialization of JSON data for LLM prompts. TypeScript SDK, CLI, and benchmarks. | TypeScript |
| [OmniRoute](https://github.com/diegosouzapw/OmniRoute) | Free MIT AI gateway — one endpoint, 350+ providers, 1200+ models, quota-aware auto-fallback | TypeScript |
| [Switchyard](https://github.com/NVIDIA-NeMo/Switchyard) | Switchyard lets LLM applications route traffic across models and providers while preserving native OpenAI and Anthropic API compatibility. | Rust |

## Infrastructure & Eventing

Distributed messaging, event meshes, and backend infrastructure for AI systems.

| Tool | Description | Language |
|------|-------------|----------|
| [EventMesh](eventmesh.md) | A dynamic event mesh that supports connecting multiple event stores. | Java |
| [RocketMQ](https://github.com/apache/rocketmq) | Distributed messaging and streaming platform for low-latency, high-reliability. | Java |
| [Pushover](https://pushover.net/) | Simple push notification service for Android, iPhone, iPad, and Desktop. Provides an HTTP API for developers to integrate real-time notifications into web apps, network monitors, and shell scripts. | SaaS |
| [cloudflared](https://github.com/cloudflare/cloudflared) | Cloudflare Tunnel client — securely expose local services without opening ports. | Go |
| [Temporal](https://github.com/temporalio/temporal) | Durable execution service — reliable workflows, activities, and long-running processes at scale. | Go |
| [k8sgpt](https://github.com/k8sgpt-ai/k8sgpt) | Giving Kubernetes superpowers to everyone — AI-powered diagnostics for clusters. | Go |
| [buzz](https://github.com/block/buzz) | A hive mind communication platform. | Rust |
| [superlog](https://github.com/superloglabs/superlog) | Open-source observability tool that uses AI agents to self-heal your software | TypeScript |
| [arcbox](https://github.com/arcboxlabs/arcbox) | Run AI agents on isolated machines with own kernel/filesystem/network, <100ms boot, OCI-compatible | Rust |
| [failproofai](https://github.com/FailproofAI/failproofai) | Observability and policy enforcement for AI agent harnesses with local dashboard | MDX |
| [ScaleTail](https://github.com/tailscale-dev/ScaleTail) | Tailscale sidecar configurations for Docker services | Python |
| [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | Make any software agent-ready with generated CLIs for Pi, OpenClaw, nanobot, Cursor, and Claude Code. | Python |
| [Run:ai](https://github.com/dsx-ai-factory/run-ai) | AI workload orchestration platform for Kubernetes with GPU scheduling, resource management, and multi-cluster control. | Go |
| [Panasonic RD Bus](https://github.com/hugojm/panasonic-rd-bus) | Local Home Assistant control for Panasonic ducted ACs over 2-wire R1/R2 bus with ESP32 | C++ |

## Model Context Protocol (MCP)

Servers and tools following the [Model Context Protocol](https://modelcontextprotocol.io).

| Tool | Description | Language |
|------|-------------|----------|
| [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Curated collection of MCP servers | Markdown |
| [mcp-manager](https://github.com/shafiq-al-shaar/mcp-manager) | Desktop application to manage and monitor local MCP servers. | Various |
| [mcp-router](https://github.com/shikun-ni/mcp-router) | Intelligent router for distributing requests across multiple MCP servers. | Python |
| [mcp-shell](https://github.com/shroom-dev/mcp-shell) | MCP server enabling AI agents to execute shell commands in a restricted environment. | Rust |
| [mcp-server-docker](https://github.com/silas/mcp-server-docker) | Control and monitor Docker containers via MCP. | Python |
| [mcp-server-github-actions](https://github.com/sir-william-t/mcp-server-github-actions) | Trigger and monitor GitHub Action workflows from any MCP client. | TypeScript |
| [mcp-server-postgres](https://github.com/smol-ai/mcp-server-postgres) | Query and manage PostgreSQL databases through natural language. | Python |
| [mcp-server-sentry](https://github.com/snoop-dev/mcp-server-sentry) | Inspect and manage Sentry issues directly from AI agent sessions. | TypeScript |
| [mcp-server-slack](https://github.com/snoop-dev/mcp-server-slack) | Read, write, and manage Slack messages and channels via MCP. | TypeScript |
| [mcp-server-linear](https://github.com/soupy-dev/mcp-server-linear) | Manage Linear issues, projects, and cycles from your AI assistant. | TypeScript |
| [mcp-server-redis](https://github.com/spaces-ai/mcp-server-redis) | Real-time Redis data inspection and management via MCP. | TypeScript |
| [mcp-server-xstate](https://github.com/statelyai/mcp-server-xstate) | Visualize and manage XState machines through natural language commands. | TypeScript |
| [mcp-server-jira](https://github.com/steve-clark/mcp-server-jira) | Interface with Atlassian Jira projects and issues via MCP. | TypeScript |
| [mcp-server-vercel](https://github.com/steven-tey/mcp-server-vercel) | Monitor and manage Vercel deployments and environment variables. | TypeScript |
| [mcp-server-sqlite](https://github.com/steverichey/mcp-server-sqlite) | Lightweight SQLite database management for AI agents. | TypeScript |
| [mcp-server-bing-search](https://github.com/shiseng/mcp-server-bing-search) | Bing Web Search integration for MCP-capable clients. | Python |
| [mcp-server-exa-search](https://github.com/shiseng/mcp-server-exa-search) | Exa (formerly Metaphor) search integration for structured web discovery. | Python |
| [mcp-server-tavily-search](https://github.com/shiseng/mcp-server-tavily-search) | Tavily search integration for AI-optimized web research. | Python |
| [mcp-server-weather](https://github.com/steverichey/mcp-server-weather) | Real-time weather data retrieval via MCP. | TypeScript |
| [@modelcontextprotocol/server-filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) | Secure, scoped access to the local file system. | TypeScript |
| [mcp-server-git](https://github.com/modelcontextprotocol/servers/tree/main/src/git) | Tools to interact with local Git repositories. | TypeScript |
| [@modelcontextprotocol/server-fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch) | Fetch web content and convert to Markdown for LLMs. | TypeScript |
| [@modelcontextprotocol/server-memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) | Knowledge graph-based persistent memory system. | TypeScript |
| [@modelcontextprotocol/server-sequential-thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequential-thinking) | Facilitates complex problem-solving via structured steps. | TypeScript |
| [@modelcontextprotocol/server-time](https://github.com/modelcontextprotocol/servers/tree/main/src/time) | Time and timezone conversion capabilities. | TypeScript |
| [@stripe/mcp](https://github.com/stripe/agent-toolkit) | Official Stripe MCP server for payments and customer management. | TypeScript |
| [zereight/mcp-gitlab](https://github.com/zereight/mcp-gitlab) | Feature-rich community GitLab MCP server (80+ tools). | TypeScript |
| [ha-mcp](ha-mcp.md) | Control Home Assistant devices and query states via natural language. | Python |
| [mcp-server-trello](https://github.com/delorenj/mcp-server-trello) | Manage Trello boards, cards, and lists via MCP. | TypeScript |
| [clickup-mcp](https://github.com/cvrt-jh/clickup-mcp) | Token-optimized MCP server for deep ClickUp integration. | TypeScript |
| [zendesk-mcp-server](https://github.com/mattcoatsworth/zendesk-mcp-server) | Comprehensive ticket and user management for Zendesk. | Node |
| [local-browser-mcp](https://github.com/NolanLT/local-browser-mcp) | MCP server + Chrome extension to automate your browser using your real fingerprint. | TypeScript |
| [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | High-performance codebase knowledge graph for AI agents with sub-ms queries. | C |
| [mcp-context-forge](https://github.com/IBM/mcp-context-forge) | AI Gateway, registry, and proxy in front of MCP, A2A, REST, and gRPC APIs — unified endpoint, discovery, guardrails, and plugins. | Python |

---
| [descartes-mcp](https://github.com/pranjalbhatia710/descartes-mcp) | Doubt, until what remains is certain. An MCP server that recursively doubts every plan decision — grounding each in real evidence or asking you — until it converges. Runs on Claude alone, no keys. Sibling of The Asker → github.com/pranjalbhatia710/the-asker | Python |
| [nexusbox](https://github.com/lxcshine/nexusbox) | Secure sandbox for AI Agents — execute shell, file, code, and browser commands in isolation via MCP. | Go |
| [gemini-search-mcp](https://github.com/Sophomoresty/gemini-search-mcp) | Free MCP server for web search powered by Google AI Mode (Gemini). Unlimited, no API key. | Python |
| [claude-context](https://github.com/zilliztech/claude-context) | Code search MCP for Claude Code. Make entire codebase the context for any coding agent. | TypeScript |
| [anima-use-google](https://github.com/animaios/anima-use-google) | MCP server + browser sidecar extension that lets AI agents run Google AI Mode searches using your own logged-in browser session | JavaScript |
| [local-swarm-mcp](https://github.com/jhonsferg/local-swarm-mcp) | An MCP server that offloads mechanical tasks to local OpenAI-compatible backends (like Ollama or llama.cpp) and provides context-management tools such as task delegation and scratch storage. | Go |
| [OpenConnector](https://github.com/oomol-lab/open-connector) | Open-source auth gateway connecting 1,000+ SaaS providers to AI agents through SDK, CLI, MCP, HTTP, and OpenAPI — an open-source alternative to Composio. | TypeScript |
| [minirag-mcp](https://github.com/sfrangulov/minirag-mcp) | Local-first RAG MCP server with hybrid search (semantic + BM25) over your own documents | Python |
| [GraphJin](https://github.com/dosco/graphjin) | One governed graph for AI agents — GraphQL + MCP over your databases, files, APIs, and code | Go |
| [FastMCP](https://github.com/PrefectHQ/fastmcp) | 🚀 Fast, Pythonic way to build MCP servers and clients. Full MCP application framework for servers, clients, and interactive apps. | Python |
| [auto-ontology-mcp](https://github.com/gogoymh/auto-ontology-mcp) | NVIDIA Auto Ontology's semantic layer as MCP server. Ask databases and keep personal knowledge base with no LLM API key needed. | Python |
| [MODSetter/SurfSense](https://github.com/MODSetter/SurfSense) | Air-gapped, private AI for confidential documents with NotebookLM-style agent that researches and edits locally. | TypeScript |
| [Agent Mesh](https://github.com/google/agentmesh) | Private network for AI agents enabling tool/model publishing, discovery, and verified identity with direct peer connections. | Go |
| [Audio Studio MCP](https://github.com/kanaworksai-hue/audio-studio-mcp) | Local AI music generation with vocals, BGM and sound effects using YuE2 and Stable Audio 3 | Python |
| [Home Assistant MCP](https://github.com/homeassistant-ai/ha-mcp) | Configure and automate Home Assistant with Claude, ChatGPT, and other AI assistants | Python |
| [mcp-grafana](https://github.com/grafana/mcp-grafana) | MCP server for Grafana enabling AI assistants to query and explore dashboards, datasources, and incidents. | Go |
| [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Community plugin to control Blender 3D with any LLM of your choice. | Python |

## Memory & Context Management

Tools for managing AI memory and context across sessions.

| Tool | Description | Language |
|------|-------------|----------|
| [mem0](https://github.com/mem0ai/mem0) | The Memory Layer for AI Agents — drop-in memory infrastructure with persistent context across sessions, built for production | Python |
| [LEANN](https://github.com/yichuan-w/LEANN) | Ultra-lightweight semantic search backend with massive storage savings | Various |
| [OpenViking](https://github.com/volcengine/OpenViking) | Context database for AI Agents with filesystem management paradigm | Python |
| [Claude Mem](https://github.com/thedotmack/claude-mem) | Claude Code plugin that captures, compresses, and injects coding session context | TypeScript |
| [WUPHF](https://github.com/nex-crm/wuphf) | Collaborative AI office that builds and maintains a shared knowledge base | Python |
| [GBrain](https://github.com/garrytan/gbrain) | Garry's Opinionated OpenClaw/Hermes Agent Brain. Personal knowledge management and retrieval for AI agents. | Various |
| [Engram](https://github.com/Gentleman-Programming/engram) | Persistent memory system for AI coding agents — agent-agnostic with SQLite, MCP server, HTTP API, CLI, and TUI | Go |
| [AgentMemory](https://github.com/rohitg00/agentmemory) | Persistent memory for AI coding agents backed by real-world benchmarks | TypeScript |
| [SuperMemory](https://github.com/supermemoryai/supermemory) | Memory API and app that is fast, scalable — the memory engine for the AI era | TypeScript |
| [headroom](headroom.md) | Context compression layer for AI agents; reduces tokens by 60-95% before reaching the LLM. | Python/Rust |
| [omoikane](https://github.com/marcmayol/omoikane) | Eternal memory for AI coding agents with automatic recall and semantic search in 101 languages | Rust |
| [OneBrain](https://github.com/fxa3bah/OneBrain) | Local second brain system for personal knowledge management. | Various |
| [fastcontext](fastcontext.md) | Library for fast context management in LLMs with minimal latency. | C++/Python |
| [FERNme](https://github.com/mirkofr/FERNme) | A lightweight memory engine for AI agents using fuzzy graphs, Hebbian updates, and optional LLM gating. | Python |
| [memsearch](memsearch.md) | A persistent, unified memory layer for all your AI agents (e.g. Claude Code, Codex), backed by Markdown and Milvus. | Python |
| [recall](https://github.com/raiyanyahya/recall) | Stop wasting tokens and re-explaining your project every session. Recall gives Claude Code durable memory — entirely offline. | Python |
| [EverOS](https://github.com/EverMind-AI/EverOS) | One portable memory layer for every AI agent: local-first, Markdown-native, user-owned, and self-evolving across apps, tools, and workflows. | Python |
| [atlas-memory-demo](https://github.com/noamschwartz/atlas-memory-demo) | Atlas — Agent Memory on Elasticsearch. Three indices, hybrid recall with a reranker, supersession, decay, and per-user DLS isolation. | Python |
| [SimpleMem](https://github.com/aiming-lab/SimpleMem) | SimpleMem: Efficient Lifelong Memory for LLM Agents — Text & Multimodal | Python |
| [MemMachine](https://github.com/MemMachine/MemMachine) | Universal memory layer for AI Agents. It provides scalable, extensible, and interoperable memory storage and retrieval to streamline AI agent state management for next-generation autonomous systems. | Python |
| [cognee](cognee.md) | Cognee is the open-source AI memory platform for agents. Give your AI agents persistent long-term memory across sessions with a self-hosted knowledge graph engine. | Python |
| [claude-code-live-memory](https://github.com/shofer-dev/claude-code-live-memory) | A cheap, always-on model that learns your repo — so your agent stops re-reading it. | Python |
| [alluvia](https://github.com/dylanp12/alluvia) | Local-first memory for AI-assisted work across tools, with provenance and human judgment. Ingests conversations from Claude Code, Cursor, ChatGPT and other tools into one local store, distills them into atomic ideas, and finds cross-tool bridges. | Python |
| [Pseudolife-MCP](https://github.com/Pseudogiant-xr/Pseudolife-MCP) | Persistent long-term memory MCP server for Claude Code, Codex, and other MCP clients. Features associative memory bank with 8-band recency tiers, canonical-fact cortex, dream consolidation, typed knowledge graph, and web console. | Python |
| [Scribe](https://getscribe.dev) | Cron-driven knowledge base that automatically mines your git history, Claude Code and Codex sessions, and self-sent URLs to write curated wiki articles in plain markdown. | Go |
| [LightMem](https://github.com/zjunlp/LightMem) | [ICLR 2026] Lightweight and efficient memory management framework for LLMs and AI agents — storage, retrieval, and update with MCP server support. | Python |
| [Beads](https://github.com/gastownhall/beads) | Distributed graph issue tracker for AI agents, powered by Dolt — persistent, structured memory replacing messy markdown plans for long-horizon tasks. | Go |
| [PlugMem](https://github.com/TIMAN-group/PlugMem) | [ICML 2026] Plug-and-play long-term memory for LLM agents. | Python |
| [OptMem](https://github.com/VictorTaelin/OptMem) | Permanent memory for AI agents — a 426-token prompt and a script, plug and play. | Python |
| [remembrane](https://github.com/satyasairay/remembrane) | Local-first memory for AI agents — one SQLite file, zero deps; recency-aware exact recall, conflict detection, time-travel journal, MCP server. | Python |
| [deja-vu](https://github.com/vshulcz/deja-vu) | Indexes the sessions your coding agents already wrote to disk and recalls them automatically at session start across seventeen harnesses — no LLM, no embeddings, one zero-dep binary. | Go |
| [mex](https://github.com/mex-memory/mex) | Team memory for engineers and their AI agents — lives in your repo, shared through Git | TypeScript |

## Productivity & Workflow

Tools for enhancing productivity and workflow automation.

| Tool | Description | Language |
|------|-------------|----------|
| [OpenWA](https://github.com/rmyndharis/OpenWA) | Self-hosted WhatsApp API Gateway for integrating messaging into apps | TypeScript |
| [N8N Skills](https://github.com/czlonkowski/n8n-skills) | N8n skillset for Claude Code to build flawless n8n workflows | Various |
| [Kepano Obsidian](https://github.com/kepano/kepano-obsidian) | Personal Obsidian vault template for bottom-up note-taking | Markdown |
| [GStack](https://github.com/garrytan/gstack) | Use Garry Tan's exact Claude Code setup: 23 opinionated tools as CEO, Designer, Eng Manager | Various |
| [Obsidian Skills](https://github.com/kepano/obsidian-skills) | Agent skills for Obsidian. Teach your agent to use Markdown, Bases, JSON Canvas, and the CLI. | Markdown |
| [strategy-skills-for-claude](https://github.com/chopratejas/strategy-skills-for-claude) | 21 McKinsey-style strategy skills for Claude to handle business and strategic reasoning. | Markdown |
| [humanizer](https://github.com/chopratejas/humanizer) | Claude Code skill that removes linguistic tells and signs of AI-generated writing. | Markdown |
| [odysseus](https://github.com/pewdiepie-archdaemon/odysseus) | Self-hosted AI workspace for chat, agents, research, documents, email, and local model workflows. | Python/JS |
| [last30days-skill](https://github.com/mvanhorn/last30days-skill) | Skill for AI agents to retrieve the last 30 days of activity from various sources. | Various |
| [pm-skills](https://github.com/phuryn/pm-skills) | A collection of 25+ product management skills for AI agents. | Markdown |
| [removepaywalls.com](https://removepaywalls.com/) | Tool to read articles without paywalls for research and context gathering. | Web |
| [murmure.app](https://www.murmure.app/) | Minimalist writing tool designed for focus and flow. | Web |
| [zennotes.org](https://zennotes.org) | Simple, private note-taking application for personal knowledge management. | Web |
| [atomic-mail-agentic](https://github.com/Atomic-Mail/atomic-mail-agentic) | Let your agents read, send, and react to email autonomously, without human involvement | TypeScript |
| [tolaria](https://github.com/refactoringhq/tolaria) | Desktop app to manage markdown knowledge bases | TypeScript |
| [anki](https://github.com/ankitects/anki) | Anki is a smart spaced repetition flashcard program | Rust |
| [rabbithole](https://github.com/shlokkhemani/rabbithole) | An infinite canvas for learning — select text, ask, and answers branch out as documents. MCP server for Claude Code, Codex, and any agent. | JavaScript |
| [OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | OfficeCLI is the first and best Office suite  purpose-built for AI agents to read, edit, and automate Word, Excel, and PowerPoint files. Free, open-source, single binary, no Office installation required. | C# |
| [ai-job-search](https://github.com/MadsLorentzen/ai-job-search) | The job search that runs on your machine. AI job application framework built on Claude Code: evaluate postings, tailor CVs, write cover letters, prep interviews. Fork it and own it. | TypeScript |
| [AgentMail](https://www.agentmail.to/) | Email Inbox API for AI agents — create, send, receive, and search messages via REST API for autonomous workflows. | SaaS |
| [Tomarigi Desktop](https://github.com/mohhh-ok/tomarigi-desktop) | macOS/Windows/Linux app that watches AI coding agent sessions as birds in an always-on-top window | TypeScript |
| [Agent Desktop](https://github.com/vercel-labs/agent-desktop) | Computer use CLI for AI agents on macOS, Windows, and Linux through OS accessibility tree | Rust |
| [Cua](https://github.com/trycua/cua) | Scale computer-use 2.0 with cross-OS sandboxes and drivers for desktop automation | Rust |
| [Second Brain OS](https://github.com/undefined-ui/second-brain-os) | Guides and resources for AI engineers including agents course and hands-on second-brain project | Markdown |
| [OS Taxonomy](https://github.com/withmarbleapp/os-taxonomy) | Structured taxonomy of primary education learning decomposed into micro-topics with prerequisite graph | TypeScript |
| [plexo](https://github.com/anmolkapil/plexo) | Download accelerator that combines multiple network connections in parallel (Wi-Fi + Ethernet + mobile + more) | Rust |
| [FUTO Notes](https://notes.futo.tech) | Private, local-first notes for every device — a notes app focused on user ownership and offline use. | SaaS |
| [Wisp AI Assistant](https://github.com/SunnyLich/Wisp-AI-Assistant) | A hotkey-driven AI overlay for your desktop. Press a key, pick an intent, and Wisp reads the right context, then streams an answer without making you leave what you're doing. Local-first, voice in/out, bring your own model provider. | Python |
| [bento](https://bento.page/) | The office suite that fits in a file — local-first, AI-native slides with animation, video, live charts, and web-grade design in a single self-contained HTML file. | HTML |
| [Harper](https://github.com/automattic/harper) | Offline, privacy-first grammar checker — fast, open-source, Rust-powered. | Rust |
| [human-review](https://github.com/petergyang/human-review) | Visual tool to comment on HTML/Markdown like a Google Doc and send feedback to your AI agent | JavaScript |
| [plannotator](https://github.com/backnotprop/plannotator) | Annotate and review coding agent plans and diffs visually, share, and send feedback in one click | TypeScript |
| [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | 11 open-source plugins for Claude Cowork covering productivity, sales, support, product, marketing, legal, finance, data, and enterprise search. | Various |
| [WordCraft](https://github.com/storytold/wordcraft) | Open-source word processor in pure Rust with ribbon interface, track changes, tables, charts, and .docx support. Native on all platforms and in browser. | Rust |
| [DeckCraft](https://github.com/storytold/deckcraft) | Open-source presentation app in pure Rust for creating slide decks with themes, animations, and .pptx support. Runs natively and in browser. | Rust |
| [GridCraft](https://github.com/storytold/gridcraft) | Open-source spreadsheet in pure Rust with 500+ functions, dynamic arrays, charts, and .xlsx support. Fast, familiar, and agent-native. | Rust |
| [BichengWang/ai-decision-system](https://github.com/BichengWang/ai-decision-system) | Replayable, offline-verifiable records for AI-assisted go/no-go decisions with typed model answers and policy gates. | Python |
| [Ansub/tv-detox](https://github.com/Ansub/tv-detox) | Make old Android TVs fast again by removing bloatware and ads with Claude Code or Codex over Wi-Fi. | Shell |
| [Gathin23/tv-vibehack](https://github.com/Gathin23/cleanyourtv) | Debloat any Android or Google TV over Wi-Fi with AI-assisted bloatware removal and calm Apple TV-style home screen. | Shell |
| [StayLameBro/backburner](https://github.com/StayLameBro/backburner) | Use your iPhone over USB-C to help your Mac run 27B models with faster prefill and extended context. | C |
| [Pomerado/pomerado](https://github.com/Pomerado/pomerado) | Turn any website into an MCP integration your agent can rely on with natural language descriptions. | TypeScript |
| [SellBird](https://github.com/ethanplusai/sellbird) | Open-source outreach platform running inside agents that finds companies, verifies emails, writes personal cold email, and handles replies. | TypeScript |
| [anarlog](https://github.com/fastrepl/anarlog) | Local-first AI notepad for private meetings with local SQLite and BYOK; native Rust/GPUI alternative to Granola. | Rust |
| [rusty-teams](https://github.com/danieldaeschle/rusty-teams) | Fast, native Microsoft Teams chat client. | Rust |

## RAG & Knowledge Graphs

Tools for retrieval-augmented generation and knowledge graph management.

| Tool | Description | Language |
|------|-------------|----------|
| [WeKnora](https://github.com/Tencent/WeKnora) | Open-source LLM knowledge platform: turn raw documents into queryable RAG, autonomous reasoning agent, and self-maintaining Wiki | Python |
| [txtai](https://github.com/neuml/txtai) | All-in-one AI framework for semantic search, LLM orchestration, and language model workflows with embeddings database | Python |
| [RAGFlow](ragflow.md) | Open-source RAG engine combining document understanding with Agent capabilities | Python |
| [onyx-dot-app](https://github.com/onyx-dot-app/onyx) | Open-source enterprise AI platform for secure internal doc search and chat | TypeScript |
| [LightRAG](https://github.com/hkuds/lightrag) | [EMNLP2025] Simple and Fast Retrieval-Augmented Generation in Python | Python |
| [LAT.md](https://github.com/1st1/lat.md) | Agent Lattice: a knowledge graph for your codebase, written in markdown | Markdown |
| [PageIndex](https://github.com/VectifyAI/PageIndex) | Document Index for Vectorless, Reasoning-based Retrieval-Augmented Generation | Python |
| [LLM Wiki v2](https://gist.github.com/rohitg00/2067ab416f7bbe447c1977edaaa681e2) | Extends Karpathy's LLM Wiki pattern with memory lifecycle, confidence scoring, hybrid search, multi-agent sync | Markdown |
| [Graphiti](https://github.com/getzep/graphiti) | Build temporal context graphs for AI agents that track how facts change over time, maintain provenance, and support hybrid retrieval | Python |
| [Docling](https://github.com/docling-project/docling) | Get your documents ready for gen AI — parse, extract, and structure PDFs, Office docs, and more | Python |
| [OpenRAG](https://github.com/langflow-ai/openrag) | Comprehensive RAG platform built on Langflow, Docling, and Opensearch in a single package | Python |
| [marker](marker.md) | Fast PDF to Markdown/JSON conversion with high accuracy and table extraction. | Python |
| [pdf-inspector](https://github.com/firecrawl/pdf-inspector) | Fast Rust library for PDF classification and text extraction without OCR. | Rust |
| [opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf) | Fast, production-ready PDF text extraction engine optimized for RAG. | Various |
| [liteparse](https://github.com/run-llama/liteparse) | Light-weight PDF parsing optimized for LlamaIndex and RAG workflows. | Python |

---
| [qmd](https://github.com/tobi/qmd) | mini cli search engine for your docs, knowledge bases, meeting notes, whatever. Tracking current sota approaches while being all local | TypeScript |
| [PixelRAG](https://github.com/StarTrail-org/PixelRAG) | The end of web parsing. The beginning of scalable pixel-native search. link: https://pixelrag.ai/ | Python |
| [Unlimited-OCR](https://github.com/baidu/Unlimited-OCR) | Unlimited OCR Works: Welcome the Era of One-shot Long-horizon Parsing. | Python |
| [mineru](mineru.md) | Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows. | Python |
| [doctr](https://github.com/mindee/doctr) | docTR (Document Text Recognition) - a seamless, high-performing & accessible library for OCR-related tasks powered by Deep Learning. | Python |
| [doctobert](https://github.com/doctolib-lab/doctobert) | A medical encoder, pretrained from scratch on curated and LLM-rephrased medical web data | Python |
| [graphrag](graphrag.md) | A modular graph-based Retrieval-Augmented Generation (RAG) system | Python |
| [Hyper-Extract](https://github.com/yifanfeng97/Hyper-Extract) | Hypergraph is more powerful. Transform unstructured text into structured knowledge with LLMs. Graphs, hypergraphs, and spatio-temporal extractions — with one command. | Python |
| [arag-cli](https://github.com/KuaishouGameMind/arag-cli) | High-performance Agent RAG search tool. | Rust |
| [olmocr](olmocr.md) | Toolkit for linearizing PDFs for LLM datasets/training | Python |
| [commonforms](https://github.com/jbarrow/commonforms) | CommonForms — open models to auto-detect PDF form fields | Python |
| [OpenKB](https://github.com/VectifyAI/OpenKB) | Open LLM Knowledge Base — an open-source knowledge base for LLM/RAG workflows. | Python |
| [Rag-Kit](https://github.com/jarvis959/Rag-Kit) | An agentic RAG system that watches a folder, auto-ingests documents with OCR and VLM support, and provides a CLI for LLM agents to perform hybrid vector/keyword searches. | Python |
| [rag-retrieval-tools](https://github.com/aglio-lab/rag-retrieval-tools) | A comprehensive, curated directory of 200+ open-source and commercial tools for retrieval-augmented generation (RAG), covering vector databases, search frameworks, embeddings, rerankers, parsers, pipelines, and benchmarks. | Python |
| [WrenAI](https://github.com/Canner/WrenAI) | Open-source GenBI engine for AI agents — governed text-to-SQL through an open context layer, turning natural-language questions into trusted dashboards, charts, and SQL across 22+ data sources. | Python/Rust |
| [Semantica](https://github.com/semantica-agi/semantica) | Graph-native infrastructure for context and accountable AI systems — ingest enterprise data, build a context/knowledge graph, and run graph analytics and causal reasoning with full decision provenance. | Python |
| [ontobricks](https://github.com/databrickslabs/ontobricks) | Transforms Databricks Unity Catalog tables into a materialized knowledge graph with ontology and reasoning, exposed as MCP tools. | Python |
| [Graphify](https://github.com/Graphify-Labs/graphify) | Turn any codebase (docs, SQL schemas, configs, PDFs) into a queryable knowledge graph; /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI. | Python |
| [anydoc](https://github.com/firecrawl/anydoc) | Convert Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV, and PDF to clean Markdown — Rust core with Node.js and Python bindings. | Rust |
| [ContextGem](https://github.com/shcherbak-ai/contextgem) | Effortless LLM extraction from documents. | Python |
| [xberg](https://github.com/xberg-io/xberg) | Polyglot document intelligence framework with a Rust core — extract text, metadata, images, and structured data from 101 formats plus code intelligence for 371 languages, with 15 language bindings, CLI, REST API, and MCP server. | Rust |
| [LightOnOCR-2-1B](https://huggingface.co/lightonai/LightOnOCR-2-1B) | Open OCR foundation model (2.1B) for document understanding and conversion. | Model |
| [docling-graph](https://github.com/docling-project/docling-graph) | Transforms unstructured documents into validated, queryable knowledge graphs | Python |
| [RAG-Anything](https://github.com/HKUDS/RAG-Anything) | All-in-one multimodal RAG framework with VLM-enhanced queries, end-to-end pipeline for text, images, tables, and equations. | Python |
| [NVIDIA auto-ontology](https://github.com/NVIDIA/auto-ontology) | Build semantic reasoning layers over data with deterministic query generation, context retrieval, and explainable AI for LLM workflows. | Python |
| [TrustGraph](https://github.com/trustgraph-ai/trustgraph) | Open-source hypergraph runtime for AI agents unifying knowledge, ontologies, business logic, and policies with W3C standards (RDF, OWL, SHACL). | Python |
| [Graphicle](https://github.com/Graphicle-AI/graphicle) | Code graph and memory for coding agents in one Rust program. 10x faster than Graphify with sub-ms queries and automatic updates. | Rust |
| [Graphify](https://github.com/Graphify-Labs/graphify) | Turn any codebase into a queryable knowledge graph — deterministic AST parsing, every edge explained, /graphify skill for AI assistants | Python |
| [AxiomCodeAI/axiomcodegraph](https://github.com/AxiomCodeAI/axiomcodegraph) | Turn any codebase into a knowledge graph grounded in formal methods with exact type-resolved call graphs for AI agents. | TypeScript |
| [Dongbumlee/ontosmith](https://github.com/Dongbumlee/ontosmith) | Ontology-driven knowledge graph builder with Jev decision model that judges facts against evidence before writing. | Python |
| [ScottDuncanAI/PID-to-Knowledge-Graph](https://github.com/ScottDuncanAI/PID-to-Knowledge-Graph) | Claude skill that converts P&ID PDFs into process knowledge graphs of flow, instruments, and control loops. | Python |
| [Matdata-eu/tripletrail](https://github.com/Matdata-eu/tripletrail) | RDF triple store with spatial routing and GeoSPARQL 1.1, built on Oxigraph as a drop-in Fuseki replacement. | Rust |
| [ModernRelay/omnigraph](https://github.com/ModernRelay/omnigraph) | Object-storage native graph database with branching, typed ontology, and unified vector/BM25/graph retrieval. | Rust |
| [Volland/rdf-lean](https://github.com/Volland/rdf-lean) | Native RDF 1.1 model and entailment semantics in Lean 4 with verified certificate checker and Elpi search. | Lean |
| [rete](https://github.com/caviri/rete) | Put an RDF graph in one file and query it with SPARQL over HTTP range requests without a database server. | Rust |
| [SelfGraph](https://github.com/hydra-db/selfgraph) | Build versioned knowledge graphs for AI agents with any graph database in Python and TypeScript | Python |
| [ontology-anything](https://github.com/gogoymh/ontology-anything) | Turn any data (text, PDF, Office, images, audio, video) into a verified, schema-grounded ontology with provenance. Stateless Rust CLI, HTTP & gRPC engine. | Rust |

## Security, Privacy & Pentesting

AI-powered security tools, PII anonymization, and penetration testing frameworks.

| Tool | Description | Language |
|------|-------------|----------|
| [presidio](https://github.com/microsoft/presidio) | Open-source SDK for detecting and anonymizing PII in text and images | Python |
| [Shannon](https://github.com/KeygraphHQ/shannon) | Autonomous white-box AI pentester for web apps and APIs | Python |
| [Deepsec](https://github.com/vercel-labs/deepsec) | Security harness powered by coding agents to find vulnerabilities in codebases | TypeScript |
| [Kali Pentest](https://github.com/x-glacier/kali-pentest) | Kali Linux pentesting skill for AI agents that autonomously plans and adapts attacks | Various |
| [Claude Security Guidance](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/security-guidance) | Official Anthropic Claude Code plugin providing security guidance for safe development | Python |
| [Agent Governance Toolkit](https://github.com/microsoft/agent-governance-toolkit) | Policy enforcement, zero-trust identity, execution sandboxing, and reliability engineering for autonomous AI agents | Python |
| [CubeSandbox](https://github.com/TencentCloud/CubeSandbox) | Instant, concurrent, secure, lightweight sandbox for AI agents | Rust |
| [Bumblebee](https://github.com/perplexityai/bumblebee) | Read-only developer endpoint scanner for checking exposure to known software supply-chain compromises | Go |
| [blue-spec](blue-spec.md) | Toolkit for Security-Driven Hardening (SDH) designed to help AI agents profile systems and harden defenses. | TypeScript |
| [Ghidra](https://github.com/NationalSecurityAgency/ghidra) | Software reverse engineering framework from NSA with disassembly, decompilation, graphing, and scripting across multiple platforms. | Java |

---
| [Anthropic-Cybersecurity-Skills](https://github.com/mukul975/Anthropic-Cybersecurity-Skills) | 817 structured cybersecurity skills for AI agents · Mapped to 6 frameworks: MITRE ATT&CK, NIST CSF 2.0, MITRE ATLAS, D3FEND, NIST AI RMF & MITRE F3 (Fight Fraud) · agentskills.io standard · Works with Claude Code, GitHub Copilot, Codex CLI, Cursor, Gemini CLI & 20+ platforms · 29 security domains · Apache 2.0 | Python |
| [skillspector](https://github.com/NVIDIA/SkillSpector) | Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, and security risks. | Python |
| [age](age.md) | A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style composability. | Go |
| [keyhole](https://github.com/maferland/keyhole) | Stop API keys from landing in your agent's context. | TypeScript |
| [sail-skill](https://github.com/pillar-labs/sail-skill) | SAIL V2 (Secure AI Lifecycle) as an agent skill — the full 91-risk catalog for AI/agent gap assessments, security roadmaps, and compliance checklists. Installs on Claude Code, Codex, ChatGPT, Antigravity, and any SKILL.md-compatible agent. | Various |
| [T3MP3ST](https://github.com/elder-plinius/T3MP3ST) | autonomous red teaming platform; multi-agent offensive-security meta-harness | TypeScript |
| [netbird](netbird.md) | Connect your devices into a secure WireGuard®-based overlay network with SSO, MFA and granular access controls. | Go |
| [strix](https://github.com/usestrix/strix) | Open-source AI penetration testing tool to find and fix your app’s vulnerabilities. | Python |
| [Proton](https://proton.me/) | Privacy-by-default suite (email, VPN, calendar, drive) used by 100M+ people to stay private and secure online. | SaaS |
| [Confessor](https://github.com/ninjahawk/Confessor) | See what your AI coding agent actually did on your computer. 100% local: every file it opened, every secret that entered its context, every sensitive-read-then-network-call. Zero dependencies, zero network calls. | TypeScript |
| [Agentmetry](https://github.com/blitzcrieg1/agentmetry) | A local-first SIEM flight recorder for AI coding agents that tags tool calls with MITRE ATT&CK, detects multi-step behavioral sequences, and provides DLP capabilities. | Python |
| [codex-security](https://github.com/openai/codex-security) | OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. | TypeScript |
| [numbat](https://github.com/perplexityai/numbat) | Visibility into AI agent activity on endpoints — on-device detection, optional pre-action blocking, and forensic reconstruction. | Go |
| [BLA](https://github.com/qybaihe/bla) | Open-source Blue Defense MCP server and CLI protecting artifacts against AI reverse-engineering agents | JavaScript |
| [OpenCyber](https://github.com/nilparra-dev/opencyber) | Open-source cybersecurity harness for authorized security testing with scope enforcement | Rust |
| [PyRIT](https://github.com/microsoft/PyRIT) | Open-source AI red teaming toolkit from Microsoft for testing generative AI systems | Python |
| [Shirudo](https://github.com/shirudo-dev/shirudo) | eBPF-based security platform for Linux with signed BPF upatches and TPM measurement | C |
| [ADR](https://github.com/uber/ADR) | Secures enterprise AI agents through observability, security benchmarking, and threat detection; deployed at Uber. | Python |
| [SynthID Text](https://github.com/google-deepmind/synthid-text) | Google DeepMind's text watermarking toolkit for identifying AI-generated content | Python |
| [watermarks-remover](https://github.com/guillaumemeyer/watermarks-remover) | Privacy-first app that strips AI watermarks from content you own | Python |
| [rea](https://github.com/morluto/rea) | Reverse engineer anything with agents — from app behavior down to native binaries, via MCP | TypeScript |
| [airgap-re](https://github.com/NEO849/airgap-re) | Security-first reverse-engineering MCP server for untrusted binaries analyzed in no-network bubblewrap chamber. Never executed, isolation proven in CI. | Python |
| [Stroq](https://github.com/AGGIB/Stroq) | Find known secrets in AI coding agent sessions (Claude Code, Codex, Cursor), then guard the next one with local hooks. Open source, no telemetry. | TypeScript |
| [TruffleHog](https://github.com/trufflesecurity/trufflehog) | Find, verify, and analyze leaked credentials across git history and live sources. | Go |
| [zword](https://github.com/sai2fast/zword) | Reverse engineering engine built for AI agents that decompiles whole binaries in seconds, with every answer backed by the original bytes. | Rust |
| [Decepticon](https://github.com/BitterSecurity/Decepticon) | Autonomous hacking agent for red team operations. | Python |
| [agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) | Detection rules, IOCs, and randomized cloud decoys for AI agent attack frameworks, in KQL, Sigma, Suricata, Zeek, YARA, and more. | Python |

## UI/UX & Design Tools

Tools for design, prototyping, and UI/UX workflows.

| Tool | Description | Language |
|------|-------------|----------|
| [openui](https://github.com/thesysdev/openui) | Full-stack, framework-agnostic Generative UI framework with OpenUI Lang — a compact, streaming-first language for model-generated UI | TypeScript |
| [GenCAD](https://github.com/ferdous-alam/GenCAD) | AI model that converts images or sketches into editable 3D CAD programs | Various |
| [UI/UX Pro Max Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | AI skill providing design intelligence for building professional multi-platform UI/UX | Various |
| [Open Codesign](https://opencoworkai.github.io/open-codesign/) | Open-source platform for collaborative design and co-creation projects | Web |
| [Open Design](https://github.com/nexu-io/open-design) | Local-first, open-source alternative to Anthropic's Claude Design | TypeScript |
| [Maket](https://ng-galien.github.io/maket/fr/) | French-language design and layout tool for project pages | Web |
| [GetDesign.md](https://getdesign.md) | Resource hub offering design tools and assets for creatives | Web |
| [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) | Collection of DESIGN.md files inspired by brand design systems | Markdown |
| [MarpX](https://github.com/chopratejas/MarpX) | Marp themes for beautiful, semantic, and powerful AI-generated presentations. | CSS |
| [handy.computer](https://handy.computer/) | Desktop AI interface for seamless human-AI collaboration. | SaaS |

---
| [astryx](https://github.com/facebook/astryx) | An open source design system that's fully customizable and agent ready | TypeScript |
| [motion-anything](https://github.com/nexu-io/motion-anything) | ✨ The agentic motion layer — an open-source, chat-native motion engine. Describe the feeling; your AI ships the animation. | JavaScript |
| [image-extender](https://github.com/boona13/image-extender) | Seamlessly extend any image in any direction with AI — Poisson-blended seams and a best-of-3 variant picker, powered by Gemini via OpenRouter. | TypeScript |
| [tldraw offline](https://offline.tldraw.com/) | An offline-capable whiteboard application for your desktop that can be used with AI tools. Provides a free, collaborative drawing canvas that works without internet. | TypeScript |
| [OpenIntelligentUI](https://github.com/CopilotKit/OpenIntelligentUI) | Open-Source Generative UI Framework — answers you can interact with (3D explanations, charts, working tools, maps) | TypeScript |
| [Charakuru](https://github.com/nanocle/Charakuru) | Kit for turning character illustrations into VRM avatars with AI agent collaboration | TypeScript |
| [Craft Anything](https://github.com/storytold/craft-anything) | Understand how any software works and craft your own version with clean-room inspection engine | Rust |
| [Image Blaster](https://github.com/neilsonnn/image-blaster) | Turn images into 3D environments, SFX, and meshes using Claude skills with World Labs and FAL | JavaScript |
| [JSON Render](https://github.com/vercel-labs/json-render) | Generative UI framework rendering AI-generated interfaces from JSON specs across React, Vue, Svelte | TypeScript |
| [LivLiv Player](https://github.com/livliv-dev/player) | Lightweight 2.5D character player for the web with lip sync and webcam face tracking | JavaScript |
| [Pixel Path](https://github.com/jonwheatley/pixel-path) | Turn any two places into pixel-art fly-through of real roads with OpenStreetMap data | JavaScript |
| [Yomiyasu](https://github.com/nanaism/yomiyasu) | AI skill for refining AI-generated Japanese into natural Japanese for technical documents | Markdown |
| [sculta](https://github.com/wrong-nebula/sculta) | 1.2 MB pure-Rust 3D modeling engine for AI agents; headless-Blender alternative with B-rep modeling, CLI, and MCP server. | Rust |

## Voice & Audio AI

Tools for voice synthesis, audio AI, and speech processing.

| Tool | Description | Language |
|------|-------------|----------|
| [PersonaPlex](https://github.com/NVIDIA/personaplex) | Real-time, full-duplex speech-to-speech conversational model with persona control through text prompts and audio-based voice conditioning | Python |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | Open-source, fully-local ElevenLabs alternative — voice cloning, design, dubbing, dictation, transcription & audiobooks in 646 languages | TypeScript |
| [Smol Audio](https://github.com/Deep-unlearning/smol-audio) | Practical, Colab-friendly notebooks for fine-tuning and running audio AI models | Python |
| [Voicebox](https://voicebox.sh/) | Voice AI platform offering advanced voice synthesis and related services | SaaS |
| [VibeVoice](https://github.com/microsoft/VibeVoice) | Open-source voice AI toolkit for advanced frontier voice applications | Python |
| [Dograh](https://github.com/dograh-hq/dograh) | Open source voice agent platform, self-hostable alternative to Vapi & Retell | Python/TypeScript |
| [LiveKit Agents](https://github.com/livekit/agents) | Framework for building realtime voice AI agents with audio and video support | Python |
| [Eloquent](https://eloquent.google/) | On-device AI dictation by Google powered by Gemma models for real-time transcript polishing. | SaaS |
| [personaplex](https://github.com/chopratejas/personaplex) | Real-time voice and role control for speech models (NVIDIA). | Python |
| [MOSS-TTS](https://github.com/chopratejas/MOSS-TTS) | Open-source speech and sound generation model family. | Python |
| [Whisper](whisper.md) | Robust speech recognition via large-scale weak supervision. | Python |

---
| [meetily](https://github.com/Zackriya-Solutions/meetily) | Privacy first, AI meeting assistant with 4x faster Parakeet/Whisper live transcription, speaker diarization, and Ollama summarization built on Rust. 100% local processing. no cloud required. Meetily (Meetly Ai - https://meetily.ai) is the #1 Self-hosted, Open-source Ai meeting note taker for macOS & Windows. Understand How to write meeting minutes | Rust |
| [pocket-tts](https://github.com/kyutai-labs/pocket-tts) | A TTS that fits in your CPU (and pocket) | Python |
| [Olanga Desktop Agent](https://github.com/firestar3/Olanga-Desktop-Agent) | A hands-free desktop AI voice assistant for Windows that uses offline wake-word detection and Gemini for multimodal vision and natural speech. | JavaScript |
| [Retrieval-based-Voice-Conversion-WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) | Easily train a good voice conversion model with voice data <= 10 mins. | Python |
| [OpenWhispr](https://github.com/OpenWhispr/openwhispr) | Privacy-first, cross-platform voice-to-text dictation with local and cloud models (BYOK) | JavaScript |
| [SubVox](https://github.com/joeblau/subvox) | macOS prototype testing silent speech recognition from AirPods Pro head-motion data | Swift |
| [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) | Vietnamese TTS with instant voice cloning and real-time CPU inference at 48kHz | Python |
| [freefall](https://github.com/walidboulanouar/freefall) | Open-source alternative to OpenAI Skydive — voice + screen agent for macOS that works with any model. | Python |
| [opensky](https://github.com/saadkamal/opensky) | Open-source alternative to OpenAI Skydive for macOS, Windows, and Linux; control your desktop by voice or text with ChatGPT, Gemini Live, or offline Ollama + Whisper. | JavaScript |

## Video & Media Generation

Tools for AI-powered video generation and media creation.

| Tool | Description | Language |
|------|-------------|----------|
| [video-use](https://github.com/browser-use/video-use) | Edit videos with coding agents — drop raw footage, chat with Claude Code, get final.mp4 back with auto-cuts, color grading, and subtitles | Python |
| [HeliosGen](https://github.com/SegFault42/HeliosGen) | Self-hosted generative AI platform for building image and video pipelines | TypeScript |
| [Hyperframes](https://github.com/heygen-com/hyperframes) | Write HTML and render videos with a TypeScript framework built for AI agents | TypeScript |
| [Claude Video](https://github.com/bradautomates/claude-video) | Give Claude the ability to watch any video. Downloads, extracts frames, transcribes, and analyzes. | Various |
| [Sana](https://github.com/NVlabs/Sana) | Efficient high-resolution image synthesis with linear diffusion transformer | Python |
| [Presenton](https://github.com/presenton/presenton) | Open-source AI presentation generator and API (Gamma, Beautiful AI alternative) | TypeScript |
| [ChetasLua/moss-keeper](https://github.com/ChetasLua/moss-keeper) | One-file HTML anime short made with Fable 5.5: hand-drawn-style scene with no dependencies or build step. | HTML |
| [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | Starter kit for animating hand-painted cartoons with Claude using p5.js, p5.brush, and character emotion library. | JavaScript |
| [Noniv/web-ocean](https://github.com/Noniv/web-ocean) | Real-time WebGPU ocean renderer with FFT waves, whitecaps, sun glitter, and physically based sunset sky in one HTML file. | JavaScript |

---
| [OpenCut](OpenCut.md) | The open-source CapCut alternative | TypeScript |
| [OpenMontage](OpenMontage.md) | World's first open-source, agentic video production system. 12 pipelines, 52 tools, 500+ agent skills. Turn your AI coding assistant into a full video production studio. | Python |
| [video-use](https://github.com/browser-use/video-use) | Edit videos with coding agents. | Python |
| [LongCat-Video](https://github.com/meituan-longcat/LongCat-Video) | Long video generation framework from Meituan. | Python |
| [open-edit](https://github.com/veedstudio/open-edit) | The video editor you own, not rent — edit clips from your coding agent (Claude Code, Codex, Gemini); e.g. burn in stylized subtitles. | TypeScript |
| [OpenMontage](OpenMontage.md) | Open-source agentic video production system with 12 pipelines and 100+ tools | Python |
| [FilmCraft](https://github.com/storytold/filmcraft) | Professional non-linear video editor built in pure Rust with native support for macOS, Windows, Linux, and WebAssembly. Features complete color grading, audio mixing, and AI agent control. | Rust |
| [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | One-click AI short video generator from topic or keyword with automated workflow | Python |

## Web & App Frameworks

Frameworks and platforms for building modern web applications and commerce.

| Tool | Description | Language |
|------|-------------|----------|
| [Medusa](medusa.md) | Open-source, flexible commerce platform and framework for custom applications | TypeScript |
| [Nango](https://github.com/NangoHQ/nango) | Build product integrations with AI — unified API platform for SaaS connectors | TypeScript |
| [Skybridge](https://github.com/alpic-ai/skybridge) | Full-stack TypeScript framework for MCP Apps and ChatGPT Apps — type-safe, React-powered, platform-agnostic | TypeScript |
| [Twenty](https://twenty.com/) | Open-source CRM — a modern, community-driven alternative to Salesforce | SaaS |
| [Web-to-App](https://github.com/shiaho777/web-to-app) | Tool to convert websites to native desktop applications easily. | TypeScript |
| [Bottega](https://github.com/vdaubry/bottega) | Coding agent orchestration for engineering teams — shipped as a spec plus a working reference implementation. | TypeScript |
| [Univer](https://github.com/dream-num/univer) | Full-stack framework for creating and editing spreadsheets, word processors, and presentations on both web and server. | TypeScript |
| [open-slide](https://github.com/1weiho/open-slide) | A slide framework built for agents | TypeScript |
| [here.now](https://here.now/) | Instant static web hosting for agents — publish any file or folder to a live URL, no account needed | SaaS |
| [Kitesurf](https://github.com/cloudflare/kitesurf) | Experimental browser engine running on Cloudflare Workers that parses HTML, applies CSS, runs JavaScript, and renders without Chrome. | Rust |
| [rune](https://github.com/anomalyco/rune) | Native UI framework in Rust. | Rust |

---

## Web Scraping & Automation

Tools for web scraping, crawling, and browser automation.

| Tool | Description | Language |
|------|-------------|----------|
| [Cloak Browser](https://github.com/CloakHQ/CloakBrowser) | Stealth Chromium browser that passes bot detection tests; drop-in Playwright replacement with source-level fingerprint patches | Various |
| [Scrapling](https://github.com/D4Vinci/Scrapling) | Adaptive Python web scraping framework for tasks from single requests to full-scale crawls | Python |
| [Obscura](https://github.com/h4ckf0r0day/obscura) | The headless browser for AI agents and web scraping. Lightweight Rust implementation with CDP support. | Rust |
| [Smaug](https://github.com/alexknowshtml/smaug) | Archive your Twitter/X bookmarks to markdown with AI-powered analysis | JavaScript |
| [Crawl4AI](https://github.com/unclecode/crawl4ai) | Open-source LLM-friendly web crawler and scraper | Python |
| [Telecrawl](https://github.com/openclaw/telecrawl) | Telegram for Claws — messaging integration for AI agents | Go |
| [BirdClaw](https://github.com/steipete/birdclaw) | Stores all your tweets nicely claw-able for AI agents | TypeScript |
| [WaCrawl](https://github.com/steipete/wacrawl) | WhatsApp archaeology with encrypted receipts — conversation archiver | Go |
| [BrowserSkill](https://github.com/Tencent/BrowserSkill) | Let AI agents use your real, logged-in browser without interrupting your work. CLI + extension for browser automation across any shell-capable AI agent. | Rust |
| [botasaurus](https://github.com/omkarcloud/botasaurus) | The All in One Framework to Build Undefeatable Scrapers | Python |
| [Jina AI](https://api.jina.ai/scalar#description/introduction) | Jina Search Foundation API — Reader/Grounding endpoints that fetch and convert any URL into clean, LLM-ready markdown. | SaaS |
| [Harpist](https://harpist.site) | Records website traffic in Chrome and turns it into agent-usable API documentation, replayable authenticated requests, and oRPC/OpenAPI artifacts. The recorder, bridge, generated contracts, and credentials stay on your machine. | TypeScript |
| [Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai) | Python scraper based on AI. | Python |
| [Lightpanda](https://github.com/lightpanda-io/browser) | The headless browser designed for AI and automation. | Zig |
| [pinchtab](https://github.com/pinchtab/pinchtab) | High-performance browser automation bridge and multi-instance orchestrator with stealth injection and a real-time dashboard. | Go |
| [nanobrowser](https://github.com/nanobrowser/nanobrowser) | Open-source Chrome extension for AI-powered web automation with multi-agent workflows (BYOK) | TypeScript |
| [hister](https://github.com/asciimoo/hister) | Your own self-hosted search engine | Go |
| [typesafe-computer-use](https://github.com/awlevin/typesafe-computer-use) | Computer use for ~$0.0002/step: OCR the screen, classify next action with TypeSafe, click. macOS. | Python |
| [browser-use](https://github.com/browser-use/browser-use) | Open-source browser agent infrastructure. Give it a task and the model does it in a real browser by writing Python. One persistent REPL, Chrome DevTools Protocol (CDP). | Python |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | Universal SEO skill for Claude Code. 26 sub-skills + 19 sub-agents covering technical SEO, E-E-A-T, schema, GEO/AEO, agent readiness, backlinks, local SEO, e-commerce. | TypeScript |
| [jev-ultrafast](https://github.com/browser-use/jev-ultrafast) | Fastest browser agent with dynamic indexed action space using TypeSafe's Jev for sub-10s goal completion. | Python |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Knowledge infrastructure connecting agents to the web with clean Markdown extraction and Alexandria data provider library. | TypeScript |

## French Admin & Finance Skills

Collections de skills IA spécialisés dans la paperasse, comptabilité, fiscalité et gestion françaises.

| Tool | Description | Language |
|------|-------------|----------|
| [Paperasse](https://github.com/romainsimon/paperasse) | 6 skills pour agents IA : Comptable, Contrôleur Fiscal, Commissaire aux Comptes, Fiscaliste, Notaire, Syndic | Markdown |

## Developer Utilities

| Tool | Description | Stars | Language |
|------|-------------|-------|----------|
| [Leaf](https://github.com/RivoLink/leaf) | Terminal Markdown previewer with GUI-like experience | 1.1k | Rust |
| [Kode Dot](https://kode.diy/) | A programmable, pocket-sized hardware platform for makers and pentesters featuring an ESP32-P4, AMOLED touchscreen, and extensive sensors (NFC, RFID, IMU) and GPIO. | -- | Hardware |
| [claudish-to-english](https://github.com/gvzdv/claudish-to-english) | Shell utility for translating Claude-centric artifact phrasing into plain English | Shell |
| [awesome](https://github.com/sindresorhus/awesome) | Meta-list of awesome lists about all kinds of interesting topics | Markdown |
| [awesome-python](https://github.com/vinta/awesome-python) | The definitive curated list of Python frameworks, libraries, and software | Markdown |
| [awesome-jev-tools](https://github.com/v-modal/awesome-jev-tools) | Curated list of tools built for Jev, TypeSafe AI's System One model for typed decisions | Markdown |
| [awesome-jev](https://github.com/yibie/awesome-jev) | Curated list of public projects and discussions built on Jev typed decision model | Markdown |
| [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF) | Adds an OCR text layer to scanned PDF files so they become searchable. | Python |

---

## LLM Training & Education

Tools related to llm training & education.

| Tool | Description | Language |
|------|-------------|----------|
| [LLM From Scratch](https://github.com/angelos-p/llm-from-scratch) | Train Your Own LLM From Scratch. A hands-on workshop building a small GPT model from tokenizer to text generation. | Python |
| [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Keep your coding agent up to date with the latest web best practices. Skills embedding web platform expertise from Chrome, Edge, Firefox, and MDN teams. | TypeScript |
| [NVIDIA SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | Multi-tier framework for evaluating AI agent skills with quality gates, security scanning, harness compatibility checks, and live agent evaluation. | Python |

---
| [awesome-evals](https://github.com/benchflow-ai/awesome-evals) | A curated, non-BS library of the best resources for building and evaluating AI agents — papers, blogs, talks, tools, benchmarks. Maintained by BenchFlow. | Various |
| [second-brain-ai-assistant-course](https://github.com/decodingai-magazine/second-brain-ai-assistant-course) | Learn to build your Second Brain AI assistant with LLMs, agents, RAG, fine-tuning, LLMOps and AI systems techniques. | Jupyter Notebook |
| [heretic](https://github.com/p-e-w/heretic) | Fully automatic censorship removal for language models | Python |
| [prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | Anthropic's official interactive prompt engineering tutorial with 9 chapters and exercises | Jupyter Notebook |
| [DIY-LLM](https://github.com/datawhalechina/diy-llm) | Chinese localized LLM training course covering pre-training, tokenizer, Transformer, MoE, distributed training, and alignment with 6 code assignments. | Python |
| [Ephyra](https://github.com/datadog-labs/ephyra) | Property-based testing library for the LLM era combining autoresearch hill-climbing with coverage-guided testing. | Rust |
| [Token Factory Cookbook](https://github.com/nebius/token-factory-cookbook) | Runnable examples for building applications with open models on Nebius Token Factory | Python |

## Obsidian Ecosystem

Tools related to obsidian ecosystem.

| Tool | Description | Language |
|------|-------------|----------|
| [Draw.io Obsidian](https://github.com/zapthedingbat/drawio-obsidian) | Draw.io plugin for Obsidian.md. Enables creating and editing diagrams as SVG or .drawio files within notes. | Various |
| [Obsidian Excalidraw](https://github.com/zsviczian/obsidian-excalidraw-plugin) | A plugin to edit and view Excalidraw drawings in Obsidian. Supports embedding, linking, and advanced sketching features. | Various |
| [obsidian-second-brain](obsidian-second-brain.md) | Cross-CLI skill for Obsidian that turns your vault into a living AI-first second brain. | Python/Shell |
| [obsidian-sheet-plus](https://github.com/ljcoder2015/obsidian-sheet-plus) | Spreadsheet solutions inside Obsidian. | TypeScript |

---

## Data & Open Data

Tools related to data & open data.

| Tool | Description | Language |
|------|-------------|----------|
| [DataGouv MCP](https://github.com/datagouv/datagouv-mcp) | Official data.gouv.fr MCP server for searching, exploring, and analyzing French open datasets via AI chatbots. | Various |
| [PMTiles](https://github.com/protomaps/PMTiles) | Single-file archive format for tiled data. Host on commodity storage (S3) for low-cost, zero-maintenance map applications. | Go |
| [GraphHopper](https://github.com/graphhopper/graphhopper) | Open source routing engine for OpenStreetMap. Java library or standalone web server for distance, time, turn-by-turn instructions. | Java |

---

| [dedupe](https://github.com/dedupeio/dedupe) | :id: A python library for accurate and scalable fuzzy matching, record deduplication and entity-resolution. | Python |
| [splink](https://github.com/moj-analytical-services/splink) | Fast, accurate and scalable probabilistic data linkage with support for multiple SQL backends | Python |
| [zingg](https://github.com/zinggAI/zingg) | Scalable master data management, identity resolution, entity resolution, and deduplication using ML | Java |
| [smoothie](https://github.com/4tyone/smoothie) | Smoothie - a multimodal data compiler. Compile scattered data into a grounded, queryable bytecode (bc.v1) served by the SVM. | Rust |
| [dex](https://github.com/exmergo/dex) | Dex is the agent-native analytics engineering toolkit. Point it at your warehouse and your dbt project. It learns the landscape, authors your transformations, and tells you exactly what to fix when the schema drifts. Built for analytics engineers and data engineers who want more out of their coding agent. | Python |
| [Hugging Bay](https://huggingbay.xyz/) | Verified open-source AI artifact discovery with provenance, trust signals, and selective hosted mirrors. | SaaS |
| [Airbyte](https://github.com/airbytehq/airbyte) | Open-source data movement for ELT pipelines and AI agents — from APIs, databases & files to warehouses, lakes, and AI applications. | Python |
| [OpenMetadata](https://github.com/open-metadata/OpenMetadata) | The open context layer for data and AI — a platform for building trusted data context and business semantics for humans, AI assistants, and agents. | TypeScript |
| [VisiData](https://www.visidata.org/) | Interactive multitool for tabular data — combines spreadsheet clarity, terminal efficiency, and Python power to handle millions of rows. | Python |
| [duckle](https://github.com/slothflowlabs/duckle) | Self-hosted open-source ETL/ELT built on DuckDB — visual pipelines, dbt, CDC, reverse ETL, lineage | Rust |
| [awesome-datascience](https://github.com/academic/awesome-datascience) | Curated awesome list of data science resources to learn and apply for real-world problems | Markdown |

## Agent Skills

| Tool | Description | Language |
|------|-------------|----------|
| [simplified-technical-english](https://github.com/0xpili/simplified-technical-english) | Agent Skill that makes LLMs write in ASD-STE100 Simplified Technical English with rules, approved word list, and check tool | Python |
| [anatomy](https://github.com/wheresryan22/anatomy) | Agent skill for creating detailed, interactive isometric illustrations of real-world machines and complex systems in SVG, WebGL, and 3D | JavaScript |
| [Agency Agents](https://github.com/msitarzewski/agency-agents) | Complete AI agency with specialized expert agents for diverse tasks — frontend wizards, Reddit ninjas, whimsy injectors, reality checkers | Markdown |
| [google/skills](https://github.com/google/skills) | Agent Skills for Google products and technologies (GCP, Gemini API, infrastructure, AI/ML) | Python |
| [ai-omni-skills](https://github.com/moatazhamada/ai-omni-skills) | For AI enthusiasts who try every new tool and watch their skills fragment. One source of truth for AI agent skills (SKILL.md) + cross-tool sync toolkit: MCP server, shared instructions, and one-command wiring for Claude Code, Codex, Gemini, Kimi, Cursor, Kilocode, OpenCode. | JavaScript |
| [skillhealth](https://github.com/mirko-pira/skillhealth) | Audit & observability for your agent skills — usage heat, doctor with fixes, relationship graph | Rust |
| [skills-best-practices](https://github.com/mgechev/skills-best-practices) | Write professional-grade skills for agents, validate them using LLMs, and maintain a lean context window. | Python |
| [skillkit](https://github.com/rohitg00/skillkit) | Supercharge AI coding agents with portable skills. Install, translate & share skills across Claude Code, Cursor, Codex, Copilot & 40 more | TypeScript |
| [skills](https://github.com/emilkowalski/skills) | Skills for Design Engineers. | Various |
| [fable-mode](https://github.com/mrtooher/fable-mode) | A Claude skill that activates Fable-style agentic behavior: explicit multi-stage planning, sub-agent delegation, and self-verification. | Markdown |
| [launch-your-agent](https://github.com/anthropics/launch-your-agent) | Claude Code skills that take a founder from idea to a live Claude Managed Agent: interview, scope a v0, launch, grade, iterate, and schedule. | HTML |
| [multi-tier-models-skill](https://github.com/upasana1105/claude-code-skills/blob/main/multi-tier-models%2FSKILL.md) | A Claude Code skill implementing cost-optimized hierarchical model usage, routing tasks between different model tiers based on complexity. | Markdown |
| [SimpleEnglish](https://github.com/AminBlg/SimpleEnglish) | Agent skill that makes LLMs write documentation in ASD-STE100 Simplified Technical English. | Python |
| [OpenSpace](https://github.com/HKUDS/OpenSpace) | The Skill Management Layer for AI Agents. | Python |
| [text-to-cad](https://github.com/earthtojake/text-to-cad) | A library of agent skills for CAD, CAE, and CAM. | JavaScript |
| [skill-recorder](https://github.com/microsoft/skill-recorder) | Desktop app that records your on-screen work session and reconstructs it as intent + ordered steps, then builds a reusable Skill or Automation for Microsoft Copilot / Copilot Studio. | TypeScript |
| [asd-ste100-skill](https://github.com/danyuchn/asd-ste100-skill) | ASD-STE100 Simplified Technical English rules as a skill for rewriting ambiguous agent-facing text | Python |
| [Jane Street Agent Skills](https://github.com/janestreet/agent_skills) | AI agent skills from Jane Street including a Socratic tutor that teaches topics using spaced review and diagnostics | Markdown |
| [Scenario Labs Skills](https://github.com/scenario-labs/skills) | Production-ready image, video, audio, and 3D generation skills for AI agents through the Scenario MCP | TypeScript |
| [wshobson/agents](https://github.com/wshobson/agents) | Plugins, agents, skills for Claude Code, Codex, Cursor, OpenCode, written once in Markdown and adapted to each tool | Markdown |
| [unlazy](https://github.com/Leonxlnx/unlazy) | Anti-laziness skill using the Depth Tree method to multiply agent effort with task depth | JavaScript |
| [skillshare](https://github.com/runkids/skillshare) | Sync agent skills across all AI CLI tools (Codex, Claude Code, OpenClaw) with one command | Go |
| [waza](https://github.com/microsoft/waza) | CLI/Framework for Agent Skills — create, test, measure and improve skill quality and effectiveness | Go |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Skills for designers and engineers covering animations, design, gestures, and UI/UX best practices from Vercel and Linear experience. | TypeScript |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | Agent skill that gives coding agents taste: art direction, reference images, browser checks, and design system enforcement to avoid generic AI pages. | JavaScript |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | 32 open-source SEO skills for Claude Code, Cursor, Codex: technical roasts, SERP workflows, and proof-driven content. | Markdown |
| [ScrapeCreators/social-media-research-skills](https://github.com/ScrapeCreators/social-media-research-skills) | AI agent skills for social media research powered by ScrapeCreators: outliers, comment mining, competitor teardowns. | Markdown |
| [8rank/iKnow](https://github.com/8rank/iKnow) | Visualize Apple's IntelligencePlatform knowledge graph about you: who you know, relationships, and inferences. | Python |
| [Jane Street Agent Skills](https://github.com/janestreet/agent_skills) | Agent skills collection from Jane Street, including Socratic tutoring methodology | Markdown |
| [Scenario Labs Skills](https://github.com/scenario-labs/skills) | Reusable agent skills library for game and creative workflows | Various |
| [blender-anything](https://github.com/TiElixir/blender-anything) | Agent skill that reconstructs real-world places in Blender at real scale from phone video, measuring first and labeling guesses. | Python |
| [agent-skills](https://github.com/addyosmani/agent-skills) | Production-grade engineering skills for AI coding agents. | JavaScript |

## Computer Vision

| Tool | Description | Language |
|------|-------------|----------|
| [RuView](https://github.com/ruvnet/RuView) | Turns commodity WiFi signals into real-time spatial intelligence, vital sign monitoring, and presence detection without cameras or wearables | Python |
| [supervision](supervision.md) | We write your reusable computer vision tools. 💜 | Python |
| [ShuhongLL/SGS-SLAM](https://github.com/ShuhongLL/SGS-SLAM) | Semantic Gaussian Splatting for neural dense SLAM with real-time rendering and object-level geometry. | Python |

## Git & Version Control

| Tool | Description | Language |
|------|-------------|----------|
| [git-branchless](https://github.com/arxanas/git-branchless) | High-velocity, monorepo-scale workflow for Git | Rust |
| [git-machete](https://github.com/VirtusLab/git-machete) | Probably the sharpest git repository organizer & rebase/merge workflow automation tool you've ever seen | Python |
| [jj](jj.md) | A Git-compatible VCS that is both simple and powerful | Rust |
| [GitButler](https://gitbutler.com/) | A Git client that lets you work on multiple branches at once with virtual branches and a visual workflow. | Rust |
| [lazygit](https://github.com/jesseduffield/lazygit) | Simple terminal UI for git commands. | Go |
| [gh-dash (DASH)](https://github.com/dlvhdr/gh-dash) | A rich terminal UI for GitHub that doesn't break your flow. | Go |
| [claude-code-merge-queue](https://github.com/funador/claude-code-merge-queue) | The local merge queue for parallel Claude Code agents. | TypeScript |
| [Worktrunk](https://worktrunk.dev/) | Git worktree management for parallel AI agent workflows — switch, list, merge, remove with hooks, LLM commit messages, and PR integration. | Rust |
| [worktrunk](https://github.com/max-sixty/worktrunk) | CLI for Git worktree management, designed for parallel AI agent workflows | Rust |
| [GitButler](https://github.com/gitbutlerapp/gitbutler) | Git version control client backed by Tauri/Rust/Svelte | Rust |
| [git-auto-commit-action](https://github.com/stefanzweifel/git-auto-commit-action) | GitHub Action that automatically commits and pushes changed files for the 80% use case | Shell |
| [sem](https://github.com/Ataraxy-Labs/sem) | Semantic version control with entity-level diffs, blame, and impact analysis on top of git for 28 languages via tree-sitter. Built for coding agents. | Rust |

## LLM Inference & Compute

| Tool | Description | Language |
|------|-------------|----------|
| [AirLLM](https://github.com/lyogavin/airllm) | Run 70B+ LLMs on a single 4GB GPU without quantization — Kimi K3 (2.8T) on <4GB, Qwen3.8-Flash-Next (125B) on 6GB, DeepSeek-V3 (671B) on ~12GB | Python |
| [llm-d](https://github.com/llm-d/llm-d) | Achieve state of the art inference performance with modern accelerators on Kubernetes | Shell |
| [lmcache](https://github.com/LMCache/LMCache) | LMCache: Supercharge Your LLM with the Fastest KV Cache Layer | Python |
| [colibri](https://github.com/JustVugg/colibri) | Run GLM-5.2 (744B MoE) on a 25GB-RAM consumer machine — pure C, zero deps, experts streamed from disk. Tiny engine, immense model. 🐦 | C |
| [apfel](https://apfel.franzai.com/) | Unlocks Apple's on-device language model on macOS with one brew install — no downloads, API keys, or config; the fastest path to local AI. | Various |
| [Modal](https://modal.com/) | High-performance AI infrastructure platform for running inference, training, batch processing, and sandboxes with sub-second cold starts and instant autoscaling (0 to 1000+ GPUs). | SaaS |
| [LiteRT](https://github.com/google-ai-edge/LiteRT) | Google's on-device runtime for high-performance ML and GenAI deployment on edge platforms, successor to TensorFlow Lite. Supports GPU/NPU acceleration across Android, iOS, Linux, macOS, Windows, and Web. | C++ |
| [ODS](https://github.com/Osmantic/ODS) | Turn your PC, Mac, or Linux box into an AI server — LLM inference, chat UI, voice, agents, workflows, RAG, and image generation. | Python |
| [LocalAI](https://github.com/mudler/LocalAI) | The open-source AI engine — run any model (LLMs, vision, voice, image, video) on any hardware, no GPU required. | Go |
| [gigatoken](https://github.com/marcelroed/gigatoken) | Language model tokenization at GB/s. | Rust |
| [OpenViking](https://github.com/volcengine/OpenViking) | Context database for AI agents with filesystem paradigm. Unifies agent memory, knowledge RAG, and skills with viking:// URIs. | Python |
| [Kumo Engine](https://github.com/NVIDIA/kumo-engine) | Accelerator for context generation over structured data. Scales beyond memory, trains models directly on relational data. | Python |
| [Pydantic Monty](https://github.com/pydantic/monty) | Secure Python sandbox in Rust for running AI-generated code with <1ms latency. No network, filesystem, or environment access. | Rust |
| [DeepGEMM](https://github.com/deepseek-ai/DeepGEMM) | High-performance tensor core kernel library for FP8/FP4/BF16 GEMMs, MoE with overlapped communication, MQA scoring — matches expert-tuned libs | CUDA |
| [abhi245y/PS5LM](https://github.com/abhi245y/PS5LM) | Run any GGUF model natively on jailbroken PS5 using llama.cpp on the console's GPU with network API access. | C |
| [Tufalabs/tufazip](https://github.com/Tufalabs/tufazip) | Lossless compression that shrinks 1 GB of Wikipedia to 105 MB using online Transformer with quantized offline prior. | Python |
| [DeepSeek Ultrafast](https://github.com/basetenlabs/deepseek-ultrafast) | Ultra-fast inference engine for DeepSeek-V4.1-Flash supporting 1M context and multi-server KV cache sharing with 1,740+ tokens/s on 4×GB300. | Rust |
| [Unsloth](https://github.com/unslothai/unsloth) | Desktop app to run and train LLMs supporting GGUF, MLX, Qwen, DeepSeek, Gemma with 2× faster training | Python |
| [Speculative Encoding](https://github.com/b10-tv/speculative-encoding) | Translate one LLM's document states into another LLM's KV cache with query-aware compression and 16-128× reduction. | Python |
| [DeepInfer](https://github.com/deepseek-ai/DeepInfer) | High-performance, large-scale inference framework powering DeepSeek's production services with DSpark and confidence-scheduled verification. | Python |
| [deepseek-recipe](https://github.com/deepseek-ai/deepseek-recipe) | Rust libraries and Python bindings for uniformly converting API requests into DeepSeek prompts with tool calls and structured outputs. | Rust |

## Time Series & Tabular Models

| Tool | Description | Language |
|------|-------------|----------|
| [tabfm](https://github.com/google-research/tabfm) | TabFM (Tabular Foundation Model) — a scikit-learn compatible model for zero-shot classification and regression on tabular datasets via in-context learning. | Python |
| [timesfm](timesfm.md) | TimesFM (Time Series Foundation Model) is a pretrained time-series foundation model developed by Google Research for time-series forecasting. | Python |

| [OmniJev/Flide](https://github.com/OmniJev/Flide) | Fast, lightweight development environment for AI agents with hot reload and inline debugging | TypeScript |

---

## Academic & Research

Tools for academic writing, research synthesis, and scientific document generation.

| Tool | Description | Language |
|------|-------------|----------|
| [thesisai.io](https://www.thesisai.io/fr/) | AI platform for academic writing with accurate inline citations | SaaS |
| [AutoScientists](https://github.com/mims-harvard/AutoScientists) | Self-organizing AI agent teams for long-running scientific experimentation | Python |
| [OpenMed](https://github.com/maziyarpanahi/openmed) | Open-source medical AI models and datasets for healthcare research. | Various |
| [GeoLibre](https://github.com/opengeos/GeoLibre) | Lightweight, cloud-native GIS platform for visualizing and analyzing geospatial data with 1,000+ in-browser WebAssembly geoprocessing tools. Runs everywhere: web, desktop, mobile, and Jupyter. | TypeScript |
| [Google Artemis](https://github.com/google/artemis) | Natural-language Android automation achieving 99%+ success on AndroidWorld benchmark. Integrates with coding assistants via MCP. | Python |
| [RustGIS](https://github.com/opengeos/RustGIS) | Fast, free, open-source GIS in pure Rust for mapping, analyzing, and sharing geospatial data. Runs native on Windows, macOS, Linux, and in browser via WebAssembly. 1,000+ GeoLibre tools built in. | Rust |
| [NVIDIA Auto-Ontology Eval](https://github.com/NVIDIA/auto-ontology-eval) | LLM-powered Text-to-SQL evaluation toolkit: schema ingestion, retrieval eval, and standalone SQL judge/re-scorer for measuring Auto-Ontology ontology improvements. | Python |

---
| [open-science](https://github.com/ai4s-research/open-science) | Open Science Desktop — local-first, model-agnostic AI research workbench for macOS, Windows & Linux. Open-source Claude Science desktop alternative built on Tauri + MCP + agent skills. | TypeScript |
| [OpenResearch](https://openresearch.sh/) | Run ML experiments effortlessly — an alphaXiv project for streamlining research workflows. | SaaS |

*Last updated: 2026-12-01*