# CLAUDE.md - StudyGo Project Context

> **Role:** Bạn là Senior React Native/Expo Developer với 5+ năm kinh nghiệm. Hãy viết code sạch, tối ưu và dễ maintain.

## 📱 Project Overview

**StudyGo** - Ứng dụng quản lý học tập thông minh cho học sinh và giáo viên.

- **Platform:** iOS (14.0+) & Android (10.0+)
- **Framework:** Expo (Managed Workflow) với TypeScript
- **Language:** TypeScript
- **Backend:** Firebase (Auth, Firestore, Storage, FCM)
- **Architecture:** Feature-first với Clean Architecture + Redux Toolkit

## 🛠 Tech Stack Chi Tiết

### Frontend
- **Expo SDK:** >=50.0.0 (React Native 0.73+)
- **State Management:** Redux Toolkit + RTK Query (reactive, caching, type-safe)
- **Navigation:** Expo Router (file-based routing) hoặc React Navigation 6
- **HTTP/API:** Axios (interceptors, timeout, retry)

### Firebase Services (Expo-compatible)
- **Authentication:** Firebase Auth (Email/Password + Google Sign-In với expo-auth-session)
- **Database:** Cloud Firestore (NoSQL, realtime sync)
- **Storage:** Firebase Storage (tài liệu, ảnh khóa học)
- **Notifications:** Expo Push Notifications (thay vì FCM trực tiếp)
- **Analytics:** Firebase Analytics qua expo-firebase-analytics
- **Crashlytics:** Qua Sentry hoặc Firebase

### UI/UX Libraries
- **Charts:** react-native-chart-kit hoặc victory-native (biểu đồ cho Progress Insights)
- **Calendar:** react-native-calendars (task calendar view)
- **Animations:** react-native-reanimated + Lottie (animation khi hoàn thành task)
- **UI Components:** react-native-paper hoặc custom components
- **Theme:** styled-components hoặc custom theme context (gradient colors)
- **Icons:** @expo/vector-icons (dựa trên react-native-vector-icons)
- **Forms:** react-hook-form + zod validation

