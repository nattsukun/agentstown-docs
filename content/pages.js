/*
 * AgentsTown v0.3.24 — Public User & Operator Guide
 * (Consumer-facing product guide: covers installation, UI workspaces, Bot chat, Swarm commands, Mission Board & MCP usage without exposing internal source blueprints.)
 */
window.DOCS_CONFIG = {
  productName: 'AgentsTown',
  version: '0.3.24',
  repoUrl: null,
  versions: [
    { label: '0.3.24 — Signed Windows OTA (Cloudflare R2) + Windows/macOS Shortcuts + Native macOS/Linux CI', tag: 'stable', pageId: 'releases' },
    { label: '0.3.23 — OpenAI DOT Approval-Gated Bridge + Universal XML/JSON Tool-Call Parser', tag: 'prev', pageId: 'releases' },
    { label: '0.3.22 — Remote MCP OAuth 2.1 (Read/Write) + WebMCP Site Tools + Custom LLM Context Size', tag: 'prev', pageId: 'releases' },
    { label: '0.3.21 — Bot Continuity + EvoBrain Phase 4 + Voice Pilot 100-Cmd TH/EN', tag: 'prev', pageId: 'releases' },
    { label: '0.3.20 — Packaged ENOTDIR Fix + Smart OpenAI/Ollama Probing + 1-Click Colab', tag: 'prev', pageId: 'releases' },
    { label: '0.3.19 — EvoBrain Micro-RL + Auto-Route + LivePilot + Auto-Skill Distiller', tag: 'prev', pageId: 'releases' },
    { label: '0.3.18 — Custom LLM 17-Tool Calling + 1-Click Presets + Electron OAuth Fix', tag: 'prev', pageId: 'releases' },
    { label: '0.3.17 — Manual Custom LLM Providers (OpenAI & Anthropic-Compatible)', tag: 'prev', pageId: 'releases' },
    { label: '0.3.16 — 1-Email-1-License Hard Gate + Machine-ID Lock + Online Sync', tag: 'prev', pageId: 'releases' },
    { label: '0.3.15 — Lighter Build (-140MB) + 10-Menu Video & Full EN/TH Manual', tag: 'prev', pageId: 'releases' },
    { label: '0.3.14 — Hermes OAuth 2.1 PKCE + 6 Google Workspace Live Actions', tag: 'prev', pageId: 'releases' },
    { label: '0.3.13 — Connectors Marketplace (25 Apps) + Bot SDK + Unified Telemetry', tag: 'prev', pageId: 'releases' },
    { label: '0.3.12 — Unified Bot Model Router + QA Unit Tests', tag: 'prev', pageId: 'releases' },
    { label: '0.3.11 — Live Activity Log + Changed Files Webview + Clipy Review', tag: 'prev', pageId: 'releases' },
    { label: '0.3.10 — Gate & Eco Quick Modal + LM Studio + Enixera-DB v0.4.1', tag: 'prev', pageId: 'releases' },
    { label: '0.3.7 — Desktop Capybara Icon & Packaged Routes', tag: 'prev', pageId: 'releases' },
    { label: '0.3.6 — Obsidian Vault Bridge + Wave 4 + Library', tag: 'prev', pageId: 'releases' },
    { label: '0.3.4 — Enixera-DB Studio + MCP Plugins', tag: 'prev', pageId: 'releases' },
  ],
  sections: [
    {
      title: 'Introduction',
      pages: [
        {
          id: 'welcome',
          title: 'Welcome to AgentsTown',
          lead: 'AgentsTown is an all-in-one Multi-Agent Desktop & Web Workspace for orchestrating AI assistants, visual Mission Boards, parallel agent swarms, voice chat, and Enixera-DB.',
          blocks: [
            {
              type: 'callout',
              tone: 'tip',
              title: 'Download AgentsTown v0.3.24 (Windows x64 & macOS Apple Silicon / Intel)',
              text: 'Get the verified clean installers (ASAR Byte-Level Integrity PASS · SHA-256 verified) from the official **[AgentsTown Official Download Folder (Google Drive)](https://drive.google.com/drive/folders/1pBUeNnO3wFdYbkt_o-_Q4ajXNRRbHDR4)** — includes Windows Signed `.exe`, macOS `arm64` / `x64` `.dmg` & `.zip`, and `SHA256SUMS`.',
            },
            {
              type: 'callout',
              tone: 'tip',
              title: 'From Solo Prompts to Coordinated AI Teams',
              text: 'Manage multiple specialized AI bots, track every deliverable on a structured Kanban Mission Board, attach reusable Skills, and inspect data visually with built-in Enixera-DB Studio.',
            },
            { type: 'h2', text: 'Explore Key Workspaces' },
            {
              type: 'cards',
              items: [
                { title: 'Quick Start →', desc: 'Install the Windows Desktop app and set up your first AI workspace in minutes.', pageId: 'quickstart' },
                { title: 'Bot Main & Swarm →', desc: 'Pin multiple orchestrator bots, lock models per chat, and delegate with /spawn & /swarm.', pageId: 'bot-main' },
                { title: 'Mission Board →', desc: 'Plan tasks across Todo, Doing, Review, and Done with clear ownership and priorities.', pageId: 'mission-board' },
                { title: 'MCP & Custom Plugins →', desc: 'Connect external tools or manage custom MCP plugins right from the chat bar.', pageId: 'mcp-plugins' },
              ],
            },
            { type: 'h2', text: 'Core Product Capabilities' },
            {
              type: 'table',
              headers: ['Workspace', 'What You Can Do'],
              rows: [
                ['**AgentsTown Bot**', 'Multi-session AI chat with pinned Bot Mains, per-chat model lock, image paste, voice dictation, and side browser/terminal.'],
                ['**A2A Swarm**', 'Fan out complex tasks to specialized sub-agents in parallel and review automated quality scores.'],
                ['**Mission Board**', 'Kanban task planning, sprint tracking, standup summaries, and team/organization views.'],
                ['**Pixel World**', 'Interactive 2D visual office displaying live agent rooms and activity status.'],
                ['**Enixera-DB Studio**', 'Built-in visual database admin for browsing tables, running SQL queries, and managing KV caches.'],
              ],
            },
          ],
        },
        {
          id: 'quickstart',
          title: 'Getting Started',
          lead: 'Download and install AgentsTown v0.3.24 on Windows or macOS and start collaborating with your AI agents in three steps.',
          blocks: [
            {
              type: 'callout',
              tone: 'tip',
              title: 'Official v0.3.24 Installers (Google Drive)',
              text: 'Download directly from **[AgentsTown Official Releases Folder](https://drive.google.com/drive/folders/1pBUeNnO3wFdYbkt_o-_Q4ajXNRRbHDR4)** — [Windows x64 Signed `.exe`](https://drive.google.com/file/d/1thwRebX4alzlTCHQGDc0gLPUCT_BM-os/view) · [macOS Apple Silicon `arm64` `.dmg`](https://drive.google.com/file/d/1qb8VbtlQXO3nhk8N4BbVBRycnBKxihwe/view) · [macOS Intel `x64` `.dmg`](https://drive.google.com/file/d/1xU-WsPndpNdoIAoQQBHtePjCBXLDvnGD/view). Every installer passes fail-closed byte-level ASAR integrity verification (`fail=0`).',
            },
            { type: 'h2', text: '1. Install & Launch' },
            {
              type: 'ol',
              items: [
                '**Windows 10/11 (64-bit):** Download & run **`AgentsTown-Setup-0.3.24-...-x64.exe`** from the official folder above. Future Windows updates arrive automatically via Signed Cloudflare R2 OTA.',
                '**macOS (Apple Silicon `arm64` or Intel `x64`):** Open **`AgentsTown-0.3.24-macOS-<arch>.dmg`**, drag **`AgentsTown.app`** to `/Applications`, and run `xattr -cr /Applications/AgentsTown.app` once in Terminal (for current unsigned builds).',
                'Launch **AgentsTown** — all local services start automatically, and complete the optional **Onboarding Interview** in Bot Settings (`⚙`) to personalize your workspace.',
              ],
            },
            { type: 'h2', text: '2. Navigate Main Views' },
            {
              type: 'ul',
              items: [
                '**Pixel World**: Visual 2D command floor showing active agents and rooms.',
                '**Bot Workspace**: Your daily AI chat, voice call, skill picker (`/`), and side preview panel.',
                '**Manage Console**: Mission Board Kanban, Organization chart, Memory Palace, Terminals, and **Enixera-DB Studio**.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Bot & Multi-Agent',
      pages: [
        {
          id: 'bot-main',
          title: 'Bot Main & Multi-Session',
          lead: 'Run multiple dedicated orchestrator bots side-by-side — each with its own persona, workspace folder, avatar, and model lock.',
          blocks: [
            { type: 'h2', text: 'Key Chat Features' },
            {
              type: 'ul',
              items: [
                '**Pinned Bot Mains (`+ New Bot`)**: Create separate orchestrators for coding, content production, research, or operations.',
                '**Per-Session Model Lock (`🔒`)**: Lock a specific model per thread while automatic quota failover keeps work uninterrupted.',
                '**Per-Chat Workspace Picker (`📁`)**: Bind each conversation to its own project directory.',
                '**Custom Avatars**: Choose Kawaii character presets or customize shapes and palettes per bot.',
              ],
            },
          ],
        },
        {
          id: 'a2a-swarm',
          title: 'A2A Swarm Commands',
          lead: 'Delegate research, coding, and review work to parallel sub-agents directly from the chat composer.',
          blocks: [
            { type: 'h2', text: 'Slash Commands' },
            {
              type: 'code',
              file: 'chat-commands.txt',
              lang: 'bash',
              code: `# Delegate a focused task to one specialist agent
/spawn Builder Create a clean responsive pricing table in dark mode

# Launch a coordinated multi-agent swarm and receive a synthesized summary
/swarm Research competitors, draft landing copy, and prepare a launch checklist`,
            },
            { type: 'h2', text: 'Quality Evaluation' },
            {
              type: 'p',
              text: 'Every swarm run displays an expandable summary card with execution time, links to each worker session, and an automated **Relevance / Completeness / Actionability** score.',
            },
          ],
        },
        {
          id: 'voice-skills',
          title: 'Voice Chat & Skills',
          lead: 'Talk hands-free in Thai or English and attach domain-specific Skills on demand.',
          blocks: [
            { type: 'h2', text: 'Voice & Multimodal Input' },
            {
              type: 'ul',
              items: [
                '**🎙 Voice Dictation & Live Voice Call**: Dictate prompts in Thai/English or start an interactive voice session.',
                '**Image & File Paste (`Ctrl+V`)**: Paste screenshots or attach documents directly into the chat box.',
                '**`✨ / Skills` Picker**: Type `/` or click the Skills chip to attach specialized workflow playbooks to the current turn.',
              ],
            },
          ],
        },
        {
          id: 'evobrain-livepilot',
          title: 'EvoBrain Micro-RL & LivePilot',
          badge: 'NEW',
          lead: 'Self-evolving local Micro-RL policy engine (<5ms CPU) paired with LivePilot Windows-native live desktop operator and 1-click Auto-Skill Distillation.',
          blocks: [
            { type: 'h2', text: '1. EvoBrain Micro-RL & Auto-Route in /bot' },
            {
              type: 'ul',
              items: [
                '**Real-Time Learning (`👍 / 👎`):** Every turn logs implicit execution metrics (success, latency, tokens) into Enixera-DB; clicking `👍` (`+1.0`) or `👎` (`-1.0`) immediately updates the local LinUCB Contextual Bandit policy.',
                '**`🧬 Auto-Route ON/OFF`:** Toggle Auto-Route above the `/bot` composer to let EvoBrain automatically pick the highest-reward model & execution lane per intent while always respecting explicit `🔒 Lock Model` settings.',
                '**Auto-Skill Distiller (`✨ Distill SKILL.md`):** Open `/manage/?view=evobrain` to convert repeated high-reward trajectories into reusable `SKILL.md` playbooks.',
                '**Offline 3B–4B LoRA Evolution:** Click `⬇ Export DPO JSONL` in `/manage/?view=evobrain` and train a personal local 3B–4B model with `python scripts/train-evobrain-dpo.py --dry-run`.',
              ],
            },
            { type: 'h2', text: '2. Train Your Own Personal 4B AI from Mission Board + Second Brain (4 Easy Steps)' },
            {
              type: 'ol',
              items: [
                '**Work Normally & Rate (`👍 / 👎`):** Plan tasks on Mission Board, keep notes in your Second Brain, and click `👍` / `👎` on `/bot` replies so EvoBrain learns your style.',
                '**Collect Training Pairs in 1 Second:** Run `node scripts/generate-evobrain-synthetic-dpo.mjs --out evobrain-synthetic-dpo.jsonl --limit 200` to turn completed Mission Board tasks + Second Brain logs into clean preference pairs.',
                '**Fine-Tune NVIDIA Nemotron 3 Nano 4B (~15 min on GPU/Colab):** Run our [1-Click Google Colab Notebook](https://colab.research.google.com/github/nattsukun/agentstown-docs/blob/main/downloads/AgentsTown_EvoBrain_Nemotron4B_Colab_v1.ipynb) (auto-scrubs API keys/secrets) or run locally: `python scripts/train-evobrain-dpo.py --dataset evobrain-synthetic-dpo.jsonl --base-model nvidia/NVIDIA-Nemotron-3-Nano-4B-BF16`.',
                '**Plug Back into `/bot` ($0/month Offline):** Register with Ollama (`ollama create agentstown-evobrain-nemotron-4b -f Modelfile`) and pick it via `/bot` Settings → `🦙 Ollama` preset.',
              ],
            },
            { type: 'h2', text: '3. LivePilot (Windows Live Desktop Operator)' },
            {
              type: 'ul',
              items: [
                '**20 Native Bot Chat Tools:** Adds `livepilot_status`, `livepilot_screenshot`, and `livepilot_action` (`move`, `click`, `double_click`, `right_click`, `type`, `hotkey`, `scroll`, `dry_run`) directly inside `/bot`.',
                '**Human-in-the-Loop Safety:** Actions are blocked (`409`) until explicitly armed via **▶ Arm LivePilot** in `/manage/?view=evobrain`, and pressing **`Esc` twice (`<450ms`)** triggers an immediate **Emergency Stop**.',
              ],
            },
          ],
        },
        {
          id: 'custom-llm-providers',
          title: 'Manual Custom LLM Providers',
          badge: 'NEW',
          lead: 'Connect any OpenAI-compatible or Anthropic-compatible LLM endpoint (DeepSeek, OpenRouter, Groq, Together, Ollama, vLLM, Zhipu, or enterprise gateways) directly from /bot Settings — zero CORS issues, zero plaintext key leakage.',
          blocks: [
            { type: 'h2', text: '1. Add a Provider in /bot Settings' },
            {
              type: 'ol',
              items: [
                'Open **`/bot`** and click **`⚙ ตั้งค่า (Settings)`** in the top-right corner.',
                'Scroll to **`➕ เพิ่ม LLM Provider เอง (Manual · OpenAI / Anthropic)`**.',
                'Fill in **Provider Name**, **Protocol** (`OpenAI-compatible /v1/chat/completions` or `Anthropic-compatible /v1/messages`), **Base URL**, **API Key** (optional for local Ollama/vLLM), and **Model IDs** (comma-separated, or auto-discover).',
                'Click **`🔍 ทดสอบ & ดึงโมเดล (Test & Discover Models)`** to verify connectivity and automatically fetch available models.',
                'Click **`💾 บันทึก Provider (Save)`** — your provider immediately appears in the list below and in the `/bot` Adapter & Model selector.',
              ],
            },
            { type: 'h2', text: '2. Common Base URL Examples' },
            {
              type: 'ul',
              items: [
                '**DeepSeek (OpenAI-compatible):** `https://api.deepseek.com/v1` — models: `deepseek-chat, deepseek-reasoner`',
                '**OpenRouter (OpenAI-compatible):** `https://openrouter.ai/api/v1` — models: `openai/gpt-4o, anthropic/claude-sonnet-4`',
                '**Groq (OpenAI-compatible):** `https://api.groq.com/openai/v1` — models: `llama-3.3-70b-versatile`',
                '**Ollama Local (OpenAI-compatible):** `http://127.0.0.1:11434/v1` — leave API Key blank',
                '**Anthropic / Claude Proxy (Anthropic-compatible):** `https://api.anthropic.com` — models: `claude-sonnet-4-20250514`',
              ],
            },
            { type: 'h2', text: '3. Select, Edit, or Remove' },
            {
              type: 'ul',
              items: [
                'Click **`⚡ ใช้`** on any saved provider card (or pick it from the top Adapter/Model dropdown in `/bot`) to start chatting immediately.',
                'Click **`✏`** to update Base URL, API Key, or Model IDs, or **`🗑`** to delete.',
                '**Security:** API keys are stored server-side in Enixera-DB (`bot_custom_llm_providers`) and proxied through loopback-only `/api/custom-llm/*` endpoints — browsers only ever see masked key hints (`hasKey` / `keyHint`).',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Mission & Data',
      pages: [
        {
          id: 'mission-board',
          title: 'Mission Board & Sprints',
          lead: 'Keep human operators and AI agents aligned on a single Kanban board (`Todo → Doing → Review → Done` + `Blocked`).',
          blocks: [
            { type: 'h2', text: 'Local Calendar · ปฏิทินงาน' },
            { type: 'p', text: 'Open **Bot → Calendar** or **Mission Board → Calendar** in the local app. Blocks follow saved task times, not reservations. Calendar checks every 10 seconds while visible and on return. Filter by Project or Agent, then click a block for read-only details and linked Markdown. [English guide](./manual/en.html#local-calendar)' },
            { type: 'p', text: 'เปิด Calendar จากเมนู Bot หรือ Mission Board บนเครื่อง บล็อกแสดงเวลาที่บันทึกจริง ไม่ใช่การจองเวลา ระบบตรวจทุก 10 วินาทีเมื่อเปิดดูและเมื่อกลับเข้าแท็บ กรองตาม Project หรือ Agent แล้วคลิกบล็อกเพื่ออ่านรายละเอียดและ Markdown โดยไม่แก้การ์ด [คู่มือภาษาไทย](./manual/index.html#local-calendar)' },
            { type: 'h2', text: 'Best Practices' },
            {
              type: 'ol',
              items: [
                '**Plan First**: Break work into clear cards with owner, priority, and due date before execution.',
                '**Track Progress Live**: Move cards across stages as work advances so standup reports stay accurate.',
                '**Ask Your Bot**: With `⚡ MCP: AgentsTown ON`, ask any Bot Main *"สรุปงานบน Mission Board วันนี้"* to review active and blocked items immediately.',
              ],
            },
          ],
        },
        {
          id: 'enixera-studio',
          title: 'Enixera-DB Studio',
          badge: 'v0.4.0',
          lead: 'Inspect application tables, run SQL queries, and manage TTL caches directly inside the Manage Console.',
          blocks: [
            { type: 'h2', text: 'Opening Studio Inside AgentsTown' },
            {
              type: 'p',
              text: 'Open **Manage Console** and select **Enixera-DB Studio** in the left navigation bar to browse collections, execute SQL queries, inspect ER diagrams, or export JSON backups. For full SDK & standalone database docs, visit [Enixera-DB Docs](https://nattsukun.github.io/enixera-db-docs/).',
            },
          ],
        },
      ],
    },
    {
      title: 'MCP & Plugins',
      pages: [
        {
          id: 'mcp-plugins',
          title: 'MCP Sync & Custom Plugins',
          badge: 'NEW',
          lead: 'Automatically sync MCP tools to your active AgentsTown instance and add or edit custom MCP plugins right from the Bot UI.',
          blocks: [
            { type: 'h2', text: 'Using the MCP Plugins Manager (`⚙ MCP Plugins`)' },
            {
              type: 'p',
              text: 'Click **`⚙ MCP Plugins`** on the toolbar above the chat input to open the visual plugin manager:',
            },
            {
              type: 'ul',
              items: [
                '**Automatic Port Sync**: AgentsTown automatically syncs its built-in Mission Board, Memory, and Enixera-DB MCP connections to your active app port — click **ทดสอบเชื่อมต่อ** anytime to verify live status.',
                '**Add / Edit Custom Plugins (`+ เพิ่ม MCP Plugin`)**:',
                '  - **`http-context`**: Pull live JSON/text from an internal or external REST URL whenever a keyword regex matches your message.',
                '  - **`mcp-stdio`**: Register external CLI MCP servers (`command`, `args`, `env`) and 1-click **คัดลอก JSON** to paste into Claude Desktop, Cursor, Codex, or Antigravity.',
              ],
            },
            { type: 'h2', text: 'How to Call Mission Board MCP (Copy-Paste Prompt)' },
            {
              type: 'p',
              text: 'Copy the prompt below to instruct **Antigravity, Claude Code, Codex, Cursor, OpenClaw, or Cowork** to install AgentsTown Mission Board MCP and create a reusable Plan-First skill:',
            },
            {
              type: 'code',
              lang: 'markdown',
              code: 'ช่วยติดตั้ง MCP ของ http://localhost:4717/manage/ (หรือ http://localhost:4718/manage/)\nAgentsTown และสร้างเป็น skill สำหรับเชื่อมต่อ ตามรายละเอียดดังนี้\n\n**RULE: For every task — plan on the Mission Board FIRST, then work.** Follow the examples in the plugin\'s `README.md`.\n1. **Check the board first** — `mission_board_list` (filters: stageId/owner/tag/priority, or `format:"summary"`). In Cowork: `node mission-board.mjs [mine]`.\n2. **Record the plan as tasks** — `mission_board_upsert_tasks`. Idempotent via a stable `key`, stored as a `source:<key>` tag, so re-running UPDATES the same card (never duplicates). In Cowork: `node mission-sync.mjs <tasks.json>`.\n3. **Stages:** `todo → doing → review → done` (+ `blocked`). Move as work progresses (`mission_board_move_stage`, or set `stageId` on update).\n4. **Task shape** (per README):\n`{ key, title, summary?, stageId, priority: low|medium|high, owner?, tags[], checklist:[{text,done}], parentKey? }`. Run a task via `mission_board_run` / `mission_board_run_hermes`; edit via `mission_board_update_task`.\n**Always keep the board in sync with the working todolist** — create cards when planning, flip them to `doing`/`review`/`done` as you go, log blockers with `blocked` + `blockedReason`.',
            },
          ],
        },
      ],
    },
    {
      title: 'Reference',
      pages: [
        {
          id: 'shortcuts',
          title: 'Keyboard Shortcuts (Win & Mac)',
          badge: 'NEW',
          lead: 'Standard OS-native keyboard shortcuts and right-click context menu supported across Windows and macOS.',
          blocks: [
            {
              type: 'callout',
              tone: 'tip',
              title: 'Right-Click Context Menu Everywhere',
              text: 'Right-click inside any text field, chat box, or highlighted text on Windows or macOS for Undo, Redo, Cut, Copy, Paste, Paste as Plain Text, Select All, and Copy Link.',
            },
            { type: 'h2', text: 'Windows vs macOS Quick Reference' },
            {
              type: 'table',
              headers: ['Category', 'Action', 'Windows', 'macOS'],
              rows: [
                ['**Edit & Clipboard**', 'Copy / Paste / Cut', '`Ctrl+C` / `Ctrl+V` / `Ctrl+X`', '`⌘+C` / `⌘+V` / `⌘+X`'],
                ['**Edit & Clipboard**', 'Paste as Plain Text', '`Ctrl+Shift+V`', '`⌘+Shift+V`'],
                ['**Edit & Clipboard**', 'Select All / Undo / Redo', '`Ctrl+A` / `Ctrl+Z` / `Ctrl+Y`', '`⌘+A` / `⌘+Z` / `⌘+Shift+Z`'],
                ['**Chat (`/bot`)**', 'Send / New Line / Paste Image', '`Enter` / `Shift+Enter` / `Ctrl+V`', '`Return` / `Shift+Return` / `⌘+V`'],
                ['**Navigation**', 'Mission Board / Bot / World', '`Ctrl+1` / `Ctrl+2` / `Ctrl+3`', '`⌘+1` / `⌘+2` / `⌘+3`'],
                ['**Navigation**', 'Setup / Manual / Shortcuts', '`Ctrl+,` / `F1` / `Ctrl+Shift+/`', '`⌘+,` / `F1` / `⌘+Shift+/`'],
                ['**View**', 'Reload / Force Reload', '`Ctrl+R` (`F5`) / `Ctrl+Shift+R`', '`⌘+R` / `⌘+Shift+R`'],
                ['**View**', 'Zoom In / Out / Reset 100%', '`Ctrl+=` / `Ctrl+-` / `Ctrl+0`', '`⌘+=` / `⌘+-` / `⌘+0`'],
                ['**Window**', 'Fullscreen / Minimize / Close / Quit', '`F11` / `Ctrl+M` / `Ctrl+W` / `Alt+F4`', '`Ctrl+⌘+F` / `⌘+M` / `⌘+W` / `⌘+Q`'],
                ['**Safety**', 'LivePilot Emergency Stop', 'Double-tap `Esc`', 'Double-tap `Esc`'],
              ],
            },
          ],
        },
        {
          id: 'releases',
          title: 'Release Notes',
          lead: 'Recent feature highlights across AgentsTown releases.',
          blocks: [
            { type: 'h2', text: 'Version History' },
            {
              type: 'ul',
              items: [
                '**v0.3.24** — **[Download v0.3.24 (Windows x64 & macOS arm64/x64)](https://drive.google.com/drive/folders/1pBUeNnO3wFdYbkt_o-_Q4ajXNRRbHDR4)** — Launched **Signed Windows x64 OTA Updates over Cloudflare R2** (`https://agentstown.enixera.com/ota/windows/x64/stable/manifest.signed.json`) with Ed25519 manifest verification, SHA-256 integrity checks, atomic A/B slot swap, automatic rollback protection, and hardened PowerShell ZIP extraction (`-InputFormat None` + `stdin.end()`). Added a fail-closed **Byte-Level ASAR Integrity Gate** (`scripts/verify-asar-integrity.cjs`, `723/723` Win & `720/720` macOS `fail=0`) into local packaging and CircleCI so corrupted installers can never ship. Added **Full Windows & macOS Standard Keyboard Shortcuts** (`Copy/Paste/Cut/Undo/Redo/Select All`, Zoom, Reload, `Cmd/Ctrl+1/2/3`, `Cmd/Ctrl+Shift+/`) and **Right-Click Context Menu** across every desktop window, plus **Native macOS Auto-OTA engine** and verified CircleCI M4 Pro builds for **macOS Apple Silicon (`arm64`) & Intel (`x64`)** (`.dmg` / `.zip`) and **Linux x64** (`AppImage` / `.tar.gz`).',
                '**v0.3.23** — Added **OpenAI DOT Approval-Gated A2A Bridge** inside AgentsTown `/bot` (`เครื่องมือ ▾` → `✦ OpenAI DOT`) with strict room allowlisting, mandatory 2-step manual approval (`Draft` → `Approve & Send` / `Deny`), automatic reply polling, 1-click reply insertion into `/bot`, and JSONL audit logging, plus upgraded **Custom LLM Tool Calling** (`src/server/customLlmMiddleware.ts`) with a universal **XML + JSON `<tool_call>` parser** enabling live OpenAI `tool_calls` for local/Colab EvoBrain models (verified 4/4 live Tool Calling & GSM8K 84.0% on `EvoBrain v3`).',
                '**v0.3.22** — **Remote Streamable HTTP MCP (`/mcp`) with OAuth 2.1 + PKCE (S256)** (RFC 9728 Protected Resource Metadata, RFC 8414 Authorization Server Metadata, RFC 7591 Dynamic Client Registration, RFC 7009 Revocation, owner-gated Consent UI with project scoping, SHA-256 hashed tokens & JSONL audit log; exposes 9 read-only tools + optional owner-approved 3 canonical PATCH v2 CAS write tools `agentstown_create_task`, `agentstown_update_task` with `sourceTag` provenance guard, and `agentstown_add_task_comment` — zero delete/shell/filesystem/`run_agent` remote exposure), **Browser-Native WebMCP Site Tools (`webmcp-p1-20261224-r2`)** on authenticated `/manage/` (`document.modelContext.registerTool` for `mission_board_summary`, `mission_board_list`, `mission_board_get_task` + `#atn-webmcp-diag` badge), **Custom LLM Context Size (`contextSize`, default 32768)** + automatic `</think>` reasoning tag stripping, and **EvoBrain Dataset v3 / Colab v3–v4 Tool-Calling API** pipeline.',
                '**v0.3.21** — **Bot Continuity & Room-Switch Hardening** (Stop targets the active continuation, replies stay in the original conversation, bounded 4,000-codepoint prompt history, and non-wrapping message action buttons), **EvoBrain Micro-RL Phase 4** (redacted full prompt/reply storage up to 4k/8k chars, implicit RL auto-logging across all Harness turns, 315-pair enriched DPO dataset & EvoBrain Studio local JSONL/GGUF checker), and **Voice Pilot TH/EN Usability Upgrade** (100/100 natural TH/EN command benchmark across Computer, Browser, Office Word, YouTube Music, Scroll & UI with manual approval intact, blocked executable-extension domain spoofing like `cmd.exe`, and 601 ms median Paxa INT8 local Thai ASR benchmark).',
                '**v0.3.21 · Quick Auth** — Grok browser OAuth on `/bot` Quick Auth (`grok login --oauth`, session in `~/.grok/auth.json`; device-code is the CLI default without `--oauth`). The **Grok / xAI** API-key row stays separate. Fixed the empty model menu: selecting Grok loads `grok models` (`grok-4.7` default, `grok-4.5`, `grok-4.6`, `grok-4.7-build-fast`) and sends `grok --model`. Same grid: **Claude OAuth** (`claude auth login`), **Gemini CLI** (`gemini --skip-trust`, models from `gemini models list`), and pinned key cards for OpenRouter, DeepSeek, and Qwen.',
                '**v0.3.20** — Fixed **`ENOTDIR, not a directory`** across all packaged Desktop `.exe` runtime features (moved Enixera-DB `atn-db`, Bot Library, `ToolGateway`, Obsidian Vault Bridge, YouTube downloader, CLI `cwd`, Task Worktrees, and `EvoBrain` Auto-Skill Distiller cleanly to writable `DATA_ROOT` instead of `app.asar`), upgraded Custom LLM testing (`POST /api/custom-llm/test`) with **`🟢 OpenAI`** 1-Click preset, bare-root/full-path URL normalization, `localhost`/`127.0.0.1` + `/api/tags` + `chat/completions` probe fallbacks, and actionable `ECONNREFUSED`/`ENOTFOUND` diagnostics, plus published the **1-Click NVIDIA Nemotron 3 Nano 4B Google Colab Notebook** with built-in secret redaction.',
                '**v0.3.19** — Launched **EvoBrain Micro-RL Policy Engine** (local LinUCB Contextual Bandit on Enixera-DB, `/bot` `👍/👎` RL feedback, **`🧬 Auto-Route ON/OFF`** pre-turn model router respecting `🔒 Lock Model`, **Auto-Skill Distiller** generating reusable `SKILL.md` playbooks, and **DPO JSONL Export** + `scripts/train-evobrain-dpo.py` for 3B–4B QLoRA fine-tuning) plus **LivePilot Windows Desktop Operator** (20 Native Bot Chat Tools, live screen capture, guarded desktop actions, and **Double-`Esc` Emergency Stop** in `/manage/?view=evobrain`).',
                '**v0.3.18** — Enabled full **17-Tool Bot Chat Tool Calling** (`workspace_*`, `shell_run`, `mission_board_*`, `memory_*`, `skill_*`, `web_search`) + Live Activity Log & Changed Files Webview for **Manual Custom LLM Providers** (both OpenAI-compatible and Anthropic-compatible with bidirectional `tool_use`/`tool_result` translation), added **1-Click Provider Presets** (`DeepSeek`, `OpenRouter`, `Groq`, `Ollama`, `Anthropic`) in `/bot` Settings, and fixed **Electron Desktop OAuth & External Browser Launch** so OpenAI/Codex, Google, and GitHub OAuth open cleanly in the system browser without double-tabs.',
                '**v0.3.17** — Added **Manual Custom LLM Provider Manager** in `/bot` Settings (`⚙ ตั้งค่า` → `➕ เพิ่ม LLM Provider เอง`): register any OpenAI-compatible (`/v1/chat/completions`) or Anthropic-compatible (`/v1/messages`) endpoint (DeepSeek, OpenRouter, Together, Groq, Ollama, vLLM, Zhipu, or enterprise gateways) with live connection test & model discovery, masked secret storage in Enixera-DB (`bot_custom_llm_providers`), loopback server proxy (`/api/custom-llm/*`, zero CORS / zero plaintext key leakage), and instant selection right inside `/bot` Adapter & Model Router.',
                '**v0.3.16** — Added **1-Email-1-License Hard Activation Gate** for packaged Desktop `.exe` (`402 license_required` API block + full-screen Activation Wall), hardware **Machine-ID Seat Lock** (`403 seat_limit_reached`), online central license & revocation check (`enixera.com/api/agentstown-licenses`, 7-day offline grace), and **`✉ Allow Email (1:1)`** panel in `/admin.html` with 1-click Mint, Reset Device & Revoke.',
                '**v0.3.15** — Removed Legacy Pixel/Phaser Old World (`/?engine=legacy`, `-140 MB` `phaser` dependency and `-12,186` legacy lines) keeping AI Guild Town 3D / Tillmap (`/`), embedded 10-menu interactive walkthrough MP4 (`HTTP 206` streaming) + 100% English & Thai manuals with top-left Global Translator (`🌐 TH/EN`), synced live to GitHub Pages (`nattsukun.github.io/agentstown-docs`).',
                '**v0.3.14** — Added **Hermes-Style Official OAuth 2.1 PKCE (S256)** for Google Workspace (anti-ban, uses your own Google Cloud Client ID with auto-refresh), 6 live Google Workspace actions (Gmail, Drive, Calendar, Sheets, Docs, Slides), strict live token verification on connect, and `/api/connectors/action` server-side bridge.',
                '**v0.3.13** — Launched **Connectors Marketplace (25 connectors / 5 shelves)** in `/manage/?view=integrations`, in-chat **`🔌 Connectors`** shortcut in `/bot`, `@agentstown/bot-sdk` `bot.connectors`, unified `/bot` Timeline ↔ Run Inspector ↔ Usage/Token USD Monitor ↔ Org ROI telemetry, clickable local file pills (`📄 เปิดดู ↗`), 12 MB screenshot paste limit, and Library docs search.',
                '**v0.3.12** — Unified `/bot` Model Router & Quick Auth (connected OAuth providers appear cleanly in selector) with 6-case QA unit test suite.',
                '**v0.3.11** — Real-time Live Activity Log, Changed Files Pill + Diff/Webview Modal, zero-lag composer, loop-free Enixera-DB SSE sync, smart scroll pinning, and Clipy local visual review.',
                '**v0.3.10** — Universal **`🛡 Gate · ⚡ Eco`** Quick Modal on every topbar, LM Studio (`:1234`) gateway support, and Enixera-DB v0.4.1.',
                '**v0.3.7** — Embedded Capybara app/window icon on Windows desktop executable, fixed packaged static routing for `/bot`, `Library`, `/voice`, ERP tabs, and `/docs-site/*`, and eliminated initial Bot store 404 console noise.',
                '**v0.3.6** — Wave 4 Mission Board primary Enixera-DB storage, Obsidian Vault Memory Bridge, Library view, macOS CI workflow, and packaged Playwright bundle fix.',
                '**v0.3.4** — Integrated **Enixera-DB v0.4.0** high-speed primary data layer, automatic MCP port synchronization, visual **`⚙ MCP Plugins`** editor, and updated documentation portal.',
                '**v0.3.3** — Embedded database Studio Admin inside Manage Console.',
                '**v0.3.2** — Added Kawaii bot avatars, per-session workspace binding, A2A Swarm quality scoring, and privacy email masking in Quota Monitor.',
                '**v0.3.1** — Added automatic model quota failover and portable desktop packaging.',
                '**v0.3.0** — Windows x64 Desktop Setup installer + Thai/English voice chat.',
              ],
            },
          ],
        },
      ],
    },
  ],
};
