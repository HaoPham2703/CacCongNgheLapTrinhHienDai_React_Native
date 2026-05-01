# PLAN.md - StudyGo Implementation Roadmap

> **Status:** 🚧 In Progress | **Last Updated:** 2026-05-02
> **Methodology:** Vertical Slice / Feature-based development

## 🎯 Project Goals (from PRD)

- **MVP Launch:** 12 tuần (3 tháng)
- **Target Users:** 1,000 trong 6 tháng
- **Retention Rate:** > 60% sau 3 tháng
- **Platform:** iOS (14.0+) & Android (10.0+)

---

## 📋 Phase 0: Project Setup (Tuần 1 - 3 ngày)

### Tasks
- [x] Tạo PRD.md
- [x] Tạo CLAUDE.md (Architecture & Conventions)
- [x] Tạo AGENTS.md (Multi-agent Context)
- [x] Tạo README.md
- [x] Tạo PLAN.md (this file)
- [ ] Khởi tạo Expo project
  ```bash
  npx create-expo-app studygo --template blank-typescript
  cd studygo
  ```
- [ ] Cấu hình Firebase project (dev/staging/prod)
- [ ] Cài đặt dependencies cơ bản (Redux Toolkit, Expo Router, Firebase packages)
- [ ] Setup folder structure theo feature-first (app/ cho Expo Router, src/ cho code)
- [ ] Cấu hình TypeScript paths (alias)
- [ ] Tạo `.env.example` và cấu hình environment với expo-constants
- [ ] Setup `.gitignore` cho Expo + Firebase
- [ ] Cấu hình ESLint + Prettier
- [ ] Cấu hình EAS Build (eas.json)
- [ ] Initial commit

**Deliverable:** Project có thể chạy được với `npx expo start`

---

## 🔐 Phase 1: Authentication (Tuần 2 - 5 ngày)

### Vertical Slice: Auth Feature

**Types:**
- [ ] Tạo `User` interface (id, email, name, role, avatar)
- [ ] Tạo `UserRole` enum (student, teacher)

**Services Layer:**
- [ ] `authService.ts` - Firebase Auth wrapper
- [ ] Email/Password sign in/up functions
- [ ] Google Sign-In integration (expo-auth-session hoặc @react-native-google-signin)
- [ ] Token management

**Redux Layer:**
- [ ] `authSlice.ts` - auth state management
- [ ] `authApi.ts` (RTK Query) - auth endpoints

**Components (Expo Router):**
- [ ] `app/(auth)/_layout.tsx` - auth group layout
- [ ] `app/(auth)/login.tsx` - Login screen (Email/Password với react-hook-form)
- [ ] `app/(auth)/register.tsx` - Register screen với role selection
- [ ] Splash screen với StudyGo logo animation (Lottie)

**Hooks:**
- [ ] `useAuth()` - auth state & actions

**Tests:**
- [ ] Unit tests cho authService
- [ ] Component tests cho Login/Register forms

**Deliverable:** User có thể đăng nhập/đăng ký với role cụ thể

---

## 🏠 Phase 2: Dashboard (Tuần 3-4 - 10 ngày)

### Vertical Slice: Dashboard Feature (Shared cho cả 2 roles)

**Types:**
- [ ] `DashboardData` interface
- [ ] `TaskSummary`, `CourseSummary`, `Notification` types

**Services Layer:**
- [ ] `dashboardService.ts` - fetch dashboard data từ Firestore

**Redux Layer:**
- [ ] `dashboardSlice.ts`
- [ ] `dashboardApi.ts` (RTK Query)

**Components (Student) - Expo Router:**
- [ ] `app/(tabs)/index.tsx` - Onboarding screen (từ studygo.html Phone 1)
  - Brand: "✦ StudyGo" với font-weight 700
  - Hero image: gradient #c89aff → #a378ff với emoji 🎧
  - Floating tags: "Your Productivity Starts Here" (left & right)
  - Emoji bubbles: 😊 (top-left), 📚 (bottom-right)
  - Headline: "Thrilled to Join Your *Learning* Journey!"
  - Subtext: "Excited to join your journey..."
  - CTA: "✓ Continue" button với arrow ›