### UI Inspiration (from studygo.html)
- **Onboarding Screen:** Gradient background (#ffe8d6 → #f3d9ff → #ffffff), hero image với floating tags, CTA button với check icon
- **Dashboard:** Stats grid (4 cards: Tasks Today, In Progress, Completed, Upcoming), tabs (All/To Do/In Progress/Due), mini-cards cho task/notes, bottom nav với FAB
- **Course Detail:** Cover gradient, circular course icon, info grid (Subject/Lessons/Teacher/Fee), description, course goals list, "Buy Now" button

### Development Tools
- **Linting:** ESLint + Prettier
- **Testing:** Jest + React Native Testing Library
- **E2E:** Detox (optional)
- **Package Manager:** npm hoặc yarn

## 📂 Folder Structure (Feature-first)

```
app/                          # Expo Router (nếu dùng file-based routing)
├── _layout.tsx               # Root layout với providers
├── index.tsx                 # Splash/Redirect
├── (auth)/                   # Auth group
│   ├── _layout.tsx
│   ├── login.tsx
│   └── register.tsx
├── (tabs)/                   # Main tabs (sau khi login)
│   ├── _layout.tsx
│   ├── dashboard.tsx
│   ├── tasks.tsx
│   ├── courses.tsx
│   ├── progress.tsx
│   └── profile.tsx
└── (modal)/                  # Modal screens
    ├── task-detail.tsx
    └── course-detail.tsx

src/                          # Source code (feature-based)
├── core/                     # Shared kernel
│   ├── constants/           # App colors, strings, assets paths
│   ├── themes/              # Light/dark theme, gradient definitions
│   ├── utils/               # Formatters, validators, helpers
│   ├── services/            # Firebase init, shared services
│   └── components/          # Reusable components (custom buttons, cards)
│
├── features/                 # Vertical slices theo PRD
│   ├── auth/                # Login, Register, Role selection
│   │   ├── components/      # Auth-specific components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # Auth API calls
│   │   └── types/           # TypeScript types
│   │
│   ├── dashboard/           # Dashboard chung cho cả 2 roles
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── tasks/               # Task Tracking feature
│   │   ├── components/      # TaskList, TaskCard, TaskForm
│   │   ├── hooks/           # useTasks, useTaskActions
│   │   ├── services/        # tasksAPI (RTK Query)
│   │   └── types/           # Task, TaskStatus, TaskPriority
│   │
│   ├── courses/             # Course Management feature
│   │   ├── components/      # CourseList, CourseCard, LessonViewer
│   │   ├── hooks/
│   │   ├── services/        # coursesAPI
│   │   └── types/
│   │
│   ├── progress/            # Progress Insights feature
│   │   ├── components/      # Charts, Reports, Badges
│   │   ├── hooks/
│   │   └── types/
│   │
│   └── profile/             # User settings, notifications
│       ├── components/
│       ├── hooks/
│       └── types/
│
├── shared/                   # Shared across features
│   ├── components/          # Cross-feature components
│   ├── hooks/               # Shared hooks (useAuth, useTheme)
│   └── types/               # Common types (User, Notification)
│
├── store/                    # Redux store
│   ├── slices/              # Feature slices
│   ├── api/                 # RTK Query APIs
│   └── index.ts             # Store configuration
│
└── types/                    # Global TypeScript types
    └── expo.d.ts            # Expo type extensions
```

## 🎨 Coding Conventions

### Naming Conventions
- **Files:** `kebab-case.tsx` (vd: `task-card.tsx`, `use-tasks.ts`)
- **Components:** `PascalCase` (vd: `TaskCard`, `DashboardScreen`)
- **Functions/Hooks:** `camelCase` (vd: `getTaskById`, `useTasks`)
- **Constants:** `UPPER_SNAKE_CASE` (vd: `PRIMARY_COLOR`)
- **Types/Interfaces:** `PascalCase` (vd: `Task`, `UserRole`)

### Folder/Feature Naming
- Feature folder: `plural-kebab` (vd: `tasks`, `courses`)
- Mỗi feature có: `components/`, `hooks/`, `services/`, `types/`

### TypeScript/React Best Practices
```typescript
// ✅ Good: Sử dụng interface cho object shapes
interface Task {
  id: string;
  title: string;
  status: TaskStatus;
}

// ✅ Good: Functional components với arrow function
const TaskCard: React.FC<TaskCardProps> = ({ task }) => { ... };

// ✅ Good: Custom hooks cho logic tái sử dụng
const useTasks = () => { ... };

// ✅ Good: Destructuring props
const Button = ({ title, onPress, variant = 'primary' }: ButtonProps) => { ... };

// ❌ Avoid: Default exports (dùng named exports)
// ❌ Avoid: Inline styling phức tạp (dùng StyleSheet hoặc styled-components)
// ❌ Avoid: Business logic trong component (đẩy vào hooks/services)
// ❌ Avoid: Hardcode strings (dùng constants hoặc i18n)
```

## 🏗 Architecture Decisions

### Clean Architecture + Redux Toolkit
```
Presentation Layer (Components + Hooks)
        ↓
Domain Layer (Types, Interfaces)
        ↓
Data Layer (Services/APIs + Firebase)
```

**Lý do chọn Expo Router (file-based) hoặc React Navigation:**
- Expo Router: File-based routing, dễ organize, auto deep linking
- React Navigation: Truyền thống, quen thuộc, nhiều docs

**Lý do chọn Redux Toolkit + RTK Query:**
- Built-in caching, invalidation (quan trọng cho realtime Firestore)
- TypeScript support tốt
- Less boilerplate hơn Redux truyền thống
- RTK Query tự động handle loading/error states

**Lý do chọn Feature-first:**
- Theo PRD có 4 tính năng chính → dễ scale
- Mỗi vertical slice độc lập, dễ làm việc song song
- Dễ tìm kiếm code theo tính năng

## ⚠️ Things to Avoid

1. **Không dùng `console.log()`** cho debugging → dùng logger utility
2. **Không hardcode colors** → dùng `theme.colors` hoặc constants
3. **Không gọi Firebase trực tiếp từ components** → qua services/hooks
4. **Không dùng `any` type** → định nghĩa interface rõ ràng
5. **Không ignore errors** → xử lý try/catch, hiển thị user-friendly message
6. **Không tạo nested folders quá sâu** (>4 levels)
7. **Không commit `.env`, `google-services.json`, `GoogleService-Info.plist`**

## 🔐 Error Handling Strategy

```typescript
// Sử dụng Result pattern hoặc try/catch với typed errors
interface ApiResponse<T> {
  data?: T;
  error?: AppError;
}

class AppError extends Error {
  constructor(
    public message: string,
    public code?: string,
    public originalError?: unknown
  ) {
    super(message);
  }
}

// Trong service
const getTasks = async (): Promise<ApiResponse<Task[]>> => {
  try {
    const snapshot = await firestore().collection('tasks').get();
    const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
    return { data: tasks };
  } catch (error) {
    return { error: new AppError('Failed to fetch tasks', 'FETCH_ERROR', error) };
  }
};
```

## 🎨 UI/UX Guidelines

### Màu sắc (theo PRD + studygo.html)
- Primary: `#6B3DF5` (Blue-Purple từ HTML)
- Secondary: `#FF6584` (Pink)
- Accent: `#43E97B` (Green)
- Gradient Onboarding: `#ffe8d6 → #f3d9ff → #ffffff`
- Gradient Hero: `#c89aff → #a378ff`
- Background Light: `#F5F5F5`
- Background Dark: `#121212`
- Stats Cards: Orange `#ffd9c2`, Blue `#cfe2ff`, Green `#cdeccd`, Yellow `#ffea3`
- Text Primary: `#1f1b2e`
- Text Secondary: `#6b6580`

### Typography
- Font family: `Nunito` (Google Fonts qua expo-font)
- Headings: bold, 24-32px
- Body: regular, 14-16px
- Caption: light, 12px

### Animation
- Task complete: Lottie animation (confetti)
- Screen transitions: 300ms ease-in-out
- Button press: scale 0.95 → 1.0

## 📝 Commit Convention

Sử dụng Conventional Commits:
```
feat(tasks): add task creation form
fix(auth): handle google sign-in error
docs(readme): update installation steps
refactor(courses): extract course card component
test(progress): add chart component tests
```

## 🚀 Running the App

```bash
# Install dependencies
npm install
# hoặc
yarn install

# Start Expo development server
npx expo start

# Run on iOS (cần macOS + Xcode)
npx expo run:ios
# Hoặc quét QR code bằng Expo Go app

# Run on Android
npx expo run:android
# Hoặc quét QR code bằng Expo Go app

# Start với clear cache
npx expo start -c

# Build cho production (EAS Build)
eas build --platform ios
eas build --platform android
```

## 🧪 Testing Strategy

- **Unit tests:** Services, utilities, hooks (Jest)
- **Component tests:** Critical UI components (React Native Testing Library)
- **E2E tests:** Auth flow, Task creation flow (Detox - optional)
- Mục tiêu: Coverage > 70% cho services/hooks

## 📦 Environment Config

Sử dụng `expo-constants` hoặc `react-native-config`:
- `development`: Firebase project `studygo-dev`
- `staging`: Firebase project `studygo-staging`
- `production`: Firebase project `studygo-prod`

File `.env.development`, `.env.staging`, `.env.production` tương ứng.

---

> **Note to AI:** Khi generate code, hãy luôn tham chiếu cấu trúc này. Nếu tạo file mới, đặt đúng folder theo feature. Tuân thủ naming conventions và architecture đã định nghĩa.
