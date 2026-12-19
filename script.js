/* ==========================================================================
   HACKFORGE — CONTENT STORE & INTERACTIVE APPLICATION
   Pure Vanilla JavaScript · No external dependencies · file:// safe
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     ICONS (minimal inline SVGs — zero CDN dependency)
     ------------------------------------------------------------------------ */
  const ICONS = {
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    chevron: `<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    chevronSm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>`,
    git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M18 9a6 6 0 0 1-6 6H9"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4M6.5 10v1.5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V10M12 13.5V14"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  };

  /* ------------------------------------------------------------------------
     STRUCTURED KNOWLEDGE BASE
     ------------------------------------------------------------------------ */
  const DATA = {
    quickAccess: [
      { target: 'prompts', icon: 'spark', badge: '14 Prompts', badgeClass: 'badge-neutral', title: 'AI Prompt Library', desc: 'Reusable prompts for architecture, coding, integration, debugging, testing, and pitch prep.' },
      { target: 'git', icon: 'git', badge: '10 Guides', badgeClass: 'badge-neutral', title: 'Git & GitHub Guide', desc: 'Branching, PRs, merge conflict recovery, .gitignore, and environment variable safety.' },
      { target: 'masterclass', icon: 'book', badge: '10 Concepts', badgeClass: 'badge-neutral', title: 'Development Masterclass', desc: 'Frontend, backend, APIs, HTTP, JSON, databases, CRUD, auth, AI APIs, and context.' },
      { target: 'integration', icon: 'layers', badge: 'Architecture', badgeClass: 'badge-neutral', title: 'Code Integration Guide', desc: 'Interactive data-flow diagram, API contracts, folder ownership, and testing checklist.' },
      { target: 'troubleshooting', icon: 'wrench', badge: '8 Playbooks', badgeClass: 'badge-neutral', title: 'Troubleshooting Centre', desc: 'Fast fixes for CORS, 404/500 errors, failed fetches, imports, env keys, and deploys.' },
      { target: 'workflow', icon: 'users', badge: '3-Day Strategy', badgeClass: 'badge-neutral', title: 'Team Workflow', desc: 'Role split, parallel dev rules, standup template, checkpoints, and day-by-day plan.' }
    ],

    roadmap: [
      { id: 'road-1', title: 'Create one shared GitHub repository & invite all 3 members', sub: 'Add a starter .gitignore, README.md, and folder layout before coding.' },
      { id: 'road-2', title: 'Install & verify runtimes on all laptops', sub: 'Git, VS Code, Node.js and/or Python, plus Postman or Thunder Client.' },
      { id: 'road-3', title: 'Agree on your tech stack and folder ownership', sub: 'Keep it familiar: frontend/, backend/, ai_module/ (one lead per folder).' },
      { id: 'road-4', title: 'Set up API keys & .env.example safely', sub: 'Confirm each member can run a local test call without committing secrets.' },
      { id: 'road-5', title: 'Draft a 1-page API contract before coding', sub: 'Lock request JSON, response JSON, and error format on Day 1.' },
      { id: 'road-6', title: 'Prepare 5 realistic test cases for the demo', sub: 'Mix safe, suspicious, malformed, and edge-case inputs to verify honesty.' },
      { id: 'road-7', title: 'Back up a working demo video & screenshots', sub: 'Record a 60-second fallback clip before final submission just in case.' }
    ],

    principles: [
      { num: '01', title: 'Ship a thin vertical slice first', desc: 'Connect one ugly button → one real API route → one real response before building extra screens.' },
      { num: '02', title: 'Contract before code', desc: 'Write down request and response JSON first so Frontend, Backend, and AI never wait on each other.' },
      { num: '03', title: 'Small commits, frequent pulls', desc: 'Commit working pieces every 30–60 minutes on feature branches. Never code silently for 6 hours.' },
      { num: '04', title: 'Verify every AI-generated change', desc: 'AI can hallucinate packages, skip validation, or weaken security. Read diffs and test every path.' },
      { num: '05', title: 'Protect digital trust & secrets', desc: 'Never expose API keys in frontend JS, validate user inputs, and state confidence limits honestly.' }
    ],

    roles: [
      {
        accent: 'blue',
        tag: 'Member A',
        tagClass: 'badge-neutral',
        title: 'Frontend & UX Lead',
        subtitle: 'User interface, API calls, demo polish',
        points: [
          'Builds responsive screens, forms, states (loading, empty, error), and result views.',
          'Calls agreed API endpoints using mock JSON first, then live backend URL.',
          'Handles pitch deck visuals, demo flow, and user-facing clarity.',
          'Never places secret API keys inside browser JavaScript.'
        ],
        backup: 'Backup helper: Member B (routing & request debugging)'
      },
      {
        accent: 'purple',
        tag: 'Member B',
        tagClass: 'badge-neutral',
        title: 'Backend & Integration Lead',
        subtitle: 'API server, validation, CORS, deployment',
        points: [
          'Builds REST endpoints (e.g., GET /api/health, POST /api/analyze) and CORS setup.',
          'Validates inputs, handles errors cleanly, and connects optional database/logs.',
          'Owns .env configuration, server deployment, and final PR integration checks.',
          'Reviews pull requests to keep contracts consistent across branches.'
        ],
        backup: 'Backup helper: Member C (JSON schema & data parsing)'
      },
      {
        accent: 'emerald',
        tag: 'Member C',
        tagClass: 'badge-neutral',
        title: 'AI & Security Logic Lead',
        subtitle: 'Heuristics, LLM prompts, evaluation',
        points: [
          'Builds the isolated AI/analysis module returning strict structured JSON.',
          'Combines deterministic checks (rules/heuristics) with AI explanations safely.',
          'Documents limitations, prevents prompt injection risks, and runs test cases.',
          'Curates realistic sample inputs and verifies outputs are not fabricated.'
        ],
        backup: 'Backup helper: Member A (UX wording & explanation clarity)'
      }
    ],

    prompts: [
      {
        id: 'prompt-analysis',
        category: 'Planning',
        name: '1. Problem Statement Analysis',
        purpose: 'Break down the hackathon brief into concrete user pain points, scope boundaries, and security/trust constraints.',
        when: 'Day 1, first hour — right after reading the Space Stone challenge statement.',
        prompt: `Act as a senior software architect and cybersecurity mentor helping a 3-student CSE team in a 3-day hackathon under the theme "Space Stone: Cybersecurity & Digital Trust".

Project / Challenge: [PROJECT NAME]
Problem Statement: [PROBLEM STATEMENT]

Please analyze this problem and give us:
1. Core user problem in 2 plain-English sentences.
2. Primary target user and one realistic usage scenario.
3. 3 must-have MVP features that prove value within the first two days.
4. 3 out-of-scope features we should intentionally skip to avoid overbuilding.
5. Key cybersecurity, privacy, and digital trust risks to handle carefully (including false positives/negatives).
6. Concrete questions we should resolve before writing code.

Be realistic. Do not suggest enterprise-grade tools or claim guaranteed threat detection.`
      },
      {
        id: 'prompt-eval',
        category: 'Planning',
        name: '2. Solution Evaluation',
        purpose: 'Stress-test two or three hackathon ideas objectively against feasibility, impact, and 3-day build risk.',
        when: 'When your team is debating between ideas and needs an unbiased tie-breaker.',
        prompt: `We are a 3-member CSE team with 3 days for a Cybersecurity & Digital Trust hackathon.

Compare these candidate solutions honestly:
Option A: [OPTION A SUMMARY]
Option B: [OPTION B SUMMARY]
Option C (optional): [OPTION C SUMMARY]

Our team's strongest skills: [TECH STACK]

Score each option from 1 to 5 on:
- Clarity of user problem
- Technical feasibility in 3 days
- Live demo reliability (low chance of breaking on stage)
- Responsible cybersecurity / digital trust value
- Clear distinction from generic wrapper apps

Recommend ONE option with the biggest risks we must de-risk on Day 1, plus a minimal fallback plan if the AI/API part misbehaves.`
      },
      {
        id: 'prompt-arch',
        category: 'Planning',
        name: '3. System Architecture',
        purpose: 'Design a minimal, modular 3-part architecture with clean folder structure and an agreed API contract.',
        when: 'Day 1, Hour 1–4, before members split into separate GitHub branches.',
        prompt: `Design a clean, hackathon-ready MVP architecture for [PROJECT NAME].

Problem Statement: [PROBLEM STATEMENT]
Planned Tech Stack: [TECH STACK]
Core Feature: [FEATURE]
Team Size: 3 developers (Member A: Frontend, Member B: Backend API, Member C: AI/Analysis Module)

Provide:
1. Minimal folder structure separating frontend/, backend/, and ai_module/ so merge conflicts stay near zero.
2. Exact data flow from user input to displayed result (numbered steps).
3. One concrete API contract for [ENDPOINT]: request JSON, success response JSON, and error response JSON.
4. Which variables belong in .env (and confirm zero secrets touch frontend code).
5. The thinnest end-to-end "vertical slice" we should finish by the end of Day 1.`
      },
      {
        id: 'prompt-frontend',
        category: 'Build',
        name: '4. Frontend Development',
        purpose: 'Generate clean, accessible, responsive UI code with loading, empty, success, and error states.',
        when: 'Building or polishing screens, forms, or API fetch calls in Member A’s branch.',
        prompt: `Act as a senior frontend developer. Build the [FEATURE] UI for [PROJECT NAME].

Tech Stack: [TECH STACK]
API Endpoint: [ENDPOINT]
Expected Request JSON:
[PASTE REQUEST JSON]

Expected Response JSON:
[PASTE RESPONSE JSON]

Requirements:
- Clean, responsive layout that works on laptop and mobile screens.
- Clear states: idle/empty, loading indicator, success result display, and friendly error message.
- Basic client-side input validation (empty input, overly long input).
- Use a single configurable API_BASE_URL constant so we can swap localhost for our deployed URL easily.
- Include a temporary USE_MOCK_DATA toggle with realistic sample data so I can test before the backend is ready.
- Keep HTML/CSS/JS modular and beginner-friendly. Explain every file you generate.`
      },
      {
        id: 'prompt-backend',
        category: 'Build',
        name: '5. Backend Development',
        purpose: 'Create a clean, validated REST endpoint with proper CORS, status codes, and safe error handling.',
        when: 'Implementing API routes in FastAPI, Flask, or Node/Express in Member B’s branch.',
        prompt: `Act as a senior backend engineer. Implement [ENDPOINT] for [PROJECT NAME].

Tech Stack: [TECH STACK]
Expected Request JSON:
[PASTE REQUEST JSON]

Expected Response JSON:
[PASTE RESPONSE JSON]

Requirements:
1. Validate incoming payload fields and return HTTP 400 with a clear JSON error envelope on bad input.
2. Add a GET /api/health endpoint returning { "status": "ok" }.
3. Configure CORS explicitly for our frontend dev origin (read allowed origins from an environment variable).
4. Load secrets/API keys from environment variables (.env) — never hardcode them.
5. Call a clean placeholder/service function in ai_module/ so Member C can plug in their real logic easily.
6. Avoid exposing raw stack traces in API error responses.
7. Give me one curl command to test this endpoint locally.`
      },
      {
        id: 'prompt-ai',
        category: 'Build',
        name: '6. AI Integration',
        purpose: 'Wrap an LLM or AI API safely with strict JSON output parsing, timeouts, and heuristic fallbacks.',
        when: 'Building Member C’s analysis module that connects heuristics with an AI API.',
        prompt: `Help me implement an isolated AI processing module for [PROJECT NAME].

Task / Feature: [FEATURE]
Tech Stack / SDK: [TECH STACK]
Input format: [DESCRIBE INPUT]
Required output JSON schema:
[PASTE OUTPUT JSON SCHEMA]

Requirements:
- Keep all AI logic in one standalone function so the backend calls it with a single import.
- Instruct the model to treat user-provided content as untrusted data (defend against basic prompt injection).
- Enforce a request timeout and safely parse JSON output even if the model wraps it in markdown fences.
- If the AI API fails, rate-limits, or returns invalid JSON, return a structured fallback response flagged with "analysis_source": "fallback" instead of crashing.
- Never claim 100% accuracy — include a concise limitations/confidence field.
- Show where the API key is read from environment variables.`
      },
      {
        id: 'prompt-inspect',
        category: 'Context',
        name: '7. Codebase Inspection',
        purpose: 'Get a fast, accurate mental map of unfamiliar teammate code before editing or integrating it.',
        when: 'Right after pulling a teammate’s branch or joining a module you didn’t write.',
        prompt: `I just pulled a teammate's code for [PROJECT NAME]. Please inspect the files below and explain them to a CSE student without making any edits yet.

Files / Folder Tree:
[PASTE FILE TREE AND RELEVANT CODE]

Give me:
1. Plain-English summary of what each file does.
2. Exact entry point and how data flows between files.
3. All environment variables, ports, and external packages required to run this locally.
4. Any obvious bugs, hardcoded localhost URLs, or security issues (e.g., exposed secrets, missing validation).
5. Which 1–2 files I should touch to safely implement [FEATURE].`
      },
      {
        id: 'prompt-context',
        category: 'Context',
        name: '8. Context Engineering',
        purpose: 'Create a compact, reusable project context brief you can paste at the start of any AI chat.',
        when: 'Whenever starting a new AI session so suggestions match your real stack and contracts.',
        prompt: `Help me write a concise, accurate "PROJECT CONTEXT CARD" (under 25 lines) that our 3-person team can paste into any new AI chat so we get consistent code.

Project Name: [PROJECT NAME]
Problem Statement: [PROBLEM STATEMENT]
Tech Stack: [TECH STACK]
Folder Structure: [PASTE FOLDER TREE]
Key Endpoint(s): [ENDPOINT]
Coding Rules:
- Keep changes minimal and scoped to the requested file.
- Do not add paid dependencies or rename agreed JSON keys.
- Never hardcode secrets or claim AI results are guaranteed to be correct.

Output the final card inside a single code block so we can save it in README.md or pin it in team chat.`
      },
      {
        id: 'prompt-integrate',
        category: 'Integration',
        name: '9. Code Integration',
        purpose: 'Spot mismatches between Frontend fetch calls, Backend routes, and AI module return shapes.',
        when: 'Merging branches together or connecting live Frontend → Backend → AI for the first time.',
        prompt: `Act as an integration engineer connecting three independently built modules for [PROJECT NAME].

Endpoint: [ENDPOINT]

Frontend request code:
[PASTE FRONTEND FETCH CODE]

Backend route code:
[PASTE BACKEND ROUTE CODE]

AI module return output:
[PASTE AI FUNCTION SIGNATURE / SAMPLE OUTPUT]

Check carefully and report:
1. Every key-name, data-type, URL path, HTTP method, or port mismatch.
2. Missing CORS headers, Content-Type headers, or error-status handling.
3. The smallest possible diff to align all three modules WITHOUT rewriting working logic.
4. Two quick verification tests (one happy path, one bad input).`
      },
      {
        id: 'prompt-debug',
        category: 'Integration',
        name: '10. Debugging',
        purpose: 'Diagnose bugs systematically from exact errors instead of randomly changing lines.',
        when: 'You hit a bug or crash and have the exact error message or stack trace.',
        prompt: `Help me debug an issue in [PROJECT NAME] using [TECH STACK].

What I tried to do: [DESCRIBE ACTION]
Expected behavior: [EXPECTED RESULT]
Actual behavior / Error Message:
[ERROR MESSAGE]

Relevant code snippet:
[PASTE SMALLEST RELEVANT CODE]

Please:
1. Explain the most likely root cause in simple language.
2. List the top 2 checks to confirm the cause before editing code.
3. Give the minimal fix with exact changed lines.
4. Tell me how to verify the bug is completely fixed.`
      },
      {
        id: 'prompt-review',
        category: 'Quality',
        name: '11. Code Review',
        purpose: 'Run a fast pre-PR sanity check for bugs, hardcoded secrets, missing error handling, and over-engineering.',
        when: 'Before opening or approving a GitHub Pull Request into main.',
        prompt: `Review this pull request diff for [PROJECT NAME] ([TECH STACK]).

Changed code / diff:
[PASTE GIT DIFF OR FILE]

Check ONLY for high-value issues relevant to a 3-day Cybersecurity & Digital Trust hackathon:
1. Bugs, unhandled exceptions, or broken edge cases (empty/null/malformed input).
2. Security basics: leaked API keys, injection risks, unvalidated URLs/inputs, overly permissive CORS in prod notes.
3. Contract breaks: renamed JSON keys or changed HTTP status codes.
4. Unnecessary complexity we can simplify.

Rank findings as: Must Fix Now / Nice to Fix / Looks Good. Keep feedback concise and actionable.`
      },
      {
        id: 'prompt-testing',
        category: 'Quality',
        name: '12. Testing',
        purpose: 'Generate a pragmatic test checklist covering happy paths, invalid inputs, and graceful failures.',
        when: 'Day 2 evening to Day 3 morning (Hour 40–56), right after core integration works and before feature freeze.',
        prompt: `Create a practical, fast-to-run test plan for [PROJECT NAME] focused on [FEATURE] and [ENDPOINT].

Tech Stack: [TECH STACK]
What the app accepts: [DESCRIBE INPUTS]

Include:
1. 3 happy-path test cases with realistic sample inputs and expected outputs.
2. 4 edge/negative cases (empty input, oversized input, invalid format, unexpected characters).
3. 2 failure-mode tests (backend stopped, AI API timeout/invalid response).
4. Optional: a small starter script (pytest or curl commands) to run these checks in under 2 minutes.

Avoid overly academic test pyramids — focus on preventing live demo crashes.`
      },
      {
        id: 'prompt-docs',
        category: 'Pitch',
        name: '13. Documentation',
        purpose: 'Write a clear, judge-friendly README.md with setup steps, architecture, and honest limitations.',
        when: 'Day 3, Hour 60–66, after your final feature merge and feature freeze.',
        prompt: `Write a clean, concise README.md for our hackathon project [PROJECT NAME].

Theme: Space Stone — Cybersecurity & Digital Trust
Problem Statement: [PROBLEM STATEMENT]
Tech Stack: [TECH STACK]
Key Features Implemented: [LIST ONLY FEATURES THAT ACTUALLY WORK]
Key Endpoint: [ENDPOINT]

Include these sections:
1. One-line tagline & problem solved.
2. How it works (short text architecture flow).
3. Tech stack & folder structure.
4. Exact local setup steps (clone, install, copy .env.example, run backend & frontend).
5. Security & trust notes (env var safety, no guaranteed AI claims, known limitations).
6. Future improvements (clearly marked as "Not yet implemented").`
      },
      {
        id: 'prompt-pitch',
        category: 'Pitch',
        name: '14. Presentation Preparation',
        purpose: 'Structure a crisp 3–5 minute demo script and prepare honest answers for judge Q&A.',
        when: 'Day 3, Hour 62–72, after freezing code so your whole team practices the story.',
        prompt: `Help our 3-member CSE team prepare a crisp 4-minute pitch for [PROJECT NAME] under Space Stone: Cybersecurity & Digital Trust.

Problem Statement: [PROBLEM STATEMENT]
What actually works in our live demo: [FEATURE]
Tech Stack: [TECH STACK]

Give us:
1. A timed 4-minute presentation outline (Hook → Problem → Live Demo → Architecture → Impact & Limits → Next Steps) split across 3 speakers.
2. A safe live-demo sequence (including what to do if Wi-Fi or an API drops).
3. 5 tough judge questions (architecture, security limitations, false positives, privacy, scalability) with concise, honest answers that never overclaim.`
      }
    ],

    gitLoop: [
      { step: '1', title: 'Sync main', cmd: 'git pull origin main' },
      { step: '2', title: 'Branch', cmd: 'git checkout -b feat/x' },
      { step: '3', title: 'Code & Check', cmd: 'git status' },
      { step: '4', title: 'Stage & Commit', cmd: 'git commit -m "..."' },
      { step: '5', title: 'Push branch', cmd: 'git push -u origin ...' },
      { step: '6', title: 'Open PR', cmd: 'Review → Merge' }
    ],

    gitTopics: [
      {
        id: 'git-vs-github',
        tag: 'Basics',
        title: 'Git vs GitHub',
        subtitle: 'Understand the tool on your laptop vs the collaboration platform online.',
        body: `<strong>Git</strong> is the version-control program installed on your laptop. It tracks every saved snapshot (commit) of your code locally—even without internet.<br><br><strong>GitHub</strong> is the cloud hosting website where your team stores a shared copy of that Git history, opens Pull Requests, reviews code, and connects branches together.`,
        commandsLabel: 'Verify Git is installed & set your identity',
        commands: `git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"`
      },
      {
        id: 'git-repo',
        tag: 'Basics',
        title: 'Repository (Repo)',
        subtitle: 'The single shared project folder tracked by Git.',
        body: `A <strong>repository</strong> holds your project files plus a hidden <code>.git/</code> folder containing the complete history of changes. For a 3-member hackathon team, use <strong>one monorepo</strong> (<code>frontend/</code>, <code>backend/</code>, <code>ai_module/</code>) so everyone shares one README, one API contract, and one commit history.`,
        commandsLabel: 'Initialize a new repo (only if not creating on GitHub first)',
        commands: `git init
git branch -M main
git remote add origin https://github.com/YOUR-ORG/hackforge-project.git`
      },
      {
        id: 'git-clone',
        tag: 'Setup',
        title: 'Clone',
        subtitle: 'Download the shared GitHub repository to your laptop once.',
        body: `You only run <code>git clone</code> <strong>once per laptop</strong> at the start of the hackathon. It downloads all files, history, and links your local folder to GitHub (automatically named <code>origin</code>). After cloning, use <code>git pull</code> to fetch teammate updates.`,
        commandsLabel: 'Clone & enter your project folder',
        commands: `git clone https://github.com/YOUR-ORG/hackforge-project.git
cd hackforge-project
git status`
      },
      {
        id: 'git-commit',
        tag: 'Daily',
        title: 'Commit',
        subtitle: 'Save a named checkpoint of your working code.',
        body: `A <strong>commit</strong> is like a video-game save point. Always check <code>git status</code> first so you never accidentally stage <code>.env</code>, <code>node_modules/</code>, or broken temp files. Write clear messages like <code>feat: add URL validation</code> or <code>fix: enable CORS for localhost</code>.`,
        commandsLabel: 'Inspect, stage carefully, and commit',
        commands: `git status
git diff
git add frontend/app.js frontend/style.css
git commit -m "feat: add loading and error states to analyzer UI"`
      },
      {
        id: 'git-push-pull',
        tag: 'Daily',
        title: 'Push and Pull',
        subtitle: 'Upload your commits to GitHub and download your teammates’ commits.',
        body: `<code>git pull</code> fetches the latest changes from GitHub and merges them into your current branch—always do this before starting new work. <code>git push</code> uploads your local commits to GitHub so teammates can review or pull them. Never run <code>git push --force</code> on <code>main</code>.`,
        commandsLabel: 'Pull latest main & push your branch',
        commands: `git checkout main
git pull origin main
git push -u origin feat/frontend-ui`
      },
      {
        id: 'git-branching',
        tag: 'Team',
        title: 'Branching',
        subtitle: 'Develop features safely without breaking your team’s working demo.',
        body: `Think of <code>main</code> as your team’s <strong>always-working demo branch</strong>. Each member creates a short-lived feature branch for their task (e.g., <code>feat/frontend-ui</code>, <code>feat/api-analyze</code>, <code>feat/ai-module</code>). If someone breaks their branch, <code>main</code> stays intact.`,
        commandsLabel: 'Create, list, and switch branches',
        commands: `git branch -a
git checkout -b feat/api-analyze
git switch main`
      },
      {
        id: 'git-pr',
        tag: 'Team',
        title: 'Pull Requests (PRs)',
        subtitle: 'Review and test code before merging it into main.',
        body: `When your feature works locally, push your branch and click <strong>Compare &amp; pull request</strong> on GitHub. A PR shows the exact changed lines so another teammate can quickly check: <em>Does it break the API contract? Are any secrets committed? Does it run?</em> Keep PRs small so merging takes 2 minutes instead of 20.`,
        commandsLabel: 'Update your branch before merging a PR',
        commands: `git fetch origin
git merge origin/main
git push`
      },
      {
        id: 'git-conflicts',
        tag: 'Recovery',
        title: 'Merge Conflicts',
        subtitle: 'Resolve overlapping edits cleanly without deleting teammate code.',
        body: `A merge conflict happens when two people edit the <strong>same lines</strong> of the same file. Git pauses and inserts markers: <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> (your code), <code>=======</code> (divider), and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; origin/main</code> (their code). Talk to the teammate, keep the right logic, remove ALL three marker lines, test the file, then commit.`,
        commandsLabel: 'Locate conflicts, mark resolved, and complete merge',
        commands: `git status
# Open conflicted files, remove <<<<<<<, =======, >>>>>>> markers, and save
git add path/to/resolved-file
git commit -m "chore: resolve merge conflict in api contract"
# To cancel an in-progress merge safely instead:
git merge --abort`
      },
      {
        id: 'git-gitignore',
        tag: 'Safety',
        title: '.gitignore',
        subtitle: 'Tell Git which heavy or secret files to never track.',
        body: `A <code>.gitignore</code> file keeps junk folders (<code>node_modules/</code>, <code>venv/</code>, <code>__pycache__/</code>) and secret files (<code>.env</code>) out of GitHub. Create it <strong>before your first commit</strong>. If you already committed a secret, simply adding it to <code>.gitignore</code> does NOT remove it—you must untrack it and rotate/regenerate the leaked API key immediately.`,
        commandsLabel: 'Untrack an accidentally staged .env (and rotate the key!)',
        commands: `git rm --cached .env
echo ".env" >> .gitignore
git commit -m "security: remove tracked .env file"`
      },
      {
        id: 'git-env',
        tag: 'Safety',
        title: 'Environment Variables',
        subtitle: 'Store API keys and config outside source code.',
        body: `Environment variables store values that change per laptop or contain secrets (like <code>AI_API_KEY</code>, <code>ALLOWED_ORIGINS</code>, <code>PORT</code>). Keep real values inside your local <code>.env</code> file (gitignored), and commit a blank <code>.env.example</code> file so teammates know which variables to set. On deployment platforms (Render, Railway, Vercel), enter those same keys inside the dashboard settings.`,
        commandsLabel: 'Copy template locally (PowerShell / Bash)',
        commands: `# Bash / macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env`
      }
    ],

    gitignoreTemplate: `# Environment & secrets
.env
.env.local
.env.*.local
*.pem
*.key

# Node / JS
node_modules/
dist/
build/
.vite/

# Python
venv/
.venv/
__pycache__/
*.pyc
.pytest_cache/

# OS & Editors
.DS_Store
Thumbs.db
.vscode/
.idea/
*.log`,

    envTemplate: `# Copy this file to .env and fill in real values locally.
# NEVER commit your actual .env file to GitHub.

# Server config
PORT=8000
ALLOWED_ORIGINS=http://localhost:5500,http://localhost:5173

# AI provider key (backend only — never expose in frontend JS)
AI_API_KEY=your_api_key_here
AI_MODEL=your_chosen_model_name

# Optional storage
DATABASE_URL=sqlite:///./hackforge.db`,

    masterclass: [
      {
        id: 'mc-frontend',
        category: 'Architecture',
        title: 'Frontend',
        subtitle: 'Everything the user sees and interacts with in the browser.',
        concept: 'The client-side interface built with HTML (structure), CSS (visual layout & styling), and JavaScript (interactivity & API requests). It runs directly inside the user’s web browser.',
        why: 'Users shouldn’t have to send raw curl requests or read terminal logs. The frontend turns technical logic into clear buttons, feedback states, and understandable results.',
        example: 'An input box where a user pastes a suspicious URL, clicks "Check Risk", sees a loading spinner, and gets a color-coded explanation card.',
        hackathon: 'Member A owns this. Build it with mock JSON first so the UI looks polished even before the backend is finished, and never put secret API keys inside frontend JS.'
      },
      {
        id: 'mc-backend',
        category: 'Architecture',
        title: 'Backend',
        subtitle: 'The server program that validates requests, runs logic, and protects secrets.',
        concept: 'A program running on a server (e.g., Python FastAPI/Flask or Node.js Express) that listens on a port, receives requests from the frontend, runs business logic, and returns structured responses.',
        why: 'Browsers are untrusted environments—anyone can open DevTools and read frontend code. The backend hides API keys, enforces validation rules, and coordinates AI or database calls safely.',
        example: 'A FastAPI route listening at POST http://localhost:8000/api/analyze that rejects empty input, calls the AI module, and returns a clean JSON summary.',
        hackathon: 'Member B owns this. Ship GET /api/health early on Day 1 so your team can instantly confirm the server is alive during integration and deployment.'
      },
      {
        id: 'mc-apis',
        category: 'Communication',
        title: 'APIs (Application Programming Interfaces)',
        subtitle: 'The agreed contract that lets separate software pieces talk.',
        concept: 'An API is a clearly defined menu of URLs (endpoints) and data rules allowing one program (like your Frontend) to ask another program (like your Backend or an AI service) to do work.',
        why: 'Decoupling means your Frontend doesn’t need to know how Python or the AI model works internally—it only needs to send the agreed request and read the agreed response.',
        example: 'Like a restaurant menu: the customer (Frontend) orders item #4 (POST /api/analyze) and receives the plated dish (JSON risk report) without entering the kitchen (Backend/AI).',
        hackathon: 'Write your API contract on Day 1 so all three members can work in parallel and connect cleanly without surprises.'
      },
      {
        id: 'mc-http',
        category: 'Communication',
        title: 'HTTP Methods & Status Codes',
        subtitle: 'Standard verbs describing what action to take and how it turned out.',
        concept: 'HTTP methods express intent: GET (fetch data), POST (create/process data), PUT/PATCH (update data), DELETE (remove data). Status codes summarize the outcome: 2xx (OK), 4xx (client/input error), 5xx (server crash).',
        why: 'Standardized verbs and codes let browsers, API clients, and teammates instantly understand whether an endpoint succeeded, rejected bad input, or broke internally.',
        example: 'GET /api/history returns 200 OK; POST /api/analyze with an empty URL returns 400 Bad Request; an uncaught exception on the server returns 500 Internal Server Error.',
        hackathon: 'When debugging, always read the exact HTTP status code in DevTools Network tab first—404 means wrong URL, 400 means bad payload, 500 means check backend terminal logs.'
      },
      {
        id: 'mc-json',
        category: 'Communication',
        title: 'JSON (JavaScript Object Notation)',
        subtitle: 'The lightweight text format APIs use to exchange structured data.',
        concept: 'A human-readable format made of key-value pairs { "key": "value" }, lists [ ], strings, numbers, booleans, and null. Every major language (JavaScript, Python, Java, Go) parses JSON natively.',
        why: 'Frontend JavaScript and a Python/Node backend can’t directly share in-memory objects. JSON converts structured data into plain text that travels cleanly over HTTP.',
        example: '{ "risk_level": "medium", "score": 62, "signals": ["Missing HTTPS"], "is_definitive": false }',
        hackathon: 'Watch out for exact key spelling and quotes (JSON requires double quotes ""). One typo like "riskLevel" vs "risk_level" will render undefined in the UI.'
      },
      {
        id: 'mc-db',
        category: 'Data',
        title: 'Databases',
        subtitle: 'Persistent storage that survives server restarts.',
        concept: 'Organized software designed to save, query, and update data reliably on disk. Relational DBs (SQLite, PostgreSQL) use structured tables; Document DBs (MongoDB, Firestore) store JSON-like documents.',
        why: 'Variables in RAM disappear every time your server restarts or redeploys. A database preserves scan logs, saved items, or user reports across sessions.',
        example: 'An SQLite table called scans with columns: id, input_summary, risk_level, created_at.',
        hackathon: 'Only add a database if your hackathon MVP genuinely needs persistence! For a 3-day demo, SQLite or a lightweight hosted DB (e.g., Supabase) beats complex multi-container setups.'
      },
      {
        id: 'mc-crud',
        category: 'Data',
        title: 'CRUD Operations',
        subtitle: 'The four foundational actions behind almost every data feature.',
        concept: 'CRUD stands for Create (POST), Read (GET), Update (PUT/PATCH), and Delete (DELETE). It maps user actions directly to HTTP methods and database queries.',
        why: 'Breaking a feature into C-R-U-D stops teams from missing key API routes or forgetting how records are viewed and cleaned up.',
        example: 'A security incident log lets users Create a report (POST /api/reports), Read the list (GET /api/reports), Update its status (PATCH /api/reports/12), and Delete a test entry (DELETE /api/reports/12).',
        hackathon: 'For most 3-day prototypes, Create + Read is enough to prove the core concept cleanly. Add Update/Delete only after the main flow is rock solid.'
      },
      {
        id: 'mc-auth',
        category: 'Security',
        title: 'Authentication vs Authorization',
        subtitle: 'Proving who you are vs checking what you are allowed to do.',
        concept: 'Authentication verifies identity (e.g., login with password hash, OAuth, or JWT session token). Authorization checks permissions (e.g., can this user delete another user’s report?).',
        why: 'In cybersecurity and digital trust apps, protecting user-owned records and admin actions prevents unauthorized access and data leaks.',
        example: 'Showing your student ID card at the gate is Authentication; only committee members entering the judge room is Authorization.',
        hackathon: 'Warning: Building custom login/auth from scratch eats 4–6 hours. Unless the problem statement explicitly requires accounts, skip auth for the MVP or use a managed starter carefully—never store plain-text passwords.'
      },
      {
        id: 'mc-ai-api',
        category: 'AI',
        title: 'AI API Integration',
        subtitle: 'Sending structured prompts from your backend to a hosted model safely.',
        concept: 'Instead of training a model from scratch, your backend sends an HTTP request containing system instructions, user data, and an API key to a model provider, then parses the returned text or JSON.',
        why: 'Hosted models let student teams add summarization, classification, and plain-English explanations in hours rather than weeks.',
        example: 'Your backend sends suspicious email text + heuristic flags to an LLM API asking for a structured JSON explanation of red flags the user should double-check.',
        hackathon: 'Always call AI APIs from the backend (never browser JS), enforce timeouts, handle rate limits gracefully, and never present AI guesses as guaranteed truth.'
      },
      {
        id: 'mc-context',
        category: 'AI',
        title: 'Context Engineering',
        subtitle: 'Giving AI the exact right facts, rules, and constraints—nothing bloated.',
        concept: 'The practice of intentionally curating what information goes into a model’s prompt: role, task, exact schema, constraints, file snippets, and examples—while trimming irrelevant noise.',
        why: 'Vague prompts produce vague or broken code. Dumping 10 huge files hides the bug and wastes tokens; targeted context yields accurate, modular answers.',
        example: 'Instead of saying "fix my API", paste your 1-paragraph Project Context Card, the exact route snippet, the exact error message, and the expected JSON shape.',
        hackathon: 'Use Prompt #8 (Context Engineering) on Day 1 to pin a 20-line context card in team chat so all three developers get consistent AI outputs.'
      }
    ],

    archNodes: {
      frontend: {
        title: '01 · Frontend UI (Member A)',
        desc: 'Captures user input, prevents obvious empty submissions, displays a loading indicator while waiting, renders structured risk/trust feedback clearly, and shows friendly errors if the backend is unreachable.',
        owner: 'Member A (folder: frontend/)',
        input: 'User action (URL, text snippet, or log entry)',
        output: 'HTTP POST JSON to API_BASE_URL + /api/analyze',
        checks: 'Works with mock JSON toggle? No API keys in JS? Responsive on mobile & laptop?'
      },
      backend: {
        title: '02 · Backend REST API (Member B)',
        desc: 'The central coordinator. Enables CORS for your frontend origin, validates request shape, enforces payload size limits, reads API keys from .env, invokes Member C’s analysis function, and returns clean HTTP status codes.',
        owner: 'Member B (folder: backend/)',
        input: 'HTTP request from Frontend (application/json)',
        output: 'HTTP 200 JSON result or 400/500 safe error envelope',
        checks: 'GET /api/health returns 200? Bad input returns 400? Raw stack traces hidden?'
      },
      ai: {
        title: '03 · AI Processing Module (Member C)',
        desc: 'Self-contained analysis pipeline. Runs fast deterministic checks first (e.g., URL format, suspicious keywords, HTTPS check), optionally asks an AI API to explain findings in plain English, and falls back safely if the API fails.',
        owner: 'Member C (folder: ai_module/)',
        input: 'Validated plain string/dict from Backend',
        output: 'Strict Python dict / JS object matching agreed contract',
        checks: 'Returns valid JSON even if LLM wraps markdown? Timeout set? Honest disclaimer included?'
      },
      storage: {
        title: '04 · Database / Storage (Optional)',
        desc: 'Stores sanitized metadata of recent analyses (timestamp, input summary, risk level) if your demo needs history or trend views. Avoid storing sensitive raw passwords, tokens, or personal data.',
        owner: 'Member B (configured via DATABASE_URL)',
        input: 'Sanitized analysis record object',
        output: 'Saved record ID & recent history list',
        checks: 'Does the demo still work if DB is empty? Sensitive raw inputs redacted before saving?'
      }
    },

    apiContracts: [
      {
        title: 'Request · POST /api/analyze',
        badge: 'Frontend → Backend',
        badgeClass: 'badge-neutral',
        code: `{
  "input_type": "url",
  "content": "https://example-login-check.invalid/verify",
  "client_timestamp": "2026-12-19T10:30:00Z"
}`
      },
      {
        title: 'Success Response · 200 OK',
        badge: 'Backend → Frontend',
        badgeClass: 'badge-neutral',
        code: `{
  "request_id": "req_8f21a9",
  "risk_level": "medium",
  "score": 64,
  "signals": [
    "Unfamiliar domain pattern resembling a login lure",
    "Urgent verification wording in path"
  ],
  "explanation": "Treat this link cautiously and verify the sender directly.",
  "analysis_source": "heuristics+ai",
  "disclaimer": "Automated check only; not a guarantee of safety."
}`
      },
      {
        title: 'Error Response · 400 / 500',
        badge: 'Consistent Error Shape',
        badgeClass: 'badge-rose',
        code: `{
  "error": {
    "code": "INVALID_INPUT",
    "message": "Please enter a non-empty URL or message under 2,000 characters."
  },
  "request_id": "req_8f21b0"
}`
      },
      {
        title: 'Health Check · GET /api/health',
        badge: 'Quick Alive Test',
        badgeClass: 'badge-neutral',
        code: `{
  "status": "ok",
  "service": "hackforge-api",
  "version": "1.0.0"
}`
      }
    ],

    ownershipMatrix: [
      { folder: 'frontend/', owner: 'Member A', output: 'UI, fetch layer, mock toggle', rule: 'Do not edit backend/ without pinging B' },
      { folder: 'backend/', owner: 'Member B', output: 'Routes, CORS, validation, .env', rule: 'Keep JSON keys locked to contract' },
      { folder: 'ai_module/', owner: 'Member C', output: 'Heuristics, LLM call, fallback', rule: 'Expose 1 pure function signature' },
      { folder: 'README.md / docs/', owner: 'Shared', output: 'Setup guide, API contract, pitch', rule: 'Update contract first before coding' }
    ],

    githubIntegrationSteps: [
      'Lock the API contract JSON inside <code>README.md</code> or <code>docs/api-contract.md</code> on <code>main</code>.',
      'Each member creates their own branch from the updated <code>main</code> (<code>feat/frontend</code>, <code>feat/backend</code>, <code>feat/ai-module</code>).',
      'Merge <code>backend/</code> + <code>ai_module/</code> first so Member B can test <code>POST /api/analyze</code> via curl or Postman.',
      'Merge <code>frontend/</code> next, flip <code>USE_MOCK_DATA = false</code>, and point <code>API_BASE_URL</code> to the running server.',
      'Run the Integration Testing Checklist below together. Only tag a milestone once all checks pass on a single laptop.'
    ],

    integrationChecklist: [
      { id: 'int-1', title: 'GET /api/health returns 200 OK', sub: 'Verify backend starts cleanly using only .env + documented install commands.' },
      { id: 'int-2', title: 'AI module runs standalone without crashing', sub: 'Test analyze_input() directly with 1 normal input and 1 invalid/empty input.' },
      { id: 'int-3', title: 'CORS allows the frontend origin', sub: 'Zero red CORS errors in browser DevTools Console when clicking Submit.' },
      { id: 'int-4', title: 'Happy-path JSON renders every field accurately', sub: 'No "undefined", "[object Object]", or blank cards in the UI.' },
      { id: 'int-5', title: 'Empty & invalid inputs show friendly 400 errors', sub: 'Backend rejects bad payloads and Frontend displays the error message cleanly.' },
      { id: 'int-6', title: 'AI failure/timeout triggers fallback cleanly', sub: 'Temporarily unplug key or simulate timeout—app still returns usable output.' },
      { id: 'int-7', title: 'Zero secrets exposed in Git or browser JS', sub: 'Check git status, DevTools Sources tab, and repo files for API keys.' },
      { id: 'int-8', title: 'Fresh-clone test passes on another laptop', sub: 'Confirms no hidden global packages or missing .env instructions remain.' }
    ],

    troubleshooting: [
      {
        id: 'tr-conn',
        category: 'Network & API',
        severity: 'High',
        sevClass: 'badge-rose',
        title: 'Frontend–Backend Connection Failure',
        subtitle: 'TypeError: Failed to fetch / ERR_CONNECTION_REFUSED',
        symptom: 'Clicking Submit immediately shows a network error in the UI, and DevTools Network tab displays red "(failed)" or "ERR_CONNECTION_REFUSED".',
        cause: 'Backend server isn’t running, crashed on startup, wrong port (e.g., calling :3000 while server listens on :8000), or mixing http:// with https://.',
        fixLabel: 'Quick checks (verify server + exact URL)',
        fix: `# 1. Confirm backend is running & check its exact port
curl http://localhost:8000/api/health

# 2. Check frontend API_BASE_URL matches protocol + host + port exactly
# Good: const API_BASE_URL = "http://localhost:8000";
# Bad:  const API_BASE_URL = "https://localhost:8000/"; (wrong scheme + trailing slash)`,
        prompt: `My frontend fetch call in [PROJECT NAME] fails with "TypeError: Failed to fetch" / ERR_CONNECTION_REFUSED.
Frontend origin: [e.g. http://localhost:5500]
Fetch URL called: [ENDPOINT]
Backend framework & port: [TECH STACK / PORT]
Give me a 3-step checklist to verify whether this is a server startup issue, port mismatch, or wrong base URL.`
      },
      {
        id: 'tr-cors',
        category: 'Network & API',
        severity: 'High',
        sevClass: 'badge-rose',
        title: 'CORS Errors',
        subtitle: 'Blocked by CORS policy: No Access-Control-Allow-Origin header',
        symptom: 'Backend curl tests work fine, but browser DevTools Console blocks the response with a red CORS error.',
        cause: 'Browsers block requests between different origins (e.g., :5500 calling :8000) unless the Backend explicitly replies with matching Access-Control-Allow-Origin headers.',
        fixLabel: 'Enable CORS on Backend (FastAPI & Express examples)',
        fix: `# Python FastAPI
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5500", "http://127.0.0.1:5500", "http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

// Node.js Express (npm install cors)
const cors = require("cors");
app.use(cors({ origin: ["http://localhost:5500", "http://localhost:5173"] }));`,
        prompt: `I am getting a CORS error in [PROJECT NAME] when my frontend ([FRONTEND ORIGIN]) calls [ENDPOINT] on my backend ([TECH STACK]).
Exact browser error: [ERROR MESSAGE]
Give me the minimal, secure CORS middleware config (including preflight OPTIONS handling and env-configurable origins for deployment).`
      },
      {
        id: 'tr-404-500',
        category: 'Network & API',
        severity: 'High',
        sevClass: 'badge-rose',
        title: 'API 404 Not Found & 500 Internal Server Error',
        subtitle: 'Endpoint path mismatch or unhandled backend exception.',
        symptom: 'DevTools Network tab shows status 404 (Not Found) or 500 (Internal Server Error) instead of 200 OK.',
        cause: '404 means the URL path, HTTP method (GET vs POST), or trailing slash does not match any registered route. 500 means your backend code threw an unhandled crash—always read the backend terminal log!',
        fixLabel: 'Inspect exact route & test with curl',
        fix: `# Test POST route directly to separate frontend bugs from backend bugs
curl -i -X POST http://localhost:8000/api/analyze \\
  -H "Content-Type: application/json" \\
  -d '{"input_type":"url","content":"https://example.com"}'

# Check FastAPI interactive docs at:
# http://localhost:8000/docs`,
        prompt: `My request to [ENDPOINT] in [PROJECT NAME] returns HTTP [404 or 500].
Tech Stack: [TECH STACK]
Backend terminal stack trace / error:
[ERROR MESSAGE]
Relevant route code:
[PASTE ROUTE]
Identify the exact cause and give the smallest fix plus safe error handling.`
      },
      {
        id: 'tr-git',
        category: 'Git',
        severity: 'Medium',
        sevClass: 'badge-amber',
        title: 'Git Merge Conflicts',
        subtitle: 'CONFLICT (content): Merge conflict in filename',
        symptom: 'After git pull or git merge, Git stops and your file contains <<<<<<<, =======, and >>>>>>> markers.',
        cause: 'Two teammates edited the same lines of the same file on separate branches.',
        fixLabel: 'Resolve cleanly (or safely abort and retry)',
        fix: `# See which files have conflicts
git status

# Edit each file, keep the correct combined code, DELETE all marker lines:
# <<<<<<< HEAD ... ======= ... >>>>>>> origin/main

# Stage resolved files & finish merge
git add path/to/file
git commit -m "chore: resolve merge conflict in path/to/file"

# Panic button — go back cleanly before the merge attempt:
git merge --abort`,
        prompt: `I hit a Git merge conflict in [FILENAME] for [PROJECT NAME].
Here is the exact conflicted block:
[PASTE FROM <<<<<<< TO >>>>>>>]
What my branch tried to change: [SUMMARY]
What main tried to change: [SUMMARY]
Please show the clean merged code with zero conflict markers and explain why both changes are preserved.`
      },
      {
        id: 'tr-deps',
        category: 'Environment & Build',
        severity: 'Medium',
        sevClass: 'badge-amber',
        title: 'Missing Dependencies',
        subtitle: 'ModuleNotFoundError / Cannot find module',
        symptom: 'App crashes immediately after pulling teammate code because a newly added package isn’t installed on your laptop.',
        cause: 'A teammate installed a package locally without updating requirements.txt / package.json, or you forgot to reinstall after pulling.',
        fixLabel: 'Reinstall inside the right environment',
        fix: `# Node.js
npm install

# Python (activate venv FIRST!)
python -m venv venv
# Windows PowerShell: .\\venv\\Scripts\\Activate.ps1
# macOS / Linux:      source venv/bin/activate
pip install -r requirements.txt`,
        prompt: `After pulling code in [PROJECT NAME] ([TECH STACK]), I get this missing dependency error:
[ERROR MESSAGE]
Tell me the exact install command, whether I need to update requirements.txt / package.json, and how to confirm my active Python venv or Node version is the right one.`
      },
      {
        id: 'tr-env',
        category: 'Environment & Build',
        severity: 'High',
        sevClass: 'badge-rose',
        title: 'Environment Variable Errors',
        subtitle: 'API key is None / undefined / 401 Unauthorized',
        symptom: 'Code throws authentication errors or prints undefined / None when reading process.env.AI_API_KEY or os.getenv("AI_API_KEY").',
        cause: '.env file missing on this laptop, placed in the wrong subfolder, typo in variable name, forgot dotenv loader, or forgot to restart the server after editing .env.',
        fixLabel: 'Verify variable is loaded (never print the full secret!)',
        fix: `# Python: load .env BEFORE reading keys (pip install python-dotenv)
from dotenv import load_dotenv
import os
load_dotenv()
print("Key loaded:", bool(os.getenv("AI_API_KEY")))

// Node.js: load dotenv at the very top of server entry file
require("dotenv").config();
console.log("Key loaded:", Boolean(process.env.AI_API_KEY));`,
        prompt: `My app in [PROJECT NAME] ([TECH STACK]) fails to read my environment variable.
Error: [ERROR MESSAGE]
Folder where .env lives: [PATH]
Code reading the variable: [PASTE LINE]
Explain why it reads undefined/None and how to fix loading cleanly (without exposing the key value).`
      },
      {
        id: 'tr-import',
        category: 'Environment & Build',
        severity: 'Medium',
        sevClass: 'badge-amber',
        title: 'Import & Path Errors',
        subtitle: 'ImportError / SyntaxError: Cannot use import statement outside a module',
        symptom: 'Files exist right in front of you, yet Python or Node says it cannot find or import them.',
        cause: 'Running the script from the wrong working directory, mismatched case on Linux/deployment vs Windows, missing __init__.py or "type": "module", or circular imports.',
        fixLabel: 'Check working directory & module type',
        fix: `# Verify current folder before running server
pwd  # (PowerShell: Get-Location)

# Python: run from project root as a module so sibling folders resolve
python -m backend.main

# Node.js: if using "import x from './y'", ensure package.json contains:
# "type": "module"`,
        prompt: `I am getting an import/module path error in [PROJECT NAME] ([TECH STACK]).
Error Message: [ERROR MESSAGE]
Current working directory & folder tree:
[PASTE TREE]
Tell me the exact root cause (relative path, working directory, case sensitivity, or ESM vs CommonJS) and the minimal fix.`
      },
      {
        id: 'tr-deploy',
        category: 'Deployment',
        severity: 'High',
        sevClass: 'badge-rose',
        title: 'Deployment Problems',
        subtitle: 'Works on localhost, fails after pushing to Vercel / Render / Railway',
        symptom: 'App builds locally but fails on cloud hosting, or deployed frontend still tries calling http://localhost:8000.',
        cause: 'Missing env vars in hosting dashboard, hardcoded localhost URLs, wrong start command or port binding (must bind 0.0.0.0 and process.env.PORT / $PORT), or missing CORS entry for the live domain.',
        fixLabel: 'Pre-deploy checklist commands',
        fix: `# FastAPI / Uvicorn cloud start command (binds dynamic port)
uvicorn backend.main:app --host 0.0.0.0 --port $PORT

# Node.js Express dynamic port binding
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log("Listening on", PORT));`,
        prompt: `My app [PROJECT NAME] works locally but fails when deployed to [HOSTING PLATFORM].
Tech Stack: [TECH STACK]
Deploy / Runtime logs:
[ERROR MESSAGE]
List the top 3 likely causes (env vars, port binding, start command, CORS, or hardcoded localhost URL) and exact fixes to apply.`
      }
    ],

    parallelProtocol: [
      { num: '01', title: 'Mock First, Wire Second', desc: 'Frontend develops against a hardcoded JSON object matching the API contract until Member B deploys the live route.' },
      { num: '02', title: 'Pure AI Function Interface', desc: 'Member C returns a plain dict/JSON from analyze_input(text). Backend plugs it in with one import—no waiting on prompt tuning.' },
      { num: '03', title: 'Separate Folder Ownership', desc: 'Member A stays in frontend/, Member B in backend/, Member C in ai_module/. Shared contract edits require a 30-second verbal heads-up.' },
      { num: '04', title: 'Never Block on Polish', desc: 'If styling or an AI edge case stalls, ship the simple working fallback so integration checkpoints still pass on time.' }
    ],

    cadence: [
      { freq: 'Every 3 hrs', desc: '3-minute standing sync: Done / Next / Blocker' },
      { freq: 'Every 6 hrs', desc: 'Live merge & end-to-end demo check on main' },
      { freq: 'Each day end', desc: '10-minute review: main runs end-to-end, plan tomorrow, stagger sleep' },
      { freq: '15-min rule', desc: 'Stuck on one bug for 15 min? Ping the team immediately' },
      { freq: 'Hour 60', desc: 'Feature freeze! Bug fixes, tests, README & pitch only' }
    ],

    standupTemplate: `HACKFORGE SYNC — Day [N], Hour [X]
• Done: [what works and is pushed]
• Next 3 hrs: [single clear deliverable]
• Blocker / Need from team: [none / exact error or contract question]
• Branch status: [branch name — ready for PR? Y/N]`,

    ownershipRules: [
      { title: 'Protect main branch', desc: 'Never commit untested experiments straight to main. Merge small PRs after a quick run check.' },
      { title: 'One owner per config file', desc: 'Member B updates requirements.txt / package.json / .env.example; notify teammates immediately to reinstall.' },
      { title: 'Announce contract changes', desc: 'Renaming one JSON key breaks the Frontend silently. Post the updated JSON in chat before editing.' }
    ],

    checkpoints: [
      { id: 'cp-1', title: 'Checkpoint 1 (Day 1, Hour 4): Contract & Repo Locked', sub: 'GitHub repo live, all 3 laptops cloned, folder layout & API JSON agreed.' },
      { id: 'cp-2', title: 'Checkpoint 2 (Day 1, Hour 16): Hello-World Vertical Slice', sub: 'Frontend button hits live Backend /api/health and displays response.' },
      { id: 'cp-3', title: 'Checkpoint 3 (Day 2, Hour 32): First Full Feature Integrated', sub: 'Real user input flows Frontend → Backend → AI module → UI result.' },
      { id: 'cp-4', title: 'Checkpoint 4 (Day 2, Hour 46): Error Paths & Fallbacks Working', sub: 'Invalid inputs, CORS, timeouts, and fallback JSON all handled safely.' },
      { id: 'cp-5', title: 'Checkpoint 5 (Day 3, Hour 60): Feature Freeze & Stability Pass', sub: 'No new features! Fresh clone test, UI polish, and bug fixes only.' },
      { id: 'cp-6', title: 'Checkpoint 6 (Day 3, Hour 70): Pitch Ready & Backup Recorded', sub: 'README finalized, live demo rehearsed twice, 60-sec backup clip saved.' }
    ],

    timeline: [
      { hours: 'Day 1 · Hour 0 – 4', phase: 'Scope & Architecture', desc: 'Read the Space Stone brief, pick ONE focused problem, draft the API contract JSON, set up the GitHub repo with .gitignore & .env.example, and create feature branches.', tags: ['Prompt #1–#3', 'Checkpoint 1', 'All 3 Members'] },
      { hours: 'Day 1 · Hour 4 – 20', phase: 'Thin Vertical Slice', desc: 'Build the bare-bones skeleton in parallel: Member A builds the form + mock toggle, Member B builds /api/health + stub /api/analyze, Member C builds the first heuristic/AI function.', tags: ['Prompt #4–#6', 'Checkpoint 2', 'First Merge'] },
      { hours: 'Day 1–2 · Hour 20 – 40', phase: 'Core Feature Build & Wire', desc: 'Connect live Frontend → Backend → AI module end-to-end. Test realistic safe and suspicious inputs. Keep commits small and run a 3-minute sync every 3 hours.', tags: ['Prompt #9', 'Checkpoint 3', 'Day-End Review'] },
      { hours: 'Day 2–3 · Hour 40 – 52', phase: 'Hardening, Edge Cases & Rest', desc: 'Add loading/error states, validation, prompt-injection guardrails, and fallback JSON. Plan a proper sleep block for each member every night, staggered, so at least one rested pair of eyes reviews merges.', tags: ['Prompt #10–#12', 'Checkpoint 4', 'Sleep Rotation'] },
      { hours: 'Day 3 · Hour 52 – 60', phase: 'UI Polish & Deployment', desc: 'Tighten visual polish, deploy Backend & Frontend (or verify rock-solid local demo), run the Integration Testing Checklist, and verify zero leaked keys in Git.', tags: ['Checkpoint 5', 'Feature Freeze @ Hour 60'] },
      { hours: 'Day 3 · Hour 60 – 72', phase: 'Freeze, Docs & Pitch Rehearsal', desc: 'No new features! Finalize README with honest limitations, record a 60-second fallback demo video, divide the 4-minute pitch across all 3 members, and rehearse twice.', tags: ['Prompt #13–#14', 'Checkpoint 6', 'Submit Early'] }
    ]
  };

  /* ------------------------------------------------------------------------
     STATE & SAFE STORAGE
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'hackforge_checklist_state_v1';
  const CUSTOM_PROMPTS_KEY = 'hackforge_custom_prompts_v1';
  const TASKS_KEY = 'hackforge_tasks_v1';

  const STARTER_TASKS = [
    'Problem statement analysis',
    'Requirement identification',
    'Feature planning',
    'UI development',
    'Backend development',
    'API integration',
    'Testing and debugging',
    'Final presentation preparation'
  ];

  const BUILDER_EXAMPLE = {
    role: 'Senior full-stack engineer and cybersecurity mentor',
    objective: 'Design a minimal REST API endpoint that analyzes a user-submitted URL for common phishing indicators and explains the reasoning in plain language.',
    context: 'We are a 3-member CSE team building TrustLens under the Space Stone: Cybersecurity & Digital Trust theme. Frontend is HTML/CSS/JS and backend is Python FastAPI.',
    requirements: '- Endpoint: POST /api/analyze accepting { "url": string }\n- Validate URL format and length (max 2,000 characters)\n- Run deterministic heuristic checks first before calling any AI API\n- Configure CORS using an ALLOWED_ORIGINS environment variable\n- Return structured JSON with risk_level, signals[], explanation, and disclaimer',
    constraints: '- No paid dependencies or external databases\n- Never hardcode API keys or expose stack traces\n- Do not claim 100% detection accuracy\n- Keep the code modular and beginner-friendly',
    output: 'Provide: (1) concise endpoint code, (2) example success and 400 error JSON responses, and (3) one curl command to test locally.'
  };

  let checklistState = loadChecklistState();
  let customPrompts = loadCustomPrompts();
  let tasks = loadTasks();
  let placeholderValues = {};
  let activePromptCategory = 'All';
  let promptLocalSearchQuery = '';
  let activeTaskFilter = 'all';
  let activeMasterclassCategory = 'All';
  let activeTroubleCategory = 'All';
  let activeArchNode = 'frontend';
  let generatedPromptText = '';
  let searchIndex = [];
  let searchFocusIdx = -1;
  let pendingDeleteKey = null;
  let pendingDeleteTimer = null;

  function loadChecklistState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveChecklistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
    } catch {
      // Ignore storage quota or sandbox errors cleanly
    }
  }

  function makeId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function normalizeText(value) {
    return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function isValidPromptRecord(item) {
    if (!item || typeof item !== 'object') return false;
    const title = typeof item.title === 'string' ? item.title.trim() : '';
    const category = typeof item.category === 'string' ? item.category.trim() : '';
    const prompt = typeof item.prompt === 'string' ? item.prompt.trim() : '';
    return Boolean(title && category && prompt);
  }

  function loadCustomPrompts() {
    try {
      const raw = localStorage.getItem(CUSTOM_PROMPTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(isValidPromptRecord)
        .map(item => ({
          id: typeof item.id === 'string' && item.id.startsWith('cp-') ? item.id : makeId('cp'),
          title: item.title.trim().slice(0, 120),
          category: item.category.trim().slice(0, 40),
          prompt: item.prompt.trim(),
          createdAt: item.createdAt || new Date().toISOString(),
          updatedAt: item.updatedAt || item.createdAt || new Date().toISOString()
        }));
    } catch {
      return [];
    }
  }

  function saveCustomPrompts() {
    try {
      localStorage.setItem(CUSTOM_PROMPTS_KEY, JSON.stringify(customPrompts));
      return true;
    } catch {
      showToast('Could not save prompts — localStorage unavailable', true);
      return false;
    }
  }

  function createStarterTasks() {
    const now = new Date().toISOString();
    return STARTER_TASKS.map((title, idx) => ({
      id: `task-starter-${idx + 1}`,
      title,
      owner: '',
      notes: '',
      completed: false,
      createdAt: now,
      updatedAt: now
    }));
  }

  function loadTasks() {
    try {
      const raw = localStorage.getItem(TASKS_KEY);
      if (raw === null) {
        const defaults = createStarterTasks();
        localStorage.setItem(TASKS_KEY, JSON.stringify(defaults));
        return defaults;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return createStarterTasks();
      return parsed
        .filter(t => t && typeof t === 'object' && typeof t.title === 'string' && t.title.trim())
        .map(t => ({
          id: typeof t.id === 'string' && t.id ? t.id : makeId('task'),
          title: t.title.trim().slice(0, 120),
          owner: typeof t.owner === 'string' ? t.owner.trim().slice(0, 30) : '',
          notes: typeof t.notes === 'string' ? t.notes.trim().slice(0, 240) : '',
          completed: Boolean(t.completed),
          createdAt: t.createdAt || new Date().toISOString(),
          updatedAt: t.updatedAt || t.createdAt || new Date().toISOString()
        }));
    } catch {
      return createStarterTasks();
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
      return true;
    } catch {
      showToast('Could not save tasks — localStorage unavailable', true);
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyPlaceholders(text) {
    return text.replace(/\[([A-Z0-9 _/\-()]+)\]/g, (match, key) => {
      const trimmed = key.trim();
      const val = placeholderValues[trimmed];
      return val && val.trim() ? val.trim() : match;
    });
  }

  function highlightPlaceholdersHtml(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(/\[([A-Z0-9 _/\-()]+)\]/g, (match, key) => {
      const trimmed = key.trim();
      const val = placeholderValues[trimmed];
      if (val && val.trim()) {
        return `<span class="placeholder-filled">${escapeHtml(val.trim())}</span>`;
      }
      return `<span class="placeholder-token">${match}</span>`;
    });
  }

  function showToast(message, isError = false) {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = isError ? 'toast toast-error' : 'toast';
    toast.innerHTML = `${isError ? '' : ICONS.check}<span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2100);
  }

  async function copyToClipboard(text, btn) {
    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      showToast('Copied to clipboard');
      if (btn) {
        const originalHtml = btn.dataset.originalHtml || btn.innerHTML;
        btn.dataset.originalHtml = originalHtml;
        btn.classList.add('copied');
        btn.innerHTML = `${ICONS.check}<span>Copied!</span>`;
        clearTimeout(btn._resetTimer);
        btn._resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = originalHtml;
        }, 2200);
      }
    } else {
      showToast('Copy failed — select text manually', true);
    }
  }

  function makeCodeBlock(label, code, copyText, wrap = false) {
    const encoded = encodeURIComponent(copyText != null ? copyText : code);
    return `
      <div class="code-block-wrap ${wrap ? 'code-block-wrap-wrap' : ''}">
        <div class="code-block-header">
          <span>${escapeHtml(label)}</span>
          <button type="button" class="btn-copy" data-copy-encoded="${encoded}">
            ${ICONS.copy}<span>Copy</span>
          </button>
        </div>
        <pre class="code-block"><code>${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  function smoothJumpTo(sectionId, itemId) {
    const target = itemId ? document.getElementById(itemId) : document.getElementById(sectionId);
    const section = document.getElementById(sectionId);
    if (!target && !section) return;

    // If jumping to a filtered-out item, reset that section's filter to All
    if (itemId) {
      if ((itemId.startsWith('prompt-') || itemId.startsWith('cp-')) && (activePromptCategory !== 'All' || promptLocalSearchQuery)) {
        activePromptCategory = 'All';
        promptLocalSearchQuery = '';
        const localInput = document.getElementById('promptLocalSearch');
        if (localInput) localInput.value = '';
        renderPromptFilters();
        renderPrompts();
      } else if (itemId.startsWith('mc-') && activeMasterclassCategory !== 'All') {
        activeMasterclassCategory = 'All';
        renderMasterclassFilters();
        renderMasterclass();
      } else if (itemId.startsWith('tr-') && activeTroubleCategory !== 'All') {
        activeTroubleCategory = 'All';
        renderTroubleFilters();
        renderTroubleshooting();
      }
    }

    const finalTarget = itemId ? document.getElementById(itemId) : section;
    if (finalTarget) {
      // Auto-expand accordion or prompt card
      if (finalTarget.classList.contains('accordion-item')) {
        finalTarget.classList.add('open');
        const trigger = finalTarget.querySelector('.accordion-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      } else if (finalTarget.classList.contains('prompt-card')) {
        finalTarget.classList.add('open');
        const toggle = finalTarget.querySelector('.prompt-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'true');
      }
      finalTarget.scrollIntoView({ behavior: 'smooth', block: itemId ? 'center' : 'start' });
      if (itemId) {
        finalTarget.classList.remove('highlight-pulse');
        void finalTarget.offsetWidth;
        finalTarget.classList.add('highlight-pulse');
      }
    }
    setActiveNav(sectionId);
    if (history.replaceState) {
      history.replaceState(null, '', `#${sectionId}`);
    }
    closeMobileSidebar();
  }

  /* ------------------------------------------------------------------------
     RENDERERS
     ------------------------------------------------------------------------ */
  function renderHome() {
    document.getElementById('quickAccessGrid').innerHTML = DATA.quickAccess.map(item => `
      <a href="#${item.target}" class="quick-card" data-jump-to="${item.target}">
        <div class="quick-card-top">
          <span class="quick-icon">${ICONS[item.icon]}</span>
          <span class="badge ${item.badgeClass}">${escapeHtml(item.badge)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
        <span class="quick-link-label">Open module →</span>
      </a>
    `).join('');

    document.getElementById('principlesList').innerHTML = DATA.principles.map(p => `
      <div class="principle-item">
        <span class="principle-num">${p.num}</span>
        <div>
          <strong>${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.desc)}</span>
        </div>
      </div>
    `).join('');

    renderRolesInto('homeRolesGrid');
    renderRolesInto('workflowRolesGrid');
    renderChecklist('roadmapChecklist', DATA.roadmap);
  }

  function renderRolesInto(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = DATA.roles.map(r => `
      <article class="role-card" data-accent="${r.accent}">
        <div class="role-head">
          <span class="badge ${r.tagClass}">${escapeHtml(r.tag)}</span>
        </div>
        <h3>${escapeHtml(r.title)}</h3>
        <p class="role-subtitle">${escapeHtml(r.subtitle)}</p>
        <ul class="clean-list">
          ${r.points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
        <div class="role-backup"><strong>${escapeHtml(r.backup.split(':')[0])}:</strong> ${escapeHtml(r.backup.split(':').slice(1).join(':').trim())}</div>
      </article>
    `).join('');
  }

  function renderChecklist(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map(item => {
      const checked = Boolean(checklistState[item.id]);
      return `
        <li class="check-item ${checked ? 'done' : ''}">
          <label>
            <input type="checkbox" data-check-id="${item.id}" ${checked ? 'checked' : ''} />
            <span class="check-text">
              <strong>${escapeHtml(item.title)}</strong>
              <small>${escapeHtml(item.sub)}</small>
            </span>
          </label>
        </li>
      `;
    }).join('');
    updateReadinessMeter();
  }

  function updateReadinessMeter() {
    const allIds = [
      ...DATA.roadmap.map(i => i.id),
      ...DATA.integrationChecklist.map(i => i.id),
      ...DATA.checkpoints.map(i => i.id)
    ];
    const done = allIds.filter(id => Boolean(checklistState[id])).length;
    const total = allIds.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById('readinessDone').textContent = done;
    document.getElementById('readinessTotal').textContent = total;
    document.getElementById('readinessPercent').textContent = `${pct}%`;
    document.getElementById('readinessFill').style.width = `${pct}%`;
    document.getElementById('readinessBarTrack').setAttribute('aria-valuenow', String(pct));
  }

  /* AI Prompts (Predefined + Custom Prompt Manager) */
  function getAllPromptEntries() {
    const builtIn = DATA.prompts.map((p, idx) => ({
      id: p.id,
      title: p.name.replace(/^\d+\.\s*/, ''),
      category: p.category,
      purpose: p.purpose,
      when: p.when,
      prompt: p.prompt,
      isCustom: false,
      orderLabel: `#${String(idx + 1).padStart(2, '0')}`
    }));

    const custom = customPrompts.map((cp, idx) => ({
      id: cp.id,
      title: cp.title,
      category: cp.category,
      purpose: 'Custom prompt saved locally in this browser.',
      when: '',
      prompt: cp.prompt,
      isCustom: true,
      orderLabel: `C${String(idx + 1).padStart(2, '0')}`
    }));

    return [...custom, ...builtIn];
  }

  function updatePromptCountBadge() {
    const total = DATA.prompts.length + customPrompts.length;
    const badge = document.getElementById('navCountPrompts');
    if (badge) badge.textContent = total;
  }

  function renderPromptCategorySuggestions() {
    const dl = document.getElementById('promptCategorySuggestions');
    if (!dl) return;
    const cats = [...new Set([...DATA.prompts.map(p => p.category), ...customPrompts.map(p => p.category)])];
    dl.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}"></option>`).join('');
  }

  function renderPromptFilters() {
    const cats = ['All'];
    if (customPrompts.length) cats.push('Custom');
    const uniqueCats = [...new Set([...DATA.prompts.map(p => p.category), ...customPrompts.map(p => p.category)])];
    cats.push(...uniqueCats);

    if (!cats.includes(activePromptCategory)) {
      activePromptCategory = 'All';
    }

    const el = document.getElementById('promptFilters');
    el.innerHTML = cats.map(c => `
      <button type="button" class="filter-pill ${c === activePromptCategory ? 'active' : ''}" role="tab" aria-selected="${c === activePromptCategory}" data-prompt-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
    `).join('');
    renderPromptCategorySuggestions();
  }

  function renderPrompts() {
    const openIds = new Set([...document.querySelectorAll('#promptsContainer .prompt-card.open')].map(el => el.id));
    const allEntries = getAllPromptEntries();
    const q = promptLocalSearchQuery.trim().toLowerCase();

    const list = allEntries.filter(p => {
      if (activePromptCategory === 'Custom' && !p.isCustom) return false;
      if (activePromptCategory !== 'All' && activePromptCategory !== 'Custom' && p.category !== activePromptCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.purpose} ${p.when} ${p.prompt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const summary = document.getElementById('promptsCountSummary');
    if (summary) {
      summary.textContent = `${list.length} of ${allEntries.length} prompt${allEntries.length === 1 ? '' : 's'}${customPrompts.length ? ` (${customPrompts.length} custom)` : ''}`;
    }

    const container = document.getElementById('promptsContainer');
    if (!list.length) {
      container.innerHTML = `<div class="prompts-empty">No prompts match your current search or filter. Try clearing the search box or switching back to <strong>All</strong>.</div>`;
      return;
    }

    container.innerHTML = list.map((p, idx) => {
      const isOpen = openIds.size ? openIds.has(p.id) : (p.isCustom || idx < 2);
      const isConfirmingDel = pendingDeleteKey === `prompt:${p.id}`;
      return `
        <article class="prompt-card ${isOpen ? 'open' : ''}" id="${escapeHtml(p.id)}">
          <div class="prompt-head">
            <div class="prompt-meta-row">
              <div class="prompt-badges-left">
                <span class="badge badge-neutral">${escapeHtml(p.category)}</span>
                ${p.isCustom ? '<span class="badge badge-custom">Custom</span>' : ''}
              </div>
              <span class="prompt-index">${escapeHtml(p.orderLabel)}</span>
            </div>
            <h3 class="prompt-title">${escapeHtml(p.title)}</h3>
            <p class="prompt-desc">${escapeHtml(p.purpose)}</p>
            ${p.when ? `<div class="prompt-when"><strong>When to use:</strong> ${escapeHtml(p.when)}</div>` : ''}
          </div>
          <div class="prompt-actions-row">
            <button type="button" class="prompt-toggle" aria-expanded="${isOpen}" data-toggle-prompt="${escapeHtml(p.id)}">
              ${ICONS.chevronSm}
              <span>${isOpen ? 'Hide Prompt' : 'View Prompt'}</span>
            </button>
            <div class="prompt-card-actions-group">
              ${p.isCustom ? `
                <button type="button" class="btn-mini" data-edit-prompt="${escapeHtml(p.id)}">Edit</button>
                <button type="button" class="btn-mini btn-danger-ghost ${isConfirmingDel ? 'confirming' : ''}" data-delete-prompt="${escapeHtml(p.id)}">${isConfirmingDel ? 'Confirm?' : 'Delete'}</button>
              ` : ''}
              <button type="button" class="btn-copy" data-copy-prompt="${escapeHtml(p.id)}">
                ${ICONS.copy}
                <span>Copy Prompt</span>
              </button>
            </div>
          </div>
          <div class="prompt-body">
            <pre class="prompt-pre" data-prompt-preview="${escapeHtml(p.id)}">${highlightPlaceholdersHtml(p.prompt)}</pre>
          </div>
        </article>
      `;
    }).join('');
  }

  function refreshPromptPreviews() {
    getAllPromptEntries().forEach(p => {
      const pre = document.querySelector(`[data-prompt-preview="${p.id}"]`);
      if (pre) pre.innerHTML = highlightPlaceholdersHtml(p.prompt);
    });
  }

  function setCustomPromptFeedback(message, tone = 'ok') {
    const el = document.getElementById('customPromptFeedback');
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = '';
      el.className = 'manager-feedback';
      return;
    }
    el.hidden = false;
    el.textContent = message;
    el.className = `manager-feedback is-${tone}`;
  }

  function openCustomPromptForm(promptObj = null) {
    const wrap = document.getElementById('customPromptFormWrap');
    const btn = document.getElementById('toggleCustomPromptFormBtn');
    const err = document.getElementById('cpFormError');
    err.hidden = true;
    err.textContent = '';
    wrap.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'Close Form';

    if (promptObj) {
      document.getElementById('cpEditId').value = promptObj.id;
      document.getElementById('cpTitle').value = promptObj.title;
      document.getElementById('cpCategory').value = promptObj.category;
      document.getElementById('cpText').value = promptObj.prompt;
      document.getElementById('cpSubmitBtn').textContent = 'Update Prompt';
      wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      document.getElementById('cpEditId').value = '';
      document.getElementById('cpTitle').value = '';
      document.getElementById('cpCategory').value = '';
      document.getElementById('cpText').value = '';
      document.getElementById('cpSubmitBtn').textContent = 'Save Prompt';
    }
    document.getElementById('cpTitle').focus();
  }

  function closeCustomPromptForm() {
    const wrap = document.getElementById('customPromptFormWrap');
    const btn = document.getElementById('toggleCustomPromptFormBtn');
    wrap.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = '+ Add Prompt';
    document.getElementById('cpEditId').value = '';
    document.getElementById('cpFormError').hidden = true;
  }

  function isDuplicatePrompt(title, promptText, ignoreId = null) {
    const normTitle = normalizeText(title);
    const normBody = normalizeText(promptText);
    const existing = [
      ...DATA.prompts.map(p => ({ id: p.id, title: p.name.replace(/^\d+\.\s*/, ''), prompt: p.prompt })),
      ...customPrompts.map(cp => ({ id: cp.id, title: cp.title, prompt: cp.prompt }))
    ];
    return existing.some(item => {
      if (ignoreId && item.id === ignoreId) return false;
      return normalizeText(item.title) === normTitle && normalizeText(item.prompt) === normBody;
    });
  }

  function exportCustomPrompts() {
    if (!customPrompts.length) {
      setCustomPromptFeedback('No custom prompts to export yet. Add a custom prompt first.', 'warn');
      showToast('No custom prompts to export', true);
      return;
    }
    const payload = {
      app: 'HackForge',
      version: 1,
      exportedAt: new Date().toISOString(),
      prompts: customPrompts.map(p => ({
        title: p.title,
        category: p.category,
        prompt: p.prompt,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt
      }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hackforge-custom-prompts.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCustomPromptFeedback(`Exported ${customPrompts.length} custom prompt${customPrompts.length === 1 ? '' : 's'} as hackforge-custom-prompts.json.`, 'ok');
    showToast('Custom prompts exported');
  }

  function importCustomPromptsFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result || ''));
      } catch {
        setCustomPromptFeedback('Import failed: the selected file is not valid JSON.', 'error');
        showToast('Invalid JSON file', true);
        return;
      }

      const list = Array.isArray(parsed)
        ? parsed
        : (parsed && typeof parsed === 'object' && Array.isArray(parsed.prompts) ? parsed.prompts : null);

      if (!list) {
        setCustomPromptFeedback('Import failed: JSON must be an array of prompts or an object with a "prompts" array.', 'error');
        showToast('Unsupported JSON format', true);
        return;
      }

      let added = 0;
      let duplicates = 0;
      let invalid = 0;
      const seenKeys = new Set([
        ...DATA.prompts.map(p => `${normalizeText(p.name.replace(/^\d+\.\s*/, ''))}||${normalizeText(p.prompt)}`),
        ...customPrompts.map(cp => `${normalizeText(cp.title)}||${normalizeText(cp.prompt)}`)
      ]);

      const now = new Date().toISOString();
      list.forEach(item => {
        if (!isValidPromptRecord(item)) {
          invalid += 1;
          return;
        }
        const title = item.title.trim().slice(0, 120);
        const category = item.category.trim().slice(0, 40);
        const prompt = item.prompt.trim();
        const key = `${normalizeText(title)}||${normalizeText(prompt)}`;
        if (seenKeys.has(key)) {
          duplicates += 1;
          return;
        }
        seenKeys.add(key);
        customPrompts.unshift({
          id: makeId('cp'),
          title,
          category,
          prompt,
          createdAt: item.createdAt || now,
          updatedAt: now
        });
        added += 1;
      });

      if (added > 0) {
        saveCustomPrompts();
        updatePromptCountBadge();
        renderPromptFilters();
        renderPrompts();
        buildSearchIndex();
      }

      const parts = [`Imported ${added}`];
      if (duplicates) parts.push(`skipped ${duplicates} duplicate${duplicates === 1 ? '' : 's'}`);
      if (invalid) parts.push(`skipped ${invalid} invalid`);
      const tone = added > 0 ? 'ok' : (duplicates || invalid ? 'warn' : 'ok');
      setCustomPromptFeedback(`${parts.join(', ')}.`, tone);
      showToast(added > 0 ? `Imported ${added} prompt${added === 1 ? '' : 's'}` : 'No new prompts imported', added === 0);
    };
    reader.onerror = () => {
      setCustomPromptFeedback('Import failed: could not read the selected file.', 'error');
      showToast('Could not read file', true);
    };
    reader.readAsText(file);
  }

  /* AI Prompt Builder (pure local JS formatting — no AI call) */
  function buildStructuredPrompt() {
    const role = document.getElementById('pbRole').value.trim();
    const objective = document.getElementById('pbObjective').value.trim();
    const context = document.getElementById('pbContext').value.trim();
    const requirements = document.getElementById('pbRequirements').value.trim();
    const constraints = document.getElementById('pbConstraints').value.trim();
    const output = document.getElementById('pbOutput').value.trim();

    const err = document.getElementById('pbError');
    if (!role && !objective && !context && !requirements && !constraints && !output) {
      err.hidden = false;
      err.textContent = 'Enter at least one field (such as Objective) or click "Load Example".';
      return;
    }
    err.hidden = true;
    err.textContent = '';

    const sections = [];
    if (role) sections.push(`# Role\nAct as a ${role}.`);
    if (objective) sections.push(`# Objective\n${objective}`);
    if (context) sections.push(`# Project Context\n${context}`);
    if (requirements) sections.push(`# Technical Requirements\n${requirements}`);
    if (constraints) sections.push(`# Constraints\n${constraints}`);
    if (output) sections.push(`# Expected Output\n${output}`);

    generatedPromptText = sections.join('\n\n');
    const preview = document.getElementById('pbOutputPreview');
    preview.textContent = generatedPromptText;
    preview.classList.add('is-ready');
    document.getElementById('pbCharCount').textContent = `${generatedPromptText.length} chars`;
    document.getElementById('pbCopyBtn').disabled = false;
    showToast('Structured prompt generated');
  }

  function loadBuilderExample() {
    document.getElementById('pbRole').value = BUILDER_EXAMPLE.role;
    document.getElementById('pbObjective').value = BUILDER_EXAMPLE.objective;
    document.getElementById('pbContext').value = BUILDER_EXAMPLE.context;
    document.getElementById('pbRequirements').value = BUILDER_EXAMPLE.requirements;
    document.getElementById('pbConstraints').value = BUILDER_EXAMPLE.constraints;
    document.getElementById('pbOutput').value = BUILDER_EXAMPLE.output;
    buildStructuredPrompt();
  }

  function clearBuilder() {
    ['pbRole', 'pbObjective', 'pbContext', 'pbRequirements', 'pbConstraints', 'pbOutput'].forEach(id => {
      document.getElementById(id).value = '';
    });
    generatedPromptText = '';
    const preview = document.getElementById('pbOutputPreview');
    preview.textContent = 'Fill in the fields on the left and click "Generate Prompt" — or click "Load Example" to inspect a starter template.';
    preview.classList.remove('is-ready');
    document.getElementById('pbCharCount').textContent = '0 chars';
    document.getElementById('pbCopyBtn').disabled = true;
    const err = document.getElementById('pbError');
    err.hidden = true;
    err.textContent = '';
  }

  /* Hackathon Task Tracker */
  function updateTaskProgress() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById('taskDoneCount').textContent = done;
    document.getElementById('taskTotalCount').textContent = total;
    document.getElementById('taskPercent').textContent = `${pct}%`;
    document.getElementById('taskProgressFill').style.width = `${pct}%`;
    document.getElementById('taskProgressTrack').setAttribute('aria-valuenow', String(pct));
    const navBadge = document.getElementById('navCountTasks');
    if (navBadge) navBadge.textContent = `${done}/${total}`;
  }

  function renderTasks() {
    updateTaskProgress();
    const listEl = document.getElementById('taskList');
    const filtered = tasks.filter(t => {
      if (activeTaskFilter === 'active') return !t.completed;
      if (activeTaskFilter === 'completed') return t.completed;
      return true;
    });

    const summary = document.getElementById('taskShowingSummary');
    if (summary) {
      summary.textContent = `Showing ${filtered.length} of ${tasks.length} task${tasks.length === 1 ? '' : 's'}`;
    }

    if (!filtered.length) {
      const msg = tasks.length === 0
        ? 'No tasks yet. Add your first task above or click "Restore Defaults".'
        : `No ${activeTaskFilter} tasks right now.`;
      listEl.innerHTML = `<li class="task-empty">${msg}</li>`;
      return;
    }

    listEl.innerHTML = filtered.map(t => {
      const isConfirmingDel = pendingDeleteKey === `task:${t.id}`;
      return `
        <li class="task-item ${t.completed ? 'done' : ''}" id="${escapeHtml(t.id)}">
          <label class="task-item-main">
            <input type="checkbox" data-task-toggle="${escapeHtml(t.id)}" ${t.completed ? 'checked' : ''} />
            <span class="task-item-body">
              <span class="task-item-title-row">
                <span class="task-item-title">${escapeHtml(t.title)}</span>
                ${t.owner ? `<span class="badge badge-neutral">${escapeHtml(t.owner)}</span>` : ''}
              </span>
              ${t.notes ? `<span class="task-item-notes">${escapeHtml(t.notes)}</span>` : ''}
            </span>
          </label>
          <div class="task-item-actions">
            <button type="button" class="btn-mini" data-edit-task="${escapeHtml(t.id)}">Edit</button>
            <button type="button" class="btn-mini btn-danger-ghost ${isConfirmingDel ? 'confirming' : ''}" data-delete-task="${escapeHtml(t.id)}">${isConfirmingDel ? 'Confirm?' : 'Delete'}</button>
          </div>
        </li>
      `;
    }).join('');
  }

  function resetTaskForm() {
    document.getElementById('taskEditId').value = '';
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskOwner').value = '';
    document.getElementById('taskNotes').value = '';
    document.getElementById('taskFormHeading').textContent = 'Add a Task';
    document.getElementById('taskSubmitBtn').textContent = 'Add Task';
    document.getElementById('taskCancelBtn').hidden = true;
    const err = document.getElementById('taskFormError');
    err.hidden = true;
    err.textContent = '';
  }

  function setPendingDelete(key) {
    pendingDeleteKey = key;
    clearTimeout(pendingDeleteTimer);
    pendingDeleteTimer = setTimeout(() => {
      pendingDeleteKey = null;
      renderPrompts();
      renderTasks();
      const resetBtn = document.getElementById('resetTasksBtn');
      if (resetBtn && resetBtn.dataset.confirming) {
        delete resetBtn.dataset.confirming;
        resetBtn.classList.remove('confirming');
        resetBtn.textContent = 'Restore Defaults';
      }
    }, 3500);
  }

  /* Git & GitHub Guide */
  function renderGit() {
    document.getElementById('gitLoopStrip').innerHTML = DATA.gitLoop.map(s => `
      <div class="flow-step">
        <span class="flow-step-num">STEP ${s.step}</span>
        <strong>${escapeHtml(s.title)}</strong>
        <code>${escapeHtml(s.cmd)}</code>
      </div>
    `).join('');

    document.getElementById('gitContainer').innerHTML = DATA.gitTopics.map((g, idx) => {
      const isOpen = idx === 0;
      const badgeClass = g.tag === 'Safety' ? 'badge-rose' : g.tag === 'Recovery' ? 'badge-amber' : 'badge-neutral';
      return `
        <article class="accordion-item ${isOpen ? 'open' : ''}" id="${g.id}">
          <button type="button" class="accordion-trigger" aria-expanded="${isOpen}">
            <div class="accordion-left">
              <span class="accordion-index">${String(idx + 1).padStart(2, '0')}</span>
              <span class="accordion-title-wrap">
                <span class="accordion-title">${escapeHtml(g.title)}</span>
                <span class="accordion-subtitle">${escapeHtml(g.subtitle)}</span>
              </span>
            </div>
            <div class="accordion-right">
              <span class="badge ${badgeClass}">${escapeHtml(g.tag)}</span>
              ${ICONS.chevron}
            </div>
          </button>
          <div class="accordion-content">
            <p class="accordion-body-text">${g.body}</p>
            ${makeCodeBlock(g.commandsLabel, g.commands, g.commands)}
          </div>
        </article>
      `;
    }).join('');

    document.getElementById('gitignoreTemplate').textContent = DATA.gitignoreTemplate;
    document.getElementById('envTemplate').textContent = DATA.envTemplate;
  }

  /* Development Masterclass */
  function renderMasterclassFilters() {
    const cats = ['All', ...new Set(DATA.masterclass.map(m => m.category))];
    document.getElementById('masterclassFilters').innerHTML = cats.map(c => `
      <button type="button" class="filter-pill ${c === activeMasterclassCategory ? 'active' : ''}" role="tab" aria-selected="${c === activeMasterclassCategory}" data-mc-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
    `).join('');
  }

  function renderMasterclass() {
    const list = activeMasterclassCategory === 'All'
      ? DATA.masterclass
      : DATA.masterclass.filter(m => m.category === activeMasterclassCategory);

    document.getElementById('masterclassContainer').innerHTML = list.map((m, idx) => {
      const isOpen = idx === 0;
      return `
        <article class="accordion-item ${isOpen ? 'open' : ''}" id="${m.id}">
          <button type="button" class="accordion-trigger" aria-expanded="${isOpen}">
            <div class="accordion-left">
              <span class="accordion-index">${String(DATA.masterclass.indexOf(m) + 1).padStart(2, '0')}</span>
              <span class="accordion-title-wrap">
                <span class="accordion-title">${escapeHtml(m.title)}</span>
                <span class="accordion-subtitle">${escapeHtml(m.subtitle)}</span>
              </span>
            </div>
            <div class="accordion-right">
              <span class="badge badge-neutral">${escapeHtml(m.category)}</span>
              ${ICONS.chevron}
            </div>
          </button>
          <div class="accordion-content">
            <div class="concept-grid">
              <div class="concept-box" data-part="concept">
                <span class="concept-label">1 · Concept</span>
                <p>${escapeHtml(m.concept)}</p>
              </div>
              <div class="concept-box" data-part="why">
                <span class="concept-label">2 · Why It Exists</span>
                <p>${escapeHtml(m.why)}</p>
              </div>
              <div class="concept-box" data-part="example">
                <span class="concept-label">3 · Simple Example</span>
                <p>${escapeHtml(m.example)}</p>
              </div>
              <div class="concept-box" data-part="hackathon">
                <span class="concept-label">4 · Hackathon Application</span>
                <p>${escapeHtml(m.hackathon)}</p>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* Code Integration Guide */
  function renderArchDetail() {
    const info = DATA.archNodes[activeArchNode];
    document.querySelectorAll('.arch-node').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.archNode === activeArchNode);
    });
    document.getElementById('archDetail').innerHTML = `
      <div>
        <h4>${escapeHtml(info.title)}</h4>
        <p>${escapeHtml(info.desc)}</p>
        <div class="arch-kv-item">
          <strong>Integration Checks</strong>
          <span>${escapeHtml(info.checks)}</span>
        </div>
      </div>
      <div class="arch-kv">
        <div class="arch-kv-item">
          <strong>Owner &amp; Location</strong>
          <span>${escapeHtml(info.owner)}</span>
        </div>
        <div class="arch-kv-item">
          <strong>Receives</strong>
          <span>${escapeHtml(info.input)}</span>
        </div>
        <div class="arch-kv-item">
          <strong>Returns</strong>
          <span>${escapeHtml(info.output)}</span>
        </div>
      </div>
    `;
  }

  function renderIntegration() {
    renderArchDetail();

    document.getElementById('apiContractsGrid').innerHTML = DATA.apiContracts.map(c => `
      <div class="panel panel-compact">
        <div class="panel-header">
          <div>
            <h3>${escapeHtml(c.title)}</h3>
          </div>
          <span class="badge ${c.badgeClass}">${escapeHtml(c.badge)}</span>
        </div>
        ${makeCodeBlock('JSON Contract', c.code, c.code)}
      </div>
    `).join('');

    document.getElementById('ownershipTableBody').innerHTML = DATA.ownershipMatrix.map(row => `
      <tr>
        <td><code>${escapeHtml(row.folder)}</code></td>
        <td><strong>${escapeHtml(row.owner)}</strong></td>
        <td>${escapeHtml(row.output)}</td>
        <td>${escapeHtml(row.rule)}</td>
      </tr>
    `).join('');

    document.getElementById('githubIntegrationSteps').innerHTML = DATA.githubIntegrationSteps
      .map(s => `<li><span>${s}</span></li>`)
      .join('');

    renderChecklist('integrationChecklist', DATA.integrationChecklist);
  }

  /* Troubleshooting */
  function renderTroubleFilters() {
    const cats = ['All', ...new Set(DATA.troubleshooting.map(t => t.category))];
    document.getElementById('troubleFilters').innerHTML = cats.map(c => `
      <button type="button" class="filter-pill ${c === activeTroubleCategory ? 'active' : ''}" role="tab" aria-selected="${c === activeTroubleCategory}" data-tr-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
    `).join('');
  }

  function renderTroubleshooting() {
    const list = activeTroubleCategory === 'All'
      ? DATA.troubleshooting
      : DATA.troubleshooting.filter(t => t.category === activeTroubleCategory);

    document.getElementById('troubleshootingContainer').innerHTML = list.map((t, idx) => {
      const isOpen = idx === 0;
      return `
        <article class="accordion-item ${isOpen ? 'open' : ''}" id="${t.id}">
          <button type="button" class="accordion-trigger" aria-expanded="${isOpen}">
            <div class="accordion-left">
              <span class="accordion-index">${String(DATA.troubleshooting.indexOf(t) + 1).padStart(2, '0')}</span>
              <span class="accordion-title-wrap">
                <span class="accordion-title">${escapeHtml(t.title)}</span>
                <span class="accordion-subtitle">${escapeHtml(t.subtitle)}</span>
              </span>
            </div>
            <div class="accordion-right">
              <span class="badge ${t.sevClass}">${escapeHtml(t.severity)} Impact</span>
              ${ICONS.chevron}
            </div>
          </button>
          <div class="accordion-content">
            <div class="trouble-grid">
              <div class="trouble-box">
                <strong class="label">Symptom</strong>
                <span>${escapeHtml(t.symptom)}</span>
              </div>
              <div class="trouble-box cause">
                <strong class="label">Likely Cause</strong>
                <span>${escapeHtml(t.cause)}</span>
              </div>
            </div>
            ${makeCodeBlock(t.fixLabel, t.fix, t.fix)}
            ${makeCodeBlock('Ready-to-Copy AI Debugging Prompt', t.prompt, t.prompt, true)}
          </div>
        </article>
      `;
    }).join('');
  }

  /* Team Workflow */
  function renderWorkflow() {
    document.getElementById('parallelList').innerHTML = DATA.parallelProtocol.map(p => `
      <div class="principle-item">
        <span class="principle-num">${p.num}</span>
        <div>
          <strong>${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.desc)}</span>
        </div>
      </div>
    `).join('');

    document.getElementById('cadenceList').innerHTML = DATA.cadence.map(c => `
      <div class="cadence-item">
        <strong>${escapeHtml(c.freq)}</strong>
        <span>${escapeHtml(c.desc)}</span>
      </div>
    `).join('');

    document.getElementById('standupTemplate').textContent = DATA.standupTemplate;

    document.getElementById('ownershipRulesGrid').innerHTML = DATA.ownershipRules.map(r => `
      <div class="rule-tile">
        <h4>${escapeHtml(r.title)}</h4>
        <p>${escapeHtml(r.desc)}</p>
      </div>
    `).join('');

    renderChecklist('checkpointsList', DATA.checkpoints);

    document.getElementById('timelineContainer').innerHTML = DATA.timeline.map(t => `
      <article class="timeline-item">
        <div class="timeline-time">
          <span class="timeline-hours">${escapeHtml(t.hours)}</span>
          <span class="timeline-phase">${escapeHtml(t.phase)}</span>
        </div>
        <div class="timeline-body">
          <p>${escapeHtml(t.desc)}</p>
          <div class="timeline-tags">
            ${t.tags.map(tag => `<span class="badge badge-neutral">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     GLOBAL SEARCH INDEX & UI
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    searchIndex = [
      { section: 'home', sectionLabel: 'Home Dashboard', title: 'Preparation Roadmap', text: DATA.roadmap.map(r => r.title + ' ' + r.sub).join(' ') },
      { section: 'home', sectionLabel: 'Home Dashboard', title: 'Core Engineering Principles', text: DATA.principles.map(p => p.title + ' ' + p.desc).join(' ') },
      { section: 'integration', sectionLabel: 'Code Integration', title: 'Interactive Data-Flow Diagram & API Contracts', text: 'frontend backend ai module storage POST /api/analyze GET /api/health request response JSON ownership matrix' },
      { section: 'workflow', sectionLabel: 'Team Workflow', title: '3-Day Execution Strategy & Checkpoints', text: DATA.timeline.map(t => t.hours + ' ' + t.phase + ' ' + t.desc).join(' ') + ' standup cadence parallel development' },
      { section: 'prompt-builder', sectionLabel: 'Prompt Builder', title: 'AI Prompt Builder', text: 'role objective project context technical requirements constraints expected output generate structured prompt template' },
      { section: 'tasks', sectionLabel: 'Task Tracker', title: 'Hackathon Task Tracker', text: tasks.map(t => `${t.title} ${t.owner} ${t.notes}`).join(' ') }
    ];

    customPrompts.forEach(cp => {
      searchIndex.push({
        section: 'prompts',
        itemId: cp.id,
        sectionLabel: 'Custom Prompt',
        title: cp.title,
        text: `${cp.category} custom ${cp.prompt}`
      });
    });

    DATA.prompts.forEach(p => {
      searchIndex.push({
        section: 'prompts',
        itemId: p.id,
        sectionLabel: 'AI Prompts',
        title: p.name.replace(/^\d+\.\s*/, ''),
        text: `${p.category} ${p.purpose} ${p.when} ${p.prompt}`
      });
    });

    DATA.gitTopics.forEach(g => {
      searchIndex.push({
        section: 'git',
        itemId: g.id,
        sectionLabel: 'Git & GitHub',
        title: g.title,
        text: `${g.subtitle} ${g.body.replace(/<[^>]+>/g, ' ')} ${g.commands}`
      });
    });

    DATA.masterclass.forEach(m => {
      searchIndex.push({
        section: 'masterclass',
        itemId: m.id,
        sectionLabel: 'Dev Masterclass',
        title: m.title,
        text: `${m.category} ${m.subtitle} ${m.concept} ${m.why} ${m.example} ${m.hackathon}`
      });
    });

    DATA.troubleshooting.forEach(t => {
      searchIndex.push({
        section: 'troubleshooting',
        itemId: t.id,
        sectionLabel: 'Troubleshooting',
        title: t.title,
        text: `${t.category} ${t.subtitle} ${t.symptom} ${t.cause} ${t.fix}`
      });
    });
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const terms = query.trim().split(/\s+/).filter(Boolean).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!terms.length) return safe;
    return safe.replace(new RegExp(`(${terms.join('|')})`, 'gi'), '<span class="search-highlight">$1</span>');
  }

  function runSearch(rawQuery) {
    const query = rawQuery.trim();
    const resultsEl = document.getElementById('searchResults');
    const clearBtn = document.getElementById('searchClear');
    const input = document.getElementById('globalSearch');
    clearBtn.hidden = !query;
    searchFocusIdx = -1;

    if (!query) {
      resultsEl.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      return;
    }

    const qLower = query.toLowerCase();
    const tokens = qLower.split(/\s+/).filter(Boolean);

    const matches = searchIndex
      .map(entry => {
        const titleLower = entry.title.toLowerCase();
        const textLower = entry.text.toLowerCase();
        let score = 0;
        for (const tok of tokens) {
          if (titleLower.includes(tok)) score += 6;
          else if (textLower.includes(tok)) score += 2;
          else return null;
        }
        return { entry, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    input.setAttribute('aria-expanded', 'true');
    resultsEl.hidden = false;

    if (!matches.length) {
      resultsEl.innerHTML = `<div class="search-empty">No matches found for "<strong>${escapeHtml(query)}</strong>". Try terms like <code>CORS</code>, <code>branch</code>, <code>JSON</code>, or <code>debugging</code>.</div>`;
      return;
    }

    resultsEl.innerHTML = `
      <div class="search-meta">${matches.length} result${matches.length === 1 ? '' : 's'} — click or press Enter to jump</div>
      ${matches.map(({ entry }, i) => {
        const idx = entry.text.toLowerCase().indexOf(tokens[0]);
        const start = Math.max(0, idx - 32);
        const snippetRaw = (start > 0 ? '…' : '') + entry.text.slice(start, start + 130).trim() + (start + 130 < entry.text.length ? '…' : '');
        return `
          <button type="button" class="search-result-item" role="option" data-search-idx="${i}" data-jump-section="${entry.section}" data-jump-item="${entry.itemId || ''}">
            <div class="search-result-top">
              <span class="search-result-title">${highlightMatch(entry.title, query)}</span>
              <span class="search-result-section">${escapeHtml(entry.sectionLabel)}</span>
            </div>
            <span class="search-result-snippet">${highlightMatch(snippetRaw, query)}</span>
          </button>
        `;
      }).join('')}
    `;
  }

  /* ------------------------------------------------------------------------
     NAVIGATION, SCROLL-SPY & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function setActiveNav(sectionId) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const isMatch = link.dataset.navLink === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const sec = document.getElementById(sectionId);
    if (sec && sec.dataset.sectionTitle) {
      document.getElementById('activeBreadcrumb').textContent = sec.dataset.sectionTitle;
    }
  }

  function setupScrollSpy() {
    const sections = [...document.querySelectorAll('.doc-section')];
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) {
        setActiveNav(visible[0].target.id);
      }
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0.05, 0.25, 0.5] });

    sections.forEach(s => observer.observe(s));
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  }

  function setupScrollEffects() {
    const progress = document.getElementById('readingProgress');
    const backBtn = document.getElementById('backToTop');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
        backBtn.hidden = scrollTop < 480;
        ticking = false;
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION & WIRING
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Global click delegation
    document.addEventListener('click', event => {
      // Jump links (sidebar, hero buttons, quick cards, footer)
      const navLink = event.target.closest('[data-nav-link], [data-jump-to]');
      if (navLink) {
        event.preventDefault();
        const sectionId = navLink.dataset.navLink || navLink.dataset.jumpTo;
        smoothJumpTo(sectionId);
        return;
      }

      // Search result click
      const searchItem = event.target.closest('.search-result-item');
      if (searchItem) {
        const section = searchItem.dataset.jumpSection;
        const itemId = searchItem.dataset.jumpItem || null;
        document.getElementById('searchResults').hidden = true;
        document.getElementById('globalSearch').setAttribute('aria-expanded', 'false');
        smoothJumpTo(section, itemId);
        return;
      }

      // Copy buttons (encoded, direct text, or prompt ID)
      const copyBtn = event.target.closest('.btn-copy');
      if (copyBtn) {
        if (copyBtn.dataset.copyEncoded) {
          copyToClipboard(decodeURIComponent(copyBtn.dataset.copyEncoded), copyBtn);
        } else if (copyBtn.dataset.copyText) {
          copyToClipboard(copyBtn.dataset.copyText, copyBtn);
        } else if (copyBtn.dataset.copyPrompt) {
          const allPrompts = getAllPromptEntries();
          const promptObj = allPrompts.find(p => p.id === copyBtn.dataset.copyPrompt);
          if (promptObj) copyToClipboard(applyPlaceholders(promptObj.prompt), copyBtn);
        }
        return;
      }

      // Custom prompt edit / delete
      const editPromptBtn = event.target.closest('[data-edit-prompt]');
      if (editPromptBtn) {
        const cp = customPrompts.find(p => p.id === editPromptBtn.dataset.editPrompt);
        if (cp) openCustomPromptForm(cp);
        return;
      }

      const deletePromptBtn = event.target.closest('[data-delete-prompt]');
      if (deletePromptBtn) {
        const id = deletePromptBtn.dataset.deletePrompt;
        const key = `prompt:${id}`;
        if (pendingDeleteKey !== key) {
          setPendingDelete(key);
          renderPrompts();
          return;
        }
        pendingDeleteKey = null;
        clearTimeout(pendingDeleteTimer);
        customPrompts = customPrompts.filter(p => p.id !== id);
        saveCustomPrompts();
        updatePromptCountBadge();
        renderPromptFilters();
        renderPrompts();
        buildSearchIndex();
        if (document.getElementById('cpEditId').value === id) closeCustomPromptForm();
        setCustomPromptFeedback('Custom prompt deleted.', 'ok');
        showToast('Custom prompt deleted');
        return;
      }

      // Task filter pills
      const taskFilterBtn = event.target.closest('[data-task-filter]');
      if (taskFilterBtn) {
        activeTaskFilter = taskFilterBtn.dataset.taskFilter;
        document.querySelectorAll('[data-task-filter]').forEach(btn => {
          const active = btn === taskFilterBtn;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        renderTasks();
        return;
      }

      // Task edit / delete
      const editTaskBtn = event.target.closest('[data-edit-task]');
      if (editTaskBtn) {
        const task = tasks.find(t => t.id === editTaskBtn.dataset.editTask);
        if (task) {
          document.getElementById('taskEditId').value = task.id;
          document.getElementById('taskTitle').value = task.title;
          document.getElementById('taskOwner').value = task.owner || '';
          document.getElementById('taskNotes').value = task.notes || '';
          document.getElementById('taskFormHeading').textContent = 'Edit Task';
          document.getElementById('taskSubmitBtn').textContent = 'Save Changes';
          document.getElementById('taskCancelBtn').hidden = false;
          document.getElementById('taskFormError').hidden = true;
          document.getElementById('taskTitle').focus();
          document.getElementById('taskForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      const deleteTaskBtn = event.target.closest('[data-delete-task]');
      if (deleteTaskBtn) {
        const id = deleteTaskBtn.dataset.deleteTask;
        const key = `task:${id}`;
        if (pendingDeleteKey !== key) {
          setPendingDelete(key);
          renderTasks();
          return;
        }
        pendingDeleteKey = null;
        clearTimeout(pendingDeleteTimer);
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        buildSearchIndex();
        if (document.getElementById('taskEditId').value === id) resetTaskForm();
        showToast('Task deleted');
        return;
      }

      // Prompt card toggle
      const promptToggle = event.target.closest('[data-toggle-prompt]');
      if (promptToggle) {
        const card = document.getElementById(promptToggle.dataset.togglePrompt);
        if (card) {
          const isOpen = card.classList.toggle('open');
          promptToggle.setAttribute('aria-expanded', String(isOpen));
          promptToggle.querySelector('span').textContent = isOpen ? 'Hide Prompt' : 'View Prompt';
        }
        return;
      }

      // Accordion toggle
      const accTrigger = event.target.closest('.accordion-trigger');
      if (accTrigger) {
        const item = accTrigger.closest('.accordion-item');
        const isOpen = item.classList.toggle('open');
        accTrigger.setAttribute('aria-expanded', String(isOpen));
        return;
      }

      // Filter pills
      const promptCatBtn = event.target.closest('[data-prompt-cat]');
      if (promptCatBtn) {
        activePromptCategory = promptCatBtn.dataset.promptCat;
        renderPromptFilters();
        renderPrompts();
        return;
      }

      const mcCatBtn = event.target.closest('[data-mc-cat]');
      if (mcCatBtn) {
        activeMasterclassCategory = mcCatBtn.dataset.mcCat;
        renderMasterclassFilters();
        renderMasterclass();
        return;
      }

      const trCatBtn = event.target.closest('[data-tr-cat]');
      if (trCatBtn) {
        activeTroubleCategory = trCatBtn.dataset.trCat;
        renderTroubleFilters();
        renderTroubleshooting();
        return;
      }

      // Architecture diagram node
      const archBtn = event.target.closest('.arch-node');
      if (archBtn) {
        activeArchNode = archBtn.dataset.archNode;
        renderArchDetail();
        return;
      }

      // Close search dropdown if clicking outside
      if (!event.target.closest('.topbar-search')) {
        document.getElementById('searchResults').hidden = true;
        document.getElementById('globalSearch').setAttribute('aria-expanded', 'false');
      }
    });

    // Checklists persistence & Task completion toggle
    document.addEventListener('change', event => {
      const taskCb = event.target.closest('input[data-task-toggle]');
      if (taskCb) {
        const task = tasks.find(t => t.id === taskCb.dataset.taskToggle);
        if (task) {
          task.completed = taskCb.checked;
          task.updatedAt = new Date().toISOString();
          saveTasks();
          renderTasks();
        }
        return;
      }

      const cb = event.target.closest('input[data-check-id]');
      if (!cb) return;
      checklistState[cb.dataset.checkId] = cb.checked;
      cb.closest('.check-item').classList.toggle('done', cb.checked);
      saveChecklistState();
      updateReadinessMeter();
    });

    // Mobile drawer controls
    document.getElementById('menuToggle').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebarClose').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMobileSidebar();
    });

    // Keep mobile search placeholder crisp and readable
    const syncSearchPlaceholder = () => {
      const input = document.getElementById('globalSearch');
      if (!input) return;
      input.placeholder = window.innerWidth <= 760
        ? 'Search prompts, Git, APIs, errors...'
        : 'Search prompts, Git commands, APIs, errors...';
    };
    syncSearchPlaceholder();
    window.addEventListener('resize', syncSearchPlaceholder);

    // Hero search shortcut
    document.getElementById('heroSearchTrigger').addEventListener('click', () => {
      const input = document.getElementById('globalSearch');
      input.focus();
      input.select();
    });

    // Global search input & keyboard nav
    const searchInput = document.getElementById('globalSearch');
    const searchResults = document.getElementById('searchResults');
    searchInput.addEventListener('input', e => runSearch(e.target.value));
    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim()) runSearch(searchInput.value);
    });
    searchInput.addEventListener('keydown', e => {
      const items = [...searchResults.querySelectorAll('.search-result-item')];
      if (!items.length || searchResults.hidden) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchFocusIdx = (searchFocusIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('focused', i === searchFocusIdx));
        items[searchFocusIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchFocusIdx = (searchFocusIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('focused', i === searchFocusIdx));
        items[searchFocusIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && searchFocusIdx >= 0) {
        e.preventDefault();
        items[searchFocusIdx].click();
      } else if (e.key === 'Escape') {
        searchResults.hidden = true;
        searchInput.blur();
      }
    });

    document.getElementById('searchClear').addEventListener('click', () => {
      searchInput.value = '';
      runSearch('');
      searchInput.focus();
    });

    // Global shortcuts: Ctrl+K / Cmd+K / "/" and Escape
    document.addEventListener('keydown', e => {
      const tag = document.activeElement?.tagName;
      const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === '/' && !inField) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape') {
        closeMobileSidebar();
        searchResults.hidden = true;
      }
    });

    // Placeholder auto-filler
    const fillerFields = document.getElementById('fillerFields');
    const toggleFillerBtn = document.getElementById('toggleFillerBtn');
    toggleFillerBtn.addEventListener('click', () => {
      const willShow = fillerFields.hidden;
      fillerFields.hidden = !willShow;
      toggleFillerBtn.setAttribute('aria-expanded', String(willShow));
      toggleFillerBtn.textContent = willShow ? 'Hide Fields' : 'Customize Fields';
    });

    fillerFields.addEventListener('input', e => {
      const input = e.target.closest('input[data-placeholder-key]');
      if (!input) return;
      placeholderValues[input.dataset.placeholderKey] = input.value;
      refreshPromptPreviews();
    });

    document.getElementById('resetFillerBtn').addEventListener('click', () => {
      placeholderValues = {};
      fillerFields.querySelectorAll('input').forEach(i => { i.value = ''; });
      refreshPromptPreviews();
      showToast('Placeholders reset to defaults');
    });

    // Expand / Collapse all controls
    function setAllPrompts(open) {
      document.querySelectorAll('#promptsContainer .prompt-card').forEach(card => {
        card.classList.toggle('open', open);
        const btn = card.querySelector('.prompt-toggle');
        if (btn) {
          btn.setAttribute('aria-expanded', String(open));
          btn.querySelector('span').textContent = open ? 'Hide Prompt' : 'View Prompt';
        }
      });
    }
    function setAllAccordions(containerId, open) {
      document.querySelectorAll(`#${containerId} .accordion-item`).forEach(item => {
        item.classList.toggle('open', open);
        const btn = item.querySelector('.accordion-trigger');
        if (btn) btn.setAttribute('aria-expanded', String(open));
      });
    }

    document.getElementById('promptsExpandAll').addEventListener('click', () => setAllPrompts(true));
    document.getElementById('promptsCollapseAll').addEventListener('click', () => setAllPrompts(false));
    document.getElementById('gitExpandAll').addEventListener('click', () => setAllAccordions('gitContainer', true));
    document.getElementById('gitCollapseAll').addEventListener('click', () => setAllAccordions('gitContainer', false));
    document.getElementById('masterclassExpandAll').addEventListener('click', () => setAllAccordions('masterclassContainer', true));
    document.getElementById('masterclassCollapseAll').addEventListener('click', () => setAllAccordions('masterclassContainer', false));
    document.getElementById('troubleExpandAll').addEventListener('click', () => setAllAccordions('troubleshootingContainer', true));
    document.getElementById('troubleCollapseAll').addEventListener('click', () => setAllAccordions('troubleshootingContainer', false));

    // Dedicated copy buttons
    document.getElementById('copyGitignoreBtn').addEventListener('click', e => copyToClipboard(DATA.gitignoreTemplate, e.currentTarget));
    document.getElementById('copyEnvBtn').addEventListener('click', e => copyToClipboard(DATA.envTemplate, e.currentTarget));
    document.getElementById('copyStandupBtn').addEventListener('click', e => copyToClipboard(DATA.standupTemplate, e.currentTarget));

    // Checklist reset buttons
    function resetGroup(items, containerId, label) {
      items.forEach(i => { delete checklistState[i.id]; });
      saveChecklistState();
      renderChecklist(containerId, items);
      showToast(`${label} reset`);
    }
    document.getElementById('resetRoadmapBtn').addEventListener('click', () => resetGroup(DATA.roadmap, 'roadmapChecklist', 'Roadmap'));
    document.getElementById('resetIntegrationBtn').addEventListener('click', () => resetGroup(DATA.integrationChecklist, 'integrationChecklist', 'Integration checklist'));
    document.getElementById('resetCheckpointsBtn').addEventListener('click', () => resetGroup(DATA.checkpoints, 'checkpointsList', 'Checkpoints'));

    // Custom Prompt Manager controls
    document.getElementById('toggleCustomPromptFormBtn').addEventListener('click', () => {
      const wrap = document.getElementById('customPromptFormWrap');
      if (wrap.hidden) openCustomPromptForm();
      else closeCustomPromptForm();
    });
    document.getElementById('cpCancelBtn').addEventListener('click', closeCustomPromptForm);

    document.getElementById('customPromptForm').addEventListener('submit', e => {
      e.preventDefault();
      const editId = document.getElementById('cpEditId').value.trim();
      const title = document.getElementById('cpTitle').value.trim();
      const category = document.getElementById('cpCategory').value.trim();
      const prompt = document.getElementById('cpText').value.trim();
      const err = document.getElementById('cpFormError');

      if (!title || !category || !prompt) {
        err.hidden = false;
        err.textContent = 'Please fill in Title, Category, and Prompt Text.';
        return;
      }
      if (isDuplicatePrompt(title, prompt, editId || null)) {
        err.hidden = false;
        err.textContent = 'A prompt with this exact title and text already exists.';
        return;
      }
      err.hidden = true;
      err.textContent = '';

      const now = new Date().toISOString();
      if (editId) {
        const target = customPrompts.find(p => p.id === editId);
        if (target) {
          target.title = title.slice(0, 120);
          target.category = category.slice(0, 40);
          target.prompt = prompt;
          target.updatedAt = now;
        }
        saveCustomPrompts();
        setCustomPromptFeedback(`Updated "${title}".`, 'ok');
        showToast('Custom prompt updated');
      } else {
        customPrompts.unshift({
          id: makeId('cp'),
          title: title.slice(0, 120),
          category: category.slice(0, 40),
          prompt,
          createdAt: now,
          updatedAt: now
        });
        saveCustomPrompts();
        setCustomPromptFeedback(`Saved "${title}" locally in this browser.`, 'ok');
        showToast('Custom prompt saved');
      }

      updatePromptCountBadge();
      renderPromptFilters();
      renderPrompts();
      buildSearchIndex();
      closeCustomPromptForm();
    });

    document.getElementById('promptLocalSearch').addEventListener('input', e => {
      promptLocalSearchQuery = e.target.value;
      renderPrompts();
    });

    document.getElementById('exportPromptsBtn').addEventListener('click', exportCustomPrompts);
    const importFileInput = document.getElementById('importPromptsFile');
    document.getElementById('importPromptsBtn').addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });
    importFileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (file) importCustomPromptsFile(file);
    });

    // AI Prompt Builder controls
    document.getElementById('promptBuilderForm').addEventListener('submit', e => {
      e.preventDefault();
      buildStructuredPrompt();
    });
    document.getElementById('pbLoadExampleBtn').addEventListener('click', loadBuilderExample);
    document.getElementById('pbClearBtn').addEventListener('click', () => {
      clearBuilder();
      showToast('Prompt builder cleared');
    });
    document.getElementById('pbCopyBtn').addEventListener('click', e => {
      if (generatedPromptText) copyToClipboard(generatedPromptText, e.currentTarget);
    });

    // Hackathon Task Tracker controls
    document.getElementById('taskForm').addEventListener('submit', e => {
      e.preventDefault();
      const editId = document.getElementById('taskEditId').value.trim();
      const title = document.getElementById('taskTitle').value.trim();
      const owner = document.getElementById('taskOwner').value.trim();
      const notes = document.getElementById('taskNotes').value.trim();
      const err = document.getElementById('taskFormError');

      if (!title) {
        err.hidden = false;
        err.textContent = 'Please enter a task title.';
        return;
      }
      err.hidden = true;
      err.textContent = '';

      const now = new Date().toISOString();
      if (editId) {
        const task = tasks.find(t => t.id === editId);
        if (task) {
          task.title = title.slice(0, 120);
          task.owner = owner.slice(0, 30);
          task.notes = notes.slice(0, 240);
          task.updatedAt = now;
        }
        saveTasks();
        showToast('Task updated');
      } else {
        tasks.push({
          id: makeId('task'),
          title: title.slice(0, 120),
          owner: owner.slice(0, 30),
          notes: notes.slice(0, 240),
          completed: false,
          createdAt: now,
          updatedAt: now
        });
        saveTasks();
        showToast('Task added');
      }

      resetTaskForm();
      renderTasks();
      buildSearchIndex();
    });

    document.getElementById('taskCancelBtn').addEventListener('click', resetTaskForm);

    document.getElementById('resetTasksBtn').addEventListener('click', e => {
      const btn = e.currentTarget;
      if (!btn.dataset.confirming) {
        btn.dataset.confirming = '1';
        btn.classList.add('confirming');
        btn.textContent = 'Confirm Reset?';
        setPendingDelete('reset-tasks');
        return;
      }
      delete btn.dataset.confirming;
      btn.classList.remove('confirming');
      btn.textContent = 'Restore Defaults';
      pendingDeleteKey = null;
      clearTimeout(pendingDeleteTimer);
      tasks = createStarterTasks();
      saveTasks();
      resetTaskForm();
      renderTasks();
      buildSearchIndex();
      showToast('Starter tasks restored');
    });

    // Back to top
    document.getElementById('backToTop').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  function init() {
    updatePromptCountBadge();
    document.getElementById('navCountGit').textContent = DATA.gitTopics.length;
    document.getElementById('navCountMasterclass').textContent = DATA.masterclass.length;
    document.getElementById('navCountTroubleshooting').textContent = DATA.troubleshooting.length;

    renderHome();
    renderPromptFilters();
    renderPrompts();
    renderGit();
    renderMasterclassFilters();
    renderMasterclass();
    renderIntegration();
    renderTroubleFilters();
    renderTroubleshooting();
    renderWorkflow();
    renderTasks();
    buildSearchIndex();
    bindEvents();
    setupScrollSpy();
    setupScrollEffects();

    // Respect URL hash on initial load
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && document.getElementById(initialHash)) {
      setActiveNav(initialHash);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
