# AGENTS.md - Multi-Agent Context

> **Purpose:** File này cung cấp context chung cho tất cả AI agents (Claude, Codex, Cursor, Copilot...) làm việc trên project StudyGo Expo.

## 🎯 Project Mission

Xây dựng ứng dụng **StudyGo** - nền tảng quản lý học tập cho học sinh (10-18 tuổi) và giáo viên, tập trung vào:
- Task Tracking với UI đầy màu sắc
- Course Management hiệu quả
- Progress Insights với biểu đồ trực quan

## 🤖 Agent Roles & Responsibilities

### Architecture Agent (Claude/You are here)
- Định nghĩa folder structure, tech stack decisions
- Review code quality, architecture compliance
- Tạo và maintain CLAUDE.md, AGENTS.md

### Feature Agent (Claude Code / Cursor)
- Implement features theo PLAN.md
- Tuân thủ Clean Architecture + Redux Toolkit
- Viết unit/component tests cho code mình viết

### Code Review Agent (Any LLM)
- Kiểm tra conventions trong CLAUDE.md
- Phát hiện code smells, anti-patterns
- Verify error handling đúng strategy

### DevOps Agent (GitHub Copilot / Codex)
- EAS Build configuration
- Firebase setup scripts
- Environment configs (.env)

## 📋 Shared Context (All Agents Must Know)

### Tech Stack (Immutable Decisions)
| Layer | Technology | Reason |
|-------|------------|--------|
| Framework | Expo SDK 50+ | Managed workflow, nhanh cho MVP |
| Language | TypeScript | Type safety, better DX |
| State | Redux Toolkit + RTK Query | Caching, type-safe, less boilerplate |
| Backend | Firebase | Realtime DB, Auth, Storage có sẵn |
| Charts | react-native-chart-kit | Hỗ trợ pie/bar/line charts |
| Navigation | Expo Router hoặc React Navigation 6 | File-based hoặc traditional |
| Notifications | Expo Push Notifications | Dễ tích hợp hơn FCM raw |

### Critical Files Map
```
CLAUDE.md       → Architecture rules, conventions (READ FIRST)
PLAN.md         → Implementation roadmap (CHECK BEFORE STARTING)
PRD.md          → Requirements bible (REFER WHEN UNSURE)
app/            → Expo Router screens (hoặc src/features/)
src/core/       → Shared code, DON'T break without discussion
src/features/   → Feature code, safe to modify/add
```

### Do's and Don'ts (Cross-Agent Agreement)

**✅ Always:**
- Đọc CLAUDE.md trước khi generate code
- Chạy `npm test` hoặc `yarn test` trước khi commit
- Viết tests cho business logic (services/hooks)
- Dùng `React.FC` hoặc arrow function cho components
- Xử lý errors theo Error Handling Strategy trong CLAUDE.md

**❌ Never:**
- Commit file `.env`, `google-services.json`, `GoogleService-Info.plist`
- Hardcode colors, strings, API keys
- Gọi Firebase trực tiếp từ components
- Tạo circular dependencies giữa features
- Sửa code trong `src/core/` mà không có lý do chính đáng
- Dùng `any` type trong TypeScript

## 🔄 Agent Handoff Protocol

Khi chuyển giao công việc giữa các agents:

1. **Update PLAN.md** - Đánh dấu tasks completed/in-progress
2. **Commit với message chuẩn** - Conventional Commits format
3. **Ghi lại decisions** - Nếu có thay đổi architecture → update CLAUDE.md
4. **Test trước khi handoff** - `npm test` phải pass

## 📊 Progress Tracking

Agents check PLAN.md để biết:
- Phase nào đang thực hiện
- Feature nào đã xong / đang làm / chưa bắt đầu
- Dependencies giữa các features

## 🆘 When in Doubt

1. Check PRD.md → Requirements có yêu cầu không?
2. Check CLAUDE.md → Convention là gì?
3. Check PLAN.md → Có trong roadmap không?
4. Ask user → Nếu vẫn không rõ

---

**Last updated:** 2026-05-02 by Architecture Agent
**Version:** 3.0 (Expo)
