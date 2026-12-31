You are a senior product engineer working inside my EXISTING application:


TASK
Add a new, fully integrated roadmap/tracker named “AI Engineering Mastery” (or “AI Engineering — Deep Dive”) to the existing app. Do not create a separate app, do not replace existing roadmap content, and do not break existing routes, styling, data, progress, or components. First inspect the repository, current data model, routing, UI components, state persistence, and existing roadmap conventions. Reuse the existing architecture and design system.

CURRICULUM INPUT
Use the attached workbook “AI_Engineering_Mastery_Tracker.xlsx” as the curriculum source of truth. It combines:
- The 16-level / 286-session CampusX roadmap structure (L0–L15).
- My handwritten topics: AI history; deep learning, NLP and backpropagation; neural networks and PyTorch; optional RNN/LSTM/sequence models and CNNs; coding attention; vanilla attention and variants; KV cache, MQA, GQA, MLA and DSA; Hugging Face datasets/models/spaces/blogs/courses; LLM observability/tracing; vector databases and RAG; context engineering and summarization; agents from first principles; agent frameworks; memory; MCP; computer-use and multimodal agents; fine-tuning; SFT; RL fine-tuning; evals/testing agents; advanced topics; voice/image/video.
- Additional prerequisites and production skills: Python, math, classical ML, APIs, SQL, Docker, backend engineering, security, inference optimization, system design, LLMOps, cloud deployment, interview preparation.
Preserve all workbook topics and subtopics. Do not silently omit or merge them into vague headings. If curriculum data is seeded in code, make it normalized and easy to extend.

INFORMATION ARCHITECTURE
- Add the roadmap as a new selectable roadmap alongside existing roadmaps.
- Organize into phases and levels, with expandable modules and granular subtopics.
- Each subtopic should show: concise explanation/outcome, prerequisites, estimated effort (allow editable estimate), priority, free learning resources, research paper(s), practical task, and completion state.
- Add resource and research-paper detail links that open in a new tab safely.
- Distinguish “Core” from “Optional depth” and “Advanced”.
- Include the four handwritten projects: agent framework, RL fine-tuning + evaluation, Devin-style coding agent, memory framework. Also include the end-to-end RAG, MCP, multimodal, LLMOps and capstone projects from the workbook.
- Provide a dedicated “Research Library” view searchable by title, author, topic and level.
- Provide a “Free Resources” view searchable/filterable by topic and type.

TRACKING UX
- Status per subtopic: Not started, In progress, Completed, Skipped.
- Toggle/check off items; progress must update immediately.
- Show progress at subtopic, module, level, phase and whole-roadmap levels.
- Add filters: phase, level, priority, status, topic, resource type.
- Add search across topic/subtopic/resource/paper.
- Add notes, confidence (1–5), and last-studied date per subtopic.
- Add “Next recommended task” based on prerequisites and incomplete Core tasks; do not recommend a dependent topic before its prerequisites are completed or explicitly skipped.
- Add a study session mode: select a topic, show outcome/resources/paper/task, and mark progress.
- Support responsive desktop/mobile layouts, keyboard navigation, accessible labels, empty states and loading/error states.

DATA & PERSISTENCE
- Inspect existing persistence first and follow its current pattern. If a database exists, add safe migrations and seed data; otherwise use the current local persistence mechanism and design a clean repository abstraction.
- Persist progress across reloads and devices if the app already has authenticated server-side persistence.
- Do not overwrite existing user's progress. Use stable IDs and idempotent seeds/upserts.
- Keep curriculum content separate from user progress.
- Add export/import of progress as JSON or CSV if consistent with the app.
- Add validation and tests for seed integrity, progress calculations, filters, search, prerequisites and persistence.

DESIGN
- Match the existing app's visual language, navigation and typography. Keep the current UI recognizable.
- Use a clean curriculum dashboard with phase/level progress, compact cards or tables, expandable topic rows, clear status indicators and useful empty states.
- Avoid an overwhelming single giant page. Use progressive disclosure and search.
- Add a clear “Start here” path for beginners and an option to mark known material as already understood.

QUALITY GATES
1. Inspect before editing; report the current architecture briefly.
2. Implement in small steps and preserve existing functionality.
3. Verify every workbook row appears exactly once or has an explicitly documented mapping.
4. Test progress calculations, persistence, filters, responsive layout and existing roadmap regression.
5. Run lint, typecheck, tests and production build; fix failures caused by your changes.
6. Do not claim deployment is complete unless the app is actually deployed and the resulting URL is verified.
7. At completion, provide changed files, schema/migration details, test results, and any remaining limitations.

IMPORTANT
The workbook's resource and paper URLs are curated starting points. Keep links editable and allow adding more resources/papers to any topic later. Do not invent resource links. The new roadmap must be additive and backward-compatible.