- [ ] `app/(tabs)/dashboard.tsx` - Dashboard screen (từ studygo.html Phone 2)
  - Top bar: avatar (gradient #ffb88c → #ff7a59) + name "Ridoy" + Beginner tag
  - Icons: 🔔 (notification), 🔒 (settings)
  - Greeting: "Hi, Ready to Learn? 👋"
  - Tabs: All | To Do | In Progress | Due | O
  - Stats Grid (2x2): Tasks Today (📋, orange), In Progress (📅, blue), Completed (✅, green), Upcoming (⏰, yellow)
  - "Complete Task" section với mini-cards (Tasks/Notes) + pills (Math, Bangla)
  - Bottom tab navigation: 🏠 | 💬 | + (FAB) | 📊 | 👤
- [ ] `app/(tabs)/dashboard.tsx` - Dashboard screen (từ studygo.html Phone 2)
  - Top bar với avatar + name + icons (🔔, ⚙️)
  - Greeting: "Hi, Ready to Learn? 👋"
  - Tabs: All | To Do | In Progress | Due | O
  - Stats Grid (4 cards): Tasks Today (📋), In Progress (📅), Completed (✅), Upcoming (⏰)
  - "Complete Task" section với mini-cards (Tasks/Notes) + pills (Math, Bangla)
  - Bottom tab navigation với FAB (+) ở giữa

**Components (Teacher) - Expo Router:**
- [ ] Class overview section (số học sinh, khóa học)
- [ ] Course cards đang dạy
- [ ] Alerts section (học sinh chưa nộp bài, điểm thấp)
- [ ] Class progress chart

**Navigation (Expo Router):**
- [ ] `app/(tabs)/_layout.tsx` - Bottom tab navigator
- [ ] Role-based tabs (student/teacher views in same navigator)
- [ ] Redirect logic (auth → tabs, chưa login → auth)

**Hooks:**
- [ ] `useDashboard()` - dashboard data & actions

**Tests:**
- [ ] Component tests cho Dashboard UI components

**Deliverable:** User thấy dashboard sau khi login, nội dung khác nhau theo role

---

## ✅ Phase 3: Task Tracking (Tuần 5-6 - 10 ngày)

### Vertical Slice: Tasks Feature

**Types:**
- [ ] `Task` interface (id, title, description, courseId, deadline, priority, status, assignedTo)
- [ ] `TaskStatus` enum (pending, inProgress, completed)
- [ ] `TaskPriority` enum (low, medium, high)

**Services Layer:**
- [ ] `tasksService.ts` - CRUD operations với Firestore
- [ ] Firestore listeners (realtime updates)
- [ ] `taskNotifications.ts` - Expo Push Notifications cho deadline

**Redux Layer:**
- [ ] `tasksSlice.ts`
- [ ] `tasksApi.ts` (RTK Query với tags cho caching)

**Components (Student) - Expo Router:**
- [ ] `app/(tabs)/tasks.tsx` - Task List screen với tabs (Đang làm | Sắp đến hạn | Đã xong)
- [ ] `app/(modal)/task-detail.tsx` - Task Detail screen (modal)
- [ ] Task Card component (màu theo priority, hiển thị deadline)
- [ ] Calendar view (react-native-calendars) để xem task theo ngày
- [ ] Swipe actions để complete/delete

**Components (Teacher):**
- [ ] Create Task screen (chọn lớp, deadline, điểm số, mô tả)
- [ ] Task statistics component (tỷ lệ hoàn thành)
- [ ] Remind students button

**Hooks:**
- [ ] `useTasks()` - tasks state & actions
- [ ] `useTaskFilters()` - filter by status/priority

**Features:**
- [ ] Push notification nhắc nhở deadline (Expo Push Notifications)
- [ ] Animation khi hoàn thành task (Lottie confetti)

**Tests:**
- [ ] Unit tests cho Task types & service
- [ ] Component tests cho TaskList, TaskCard

**Deliverable:** Học sinh quản lý được tasks, Giáo viên tạo được tasks

---

## 📚 Phase 4: Course Management (Tuần 7-8 - 10 ngày)

### Vertical Slice: Courses Feature

**Types:**
- [ ] `Course` interface (id, title, description, teacherId, students[], coverImage, subjects[])
- [ ] `Lesson` interface (id, courseId, title, content, order)
- [ ] `Material` interface (id, lessonId, type: pdf/video/link, url)

**Services Layer:**
- [ ] `coursesService.ts` - CRUD operations
- [ ] Upload cover image to Firebase Storage (expo-image-picker)
- [ ] File upload cho materials (expo-document-picker)

**Redux Layer:**
- [ ] `coursesSlice.ts`
- [ ] `coursesApi.ts` (RTK Query)

**Components (Student) - Expo Router:**
- [ ] `app/(tabs)/courses.tsx` - Course List screen (grid view với cover images)
- [ ] `app/(modal)/course-detail.tsx` - Course Detail screen (từ studygo.html Phone 3)
  - Cover gradient header (#d4d4d4 → #b3b3b3)
  - Circular course icon (✦) với border trắng, box-shadow
  - Course title + handle (@studygo)
  - Info Grid (4 cards): Subject (📖), Lessons (📚), Teacher (👤), Fee (💰)
  - Description section với "Read More" link
  - Course Goals list (bullet points, green dots, muted items)
  - "Buy Now" button (hoặc "Enroll" cho app thực tế)

**Components (Teacher):**
- [ ] Create Course screen (form với image picker - expo-image-picker)
- [ ] Manage Students screen (add/remove students)
- [ ] Add Lesson form
- [ ] Upload Material (expo-document-picker)

**Hooks:**
- [ ] `useCourses()` - courses state & actions
- [ ] `useCourseProgress()` - progress tracking

**Tests:**
- [ ] Unit tests cho Course types & service
- [ ] Component tests cho CourseList, CourseDetail

**Deliverable:** Giáo viên tạo được khóa học, Học sinh xem được bài học và tài liệu

---

## 📊 Phase 5: Progress Insights (Tuần 9-10 - 10 ngày)

### Vertical Slice: Progress Feature

**Types:**
- [ ] `Progress` interface (userId, courseId, completionRate, scores[], timeSpent)
- [ ] `Badge` interface (id, title, description, icon, condition)
- [ ] `ChartData` types cho các biểu đồ

**Services Layer:**
- [ ] `progressService.ts` - aggregate data từ tasks & courses
- [ ] Firebase Analytics events logging
- [ ] Badge awarding logic

**Redux Layer:**
- [ ] `progressSlice.ts`
- [ ] `progressApi.ts` (RTK Query)

**Components (Student) - Expo Router:**
- [ ] `app/(tabs)/progress.tsx` - Progress Dashboard với charts:
  - Pie chart: Task completion ratio (react-native-chart-kit)
  - Bar chart: Quiz scores
  - Line chart: Study time per week
- [ ] Badges collection screen (earned vs locked)
- [ ] Filter theo Tuần/Tháng/Học kỳ

**Components (Teacher):**
- [ ] Class Progress overview
  - Pie chart: Participation rate
  - Bar chart: Score distribution
  - Line chart: Class avg score over time
- [ ] Student detail progress (tap vào học sinh)
- [ ] Export report as PDF (expo-print)

**Hooks:**
- [ ] `useProgress()` - progress data & calculations
- [ ] `useBadges()` - badge state & awards

**Features:**
- [ ] Gamification: Huy hiệu khi đạt cột mốc (10 tasks, 100% course...)
- [ ] Real-time updates (Firestore listeners)

**Tests:**
- [ ] Unit tests cho Progress calculations
- [ ] Component tests cho Chart components

**Deliverable:** Biểu đồ và insights trực quan cho cả học sinh và giáo viên

---

## 👤 Phase 6: Profile & Settings (Tuần 11 - 5 ngày)

### Vertical Slice: Profile Feature

**Types:**
- [ ] `NotificationSettings` interface
- [ ] `UserProfile` interface (extends User)

**Services Layer:**
- [ ] `profileService.ts` - update user profile, upload avatar

**Redux Layer:**
- [ ] `profileSlice.ts`

**Components (Expo Router):**
- [ ] `app/(tabs)/profile.tsx` - Profile screen (avatar, name, email, role)
- [ ] Edit Profile (change name, avatar với expo-image-picker)
- [ ] Settings section:
  - Dark/Light mode toggle (context/redux)
  - Notification preferences
  - Language selection (future: Vietnamese/English)
- [ ] Help & Support section
- [ ] Logout button

**Hooks:**
- [ ] `useProfile()` - profile state & actions
- [ ] `useTheme()` - theme toggle

**Deliverable:** User có thể chỉnh sửa profile và cài đặt

---

## 🧪 Phase 7: Testing & Polish (Tuần 11-12 - 10 ngày)

### Testing
- [ ] Integration tests cho Auth flow (Jest + React Native Testing Library)
- [ ] Integration tests cho Task creation flow
- [ ] Integration tests cho Course enrollment flow
- [ ] Achieve > 70% test coverage cho services/hooks
- [ ] Manual testing trên real devices (iOS + Android)

### Polish
- [ ] Loading states & error states cho tất cả screens
- [ ] Pull-to-refresh trên lists (ScrollView/FlatList)
- [ ] Empty states (khi chưa có tasks/courses)
- [ ] Performance optimization (memo, useCallback, useMemo)
- [ ] Accessibility (accessibilityLabel cho screen readers)
- [ ] Keyboard handling (KeyboardAvoidingView)

### Beta Testing
- [ ] Release Beta qua Expo internal distribution hoặc EAS
- [ ] Thu thập feedback qua form
- [ ] Fix critical bugs

**Deliverable:** App ổn định, sẵn sàng cho launch

---

## 🚀 Phase 8: Deployment (Tuần 12 - 3 ngày)

### iOS
- [ ] Create App Store Connect app
- [ ] Configure app metadata, screenshots
- [ ] Build với EAS: `eas build --platform ios`
- [ ] Submit for review (qua EAS Submit hoặc Xcode)

### Android
- [ ] Create Google Play Console app
- [ ] Build với EAS: `eas build --platform android`
- [ ] Configure store listing
- [ ] Upload & Submit

### Post-Launch
- [ ] Monitor với Sentry hoặc Firebase Crashlytics
- [ ] Track Analytics (DAU, retention, feature usage)
- [ ] Respond to user reviews
- [ ] Plan v1.1 features (Gamification nâng cao, Leaderboard...)

**Deliverable:** StudyGo live trên App Store & Google Play

---

## 📊 Progress Tracker

| Phase | Tên | Status | Tuần | Completion |
|-------|-----|--------|------|------------|
| 0 | Project Setup | ✅ Done | 1 | 100% |
| 1 | Authentication | ⏳ Pending | 2 | 0% |
| 2 | Dashboard | ⏳ Pending | 3-4 | 0% |
| 3 | Task Tracking | ⏳ Pending | 5-6 | 0% |
| 4 | Course Management | ⏳ Pending | 7-8 | 0% |
| 5 | Progress Insights | ⏳ Pending | 9-10 | 0% |
| 6 | Profile & Settings | ⏳ Pending | 11 | 0% |
| 7 | Testing & Polish | ⏳ Pending | 11-12 | 0% |
| 8 | Deployment | ⏳ Pending | 12 | 0% |

---

## 🔗 Dependencies Between Phases

```
Phase 0 (Setup)
    ↓
Phase 1 (Auth) ←── Cần thiết cho tất cả phases sau
    ↓
Phase 2 (Dashboard) ←── Navigation & layout chung
    ↓
    ├──→ Phase 3 (Tasks) ←── Cần cho Progress Insights
    ├──→ Phase 4 (Courses) ←── Cần cho Progress Insights
    └──→ Phase 5 (Progress) ←── Phụ thuộc Tasks + Courses
                 ↓
         Phase 6 (Profile) ←── Độc lập, có thể làm song song
                 ↓
         Phase 7 (Testing) ←── Test tất cả features
                 ↓
         Phase 8 (Deploy) ←── Launch!
```

---

## 📝 Notes

- Mỗi phase là một Vertical Slice hoàn chỉnh (có thể demo được)
- Ưu tiên làm theo thứ tự để đảm bảo dependencies
- Có thể làm song song Phase 6 với Phase 5 nếu team đủ người
- Luôn chạy `npm test` và `npm run lint` trước khi commit
- Update PLAN.md này khi hoàn thành mỗi phase

---

**Last Updated:** 2026-05-02
**Next Review:** Cuối Tuần 2 (sau khi xong Phase 1)
