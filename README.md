# StudyGo - Ứng dụng Quản Lý Học Tập Thông Minh

[![Expo Version](https://img.shields.io/badge/Expo%20SDK-%3E50.0.0-blue.svg)](https://expo.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Ready-orange.svg)](https://firebase.google.com)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

## 📱 Tổng Quan

**StudyGo** là ứng dụng quản lý học tập đa nền tảng, được thiết kế riêng cho học sinh và giáo viên. Ứng dụng kết hợp giữa việc theo dõi nhiệm vụ, quản lý khóa học và phân tích tiến độ học tập thông qua giao diện trực quan, sinh động và nhiều màu sắc.

### ✨ Tính Năng Chính

- 🎯 **Task Tracking** - Theo dõi nhiệm vụ, deadline, trạng thái hoàn thành
- 📚 **Course Management** - Quản lý khóa học, bài học, tài liệu
- 📊 **Progress Insights** - Biểu đồ, báo cáo tiến độ học tập
- 🎨 **UI/UX Thân Thiện** - Giao diện gradient, nhiều màu sắc, dễ sử dụng
- 🌙 **Dark/Light Mode** - Hỗ trợ cả hai chế độ
- 📱 **Cross-Platform** - Chạy mượt mà trên iOS và Android

## 🛠 Tech Stack

| Công nghệ | Mô tả |
|-----------|-------|
| **Expo SDK** 50+ | Managed workflow, nhanh cho MVP |
| **React Native** 0.73+ | Cross-platform UI framework |
| **TypeScript** | Type-safe JavaScript |
| **Redux Toolkit** | State management |
| **RTK Query** | Data fetching & caching |
| **Firebase Auth** | Authentication (Email + Google) |
| **Cloud Firestore** | NoSQL realtime database |
| **Firebase Storage** | File storage (PDF, Video, Images) |
| **Expo Router** | File-based navigation (hoặc React Navigation 6) |
| **react-native-chart-kit** | Charts & graphs |
| **Expo Push Notifications** | Push notifications |

## 🚀 Cài Đặt & Chạy

### Yêu Cầu Hệ Thống

- Node.js >= 18.0.0
- npm >= 9.0.0 hoặc yarn >= 1.22.0
- Expo CLI (cài tự động qua npx)
- iOS: macOS + Xcode 15+ (cho iOS build)
- Android: Android Studio Hedgehog+ (cho Android build)

### Các Bước Cài Đặt

1. **Tạo Expo project (nếu chưa có)**
   ```bash
   npx create-expo-app studygo --template blank-typescript
   cd studygo
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Cài đặt các packages cần thiết**
   ```bash
   # Redux Toolkit
   npm install @reduxjs/toolkit react-redux

   # React Navigation (nếu không dùng Expo Router)
   npm install @react-navigation/native @react-navigation/bottom-tabs

   # Firebase
   npm install @react-native-firebase/app @react-native-firebase/auth

   # Charts
   npm install react-native-chart-kit react-native-svg

   # Forms
   npm install react-hook-form
   ```

4. **Cấu hình Firebase**
   ```bash
   # Cài đặt Firebase CLI nếu chưa có
   npm install -g firebase-tools

   # Login vào Firebase
   firebase login

   # Cấu hình Firebase cho Expo
   # Làm theo hướng dẫn tại: https://docs.expo.dev/guides/using-firebase/
   ```

5. **Tạo file .env từ example**
   ```bash
   cp .env.example .env.development
   # Chỉnh sửa .env.development với các API keys của bạn
   ```

6. **Chạy ứng dụng**
   ```bash
   # Start Expo development server
   npx expo start

   # Quét QR code bằng Expo Go app (trên điện thoại)
   # HOẶC chạy trên simulator:
   npx expo run:ios
   npx expo run:android
   ```

## 📦 Scripts Có Sẵn

```bash
# Cài đặt dependencies
npm install

# Start Expo development server
npx expo start

# Start với clear cache
npx expo start -c

# Chạy trên iOS (cần macOS)
npx expo run:ios

# Chạy trên Android
npx expo run:android

# Chạy tests
npm test

# Chạy tests với watch mode
npm test -- --watch

# Chạy tests với coverage
npm test -- --coverage

# Lint code
npm run lint

# Format code với Prettier
npm run format

# Build với EAS (cho production)
eas build --platform ios
eas build --platform android

# Build development client
eas build --profile development
```

## 📂 Cấu Trúc Thư Mục

```
studygo/
├── app/                    # Expo Router screens (nếu dùng file-based routing)
│   ├── _layout.tsx        # Root layout
│   ├── (auth)/            # Auth group
│   └── (tabs)/            # Main tabs
├── src/
│   ├── core/              # Shared kernel (constants, themes, utils)
│   ├── features/           # Feature-based modules
│   │   ├── auth/          # Authentication feature
│   │   ├── dashboard/     # Dashboard feature
│   │   ├── tasks/         # Task Tracking feature
│   │   ├── courses/       # Course Management feature
│   │   ├── progress/      # Progress Insights feature
│   │   └── profile/       # User Profile feature
│   ├── shared/            # Shared components & hooks
│   ├── store/             # Redux store (slices, api)
│   └── App.tsx            # Root component (nếu không dùng Expo Router)
├── assets/                # Images, fonts, animations
├── __tests__/             # Unit & component tests
└── docs/                  # Additional documentation
```

## 🧪 Testing

```bash
# Chạy tất cả tests
npm test

# Chạy tests với coverage
npm test -- --coverage

# Chạy tests cho file cụ thể
npm test -- src/features/auth

# Watch mode
npm test -- --watch
```

## 📖 Tài Liệu Liên Quan

- [PRD.md](PRD.md) - Product Requirements Document
- [CLAUDE.md](CLAUDE.md) - Architecture & Coding Conventions
- [AGENTS.md](AGENTS.md) - Multi-Agent Context
- [PLAN.md](PLAN.md) - Implementation Roadmap

## 🤝 Đóng Góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Tạo Pull Request

## 📄 License

Dự án này được cấp phép theo MIT License - xem file [LICENSE](LICENSE) để biết chi tiết.

## 📧 Liên Hệ

- Email: contact@studygo.app
- Website: https://studygo.app (coming soon)

---

*Được phát triển với ❤️ bằng Expo & TypeScript*
