# PRD - StudyGo App

## 1. Tổng quan sản phẩm (Product Overview)

### Tên ứng dụng
**StudyGo** - Hệ thống quản lý học tập thông minh

### Mô tả
StudyGo là ứng dụng quản lý học tập đa nền tảng, được thiết kế riêng cho học sinh và giáo viên. Ứng dụng kết hợp giữa việc theo dõi nhiệm vụ, quản lý khóa học và phân tích tiến độ học tập thông qua giao diện trực quan, sinh động và nhiều màu sắc.

### Vấn đề cần giải quyết
- Học sinh thường gặp khó khăn trong việc quản lý thời gian và theo dõi tiến độ học tập
- Giáo viên thiếu công cụ hiệu quả để theo dõi sự tiến bộ của học sinh theo thời gian thực
- Thiếu sự kết nối giữa việc giao bài tập và theo dõi kết quả học tập
- Các ứng dụng hiện tại thường có giao diện khô khan, thiếu sự hấp dẫn với học sinh

### Giải pháp
StudyGo cung cấp một nền tảng tập trung giúp:
- Học sinh quản lý task, deadline và theo dõi tiến độ học tập một cách trực quan
- Giáo viên dễ dàng tạo khóa học, giao bài tập và xem báo cáo tiến độ của học sinh
- Cả hai bên đều có cái nhìn rõ ràng về quá trình học tập thông qua biểu đồ và insights

---

## 2. Mục tiêu (Objectives)

### Mục tiêu kinh doanh
- Ra mắt sản phẩm MVP trong vòng 3 tháng
- Đạt 1,000 người dùng hoạt động trong 6 tháng đầu
- Tỷ lệ giữ chân người dùng (retention rate) đạt ít nhất 60% sau 3 tháng sử dụng
- Xây dựng thương hiệu ứng dụng giáo dục thân thiện và hiệu quả

### Mục tiêu người dùng
- Giúp học sinh tăng 30% hiệu suất hoàn thành bài tập đúng hạn
- Giúp giáo viên tiết kiệm 40% thời gian quản lý lớp học
- Tạo thói quen học tập đều đặn thông qua gamification và insights

### Mục tiêu sản phẩm
- Xây dựng ứng dụng ổn định, hiệu năng cao
- Giao diện thân thiện, dễ sử dụng cho mọi độ tuổi
- Hệ thống báo cáo và insights chính xác, trực quan
- Khả năng mở rộng cho nhiều loại khóa học và môn học khác nhau

---

## 3. Đối tượng người dùng (Target Users)

### 3.1. Học sinh (Students)

**Độ tuổi:** 10-18 tuổi (Cấp 2 và Cấp 3)

**Nhu cầu:**
- Theo dõi bài tập về nhà và deadline
- Xem lịch học và nhiệm vụ hàng ngày
- Biết được tiến độ hoàn thành các khóa học
- Nhận thông báo nhắc nhở kịp thời

**Pain points:**
- Quên deadline bài tập
- Khó quản lý nhiều môn học cùng lúc
- Không biết mình đang tiến bộ như thế nào
- Các ứng dụng hiện tại quá nhàm chán

**Persona:**
> **Minh** - Học sinh lớp 10, 15 tuổi
> - Thường xuyên quên bài tập về nhà
> - Học nhiều môn, khó theo dõi deadline
> - Thích các ứng dụng có màu sắc và gamification
> - Sử dụng điện thoại thông minh hàng ngày

### 3.2. Giáo viên (Teachers)

**Độ tuổi:** 25-55 tuổi

**Nhu cầu:**
- Tạo và quản lý khóa học dễ dàng
- Giao bài tập cho học sinh nhanh chóng
- Theo dõi tiến độ của từng học sinh và cả lớp
- Xuất báo cáo tiến độ học tập

**Pain points:**
- Mất nhiều thời gian chấm điểm và theo dõi thủ công
- Khó nắm bắt tình hình học tập của từng học sinh
- Thiếu công cụ báo cáo trực quan
- Quá nhiều công cụ rời rạc (email, sheet, app riêng lẻ)

**Persona:**
> **Cô Lan** - Giáo viên Toán, 35 tuổi
> - Dạy 3 lớp với tổng 120 học sinh
> - Muốn theo dõi ai nộp bài đúng hạn, ai chưa hiểu bài
> - Cần báo cáo nhanh để báo cáo với ban giám hiệu
> - Không rành công nghệ quá phức tạp, cần UI đơn giản

---

## 4. Tính năng chính (Core Features)

### 4.1. Task Tracking (Theo dõi nhiệm vụ)

**Đối với Học sinh:**
- Xem danh sách task được giao (bài tập, dự án, kiểm tra)
- Phân loại task theo: Môn học, Độ ưu tiên, Trạng thái (Chưa làm / Đang làm / Đã xong)
- Đặt deadline và nhận thông báo nhắc nhở
- Đánh dấu hoàn thành với animation vui nhộn
- Calendar view để xem task theo ngày/tháng

**Đối với Giáo viên:**
- Tạo task mới và giao cho lớp hoặc cá nhân
- Thiết lập deadline, điểm số, mô tả chi tiết
- Theo dõi tỷ lệ hoàn thành của học sinh
- Nhắc nhở học sinh chưa nộp bài

### 4.2. Course Management (Quản lý khóa học)

**Đối với Học sinh:**
- Xem danh sách khóa học đang tham gia
- Truy cập tài liệu học tập (PDF, Video, Link)
- Xem lịch sử bài tập và điểm số
- Đánh giá khóa học sau khi hoàn thành

**Đối với Giáo viên:**
- Tạo khóa học mới với mô tả, ảnh bìa, môn học
- Quản lý danh sách học sinh trong khóa học
- Upload tài liệu học tập
- Tạo các chương/mô-đun bài học
- Thiết lập bài kiểm tra và chấm điểm

### 4.3. Progress Insights (Phân tích tiến độ)

**Dashboard cho Học sinh:**
- Biểu đồ tiến độ hoàn thành khóa học (Progress bar, Pie chart)
- Thống kê thời gian học tập hàng ngày/tuần
- Số task đã hoàn thành / còn dở dang
- Biểu đồ điểm số theo thời gian (Line chart)
- Huy hiệu thành tích (Badges) khi đạt cột mốc

**Dashboard cho Giáo viên:**
- Tỷ lệ tham gia của học sinh trong khóa học
- Biểu đồ phân bố điểm số của lớp
- Học sinh cần chú ý (điểm thấp, hay trễ deadline)
- Thống kê tỷ lệ hoàn thành bài tập
- Export báo cáo PDF/Excel

### 4.4. Giao diện người dùng (UI/UX)

- **Màu sắc:** Sử dụng bảng màu Gradient rực rỡ (Xanh dương, Tím, Hồng, Vàng)
- **Typography:** Font chữ tròn, thân thiện (như Nunito, Poppins)
- **Icon & Illustration:** Các icon dễ thương, minh họa hoạt hình sinh động
- **Dark/Light Mode:** Hỗ trợ cả hai chế độ
- **Responsive:** Tương thích với điện thoại, tablet và desktop
- **Animation:** Hiệu ứng mượt mà khi hoàn thành task, nhận huy hiệu

---

## 5. Wireframes / Screen Flows

### 5.1. Các màn hình chính

#### Màn hình Đăng nhập / Đăng ký
- Logo StudyGo với animation
- Form đăng nhập (Email/Password)
- Chọn vai trò: Học sinh / Giáo viên
- Nút "Đăng nhập với Google" (tùy chọn)

#### Dashboard (Học sinh)
```
┌─────────────────────────────────────┐
│  ☀️ Chào Minh, chúc bạn học tốt!    │
│  [Avatar]  🔔 Thông báo            │
├─────────────────────────────────────┤
│  📊 Tiến độ hôm nay: 60%           │
│  [======      ]                     │
├─────────────────────────────────────┤
│  📚 Khóa học của tôi                │
│  [Toán] [Lý] [Hóa] [Anh]          │
├─────────────────────────────────────┤
│  ✅ Task hôm nay (3)                │
│  ☐ Bài tập Toán - 14:00            │
│  ☐ Đọc sách Tiếng Anh - 16:00      │
│  ☑ Làm bài kiểm tra Lý ✅          │
├─────────────────────────────────────┤
│  🏆 Thành tích mới!                │
│  [Badge: Hoàn thành 10 task]       │
└─────────────────────────────────────┘
```

#### Dashboard (Giáo viên)
```
┌─────────────────────────────────────┐
│  👩‍🏫 Chào Cô Lan, mừng trở lại!    │
│  [Avatar]  🔔 Thông báo            │
├─────────────────────────────────────┤
│  📊 Tổng quan lớp học              │
│  Học sinh: 120 | Khóa học: 3       │
├─────────────────────────────────────┤
│  📚 Khóa học đang dạy              │
│  [Toán 10A] [Toán 11B] [Toán 12C] │
├─────────────────────────────────────┤
│  ⚠️ Cần chú ý                       │
│  - 5 học sinh chưa nộp bài Toán    │
│  - 2 học sinh điểm thấp < 5.0      │
├─────────────────────────────────────┤
│  📈 Biểu đồ tiến độ lớp             │
│  [Line chart: điểm TB theo tuần]   │
└─────────────────────────────────────┘
```

#### Màn hình Task List
- Tab: "Đang làm" | "Sắp đến hạn" | "Đã xong"
- Mỗi task card hiển thị: Tên, Môn học, Deadline, Độ ưu tiên (màu sắc)
- Swipe left để xóa, swipe right để đánh dấu hoàn thành

#### Màn hình Course Detail
- Ảnh bìa khóa học với gradient overlay
- Thông tin: Mô tả, Giáo viên, Số học sinh, Tiến độ
- Tab: "Bài học" | "Tài liệu" | "Bài tập" | "Thống kê"

#### Màn hình Progress / Reports
- Biểu đồ tròn (Pie chart) tỷ lệ hoàn thành
- Biểu đồ cột (Bar chart) điểm số các bài kiểm tra
- Biểu đồ đường (Line chart) thời gian học tập
- Filter theo: Tuần | Tháng | Học kỳ

### 5.2. User Flow

```
Đăng nhập → Chọn vai trò → Dashboard
                                  │
            ┌─────────────────────┼─────────────────────┐
            ▼                     ▼                     ▼
       Task List            Course List            Progress
            │                     │                     │
            ▼                     ▼                     ▼
      Task Detail         Course Detail         Report Detail
            │                     │                     │
            ▼                     ▼                     ▼
      Mark Complete      View Materials        Export PDF
```

---

## 6. Yêu cầu kỹ thuật (Technical Requirements)

### 6.1. Nền tảng
- **Mobile App:** iOS (14.0+) và Android (10.0+) sử dụng React Native hoặc Flutter
- **Web App:** Responsive web app cho desktop (tùy chọn giai đoạn sau)
- **Cross-platform:** Ưu tiên dùng Flutter để tiết kiệm chi phí phát triển

### 6.2. Công nghệ đề xuất
- **Frontend:** Flutter (Dart) - UI đẹp, hiệu năng cao, cross-platform
- **Backend:** Node.js (Express) hoặc Firebase (nhanh cho MVP)
- **Database:** Firebase Firestore (NoSQL, realtime) hoặc PostgreSQL
- **Authentication:** Firebase Auth (Email/Password, Google Sign-In)
- **Storage:** Firebase Storage hoặc AWS S3 (lưu tài liệu, ảnh)
- **Push Notification:** Firebase Cloud Messaging (FCM)
- **Analytics:** Firebase Analytics hoặc Mixpanel
- **Charting:** fl_chart (Flutter) hoặc chart libraries tương ứng

### 6.3. Tích hợp bên thứ 3
- **Google Calendar API:** Đồng bộ task với lịch Google
- **Zoom/Google Meet API:** Tích hợp lớp học trực tuyến (tùy chọn)
- **Cloudinary:** Quản lý hình ảnh khóa học

### 6.4. Bảo mật và quyền riêng tư
- Mã hóa dữ liệu truyền tải (HTTPS/TLS)
- Xác thực 2 lớp (2FA) cho giáo viên
- Phân quyền rõ ràng: Học sinh chỉ xem được dữ liệu của mình, Giáo viên chỉ quản lý lớp của mình
- Tuân thủ GDPR/CCPA cho dữ liệu người dùng
- Không chia sẻ dữ liệu học sinh cho bên thứ 3

### 6.5. Hiệu năng
- Thời gian khởi động app < 2 giây
- Load màn hình chính < 1 giây
- Sync dữ liệu offline-first (có thể dùng khi mất mạng)
- Hỗ trợ tối thiểu 500 học sinh trên 1 giáo viên

---

## 7. Success Metrics (Chỉ số thành công)

### 7.1. KPI cho người dùng
| Chỉ số | Mục tiêu (3 tháng) | Mục tiêu (6 tháng) |
|--------|-------------------|-------------------|
| Số người dùng đăng ký | 500 | 1,000 |
| DAU (Daily Active Users) | 150 | 400 |
| Số task được tạo mỗi ngày | 200 | 600 |
| Tỷ lệ hoàn thành task | 70% | 85% |
| Session trung bình | 15 phút | 20 phút |

### 7.2. KPI cho sản phẩm
- Crash-free sessions: > 99%
- App Store Rating: > 4.5/5
- Load time < 1.5s cho 95% requests
- Số lượng feedback tích cực > 80%

### 7.3. KPI cho kinh doanh
- CAC (Customer Acquisition Cost): < $5
- LTV (Lifetime Value): > $30
- Churn rate: < 20% sau 3 tháng
- Số lượng trường học hợp tác: 2-3 trường (giai đoạn đầu)

---

## 8. Timeline (Lộ trình)

### Giai đoạn 1: Nghiên cứu & Thiết kế (Tuần 1-3)
- [x] Phỏng vấn người dùng (học sinh, giáo viên)
- [ ] Tạo User Personas và User Stories
- [ ] Thiết kế UI/UX (Figma)
- [ ] Phê duyệt wireframes và mockups
- [ ] Chuẩn bị tài liệu kỹ thuật

### Giai đoạn 2: Phát triển MVP (Tuần 4-10)
- [ ] Setup dự án (Flutter + Firebase)
- [ ] Phát triển Authentication (Đăng nhập/Đăng ký)
- [ ] Phát triển Task Tracking module
- [ ] Phát triển Course Management module
- [ ] Phát triển Progress Insights (Dashboard + Charts)
- [ ] Tích hợp Push Notification
- [ ] Testing thủ công và sửa lỗi

### Giai đoạn 3: Testing & Launch (Tuần 11-12)
- [ ] Beta testing với 20-30 người dùng thực tế
- [ ] Thu thập feedback và sửa lỗi
- [ ] Performance optimization
- [ ] Deploy lên App Store và Google Play
- [ ] Marketing và onboarding người dùng đầu tiên

### Giai đoạn 4: Post-Launch (Tuần 13+)
- [ ] Theo dõi metrics và analytics
- [ ] Sửa lỗi phát sinh từ người dùng
- [ ] Phát triển tính năng mới (Gamification, Leaderboard)
- [ ] Mở rộng sang Web App

### Milestones chính
| Milestone | Ngày dự kiến |
|-----------|--------------|
| Hoàn thành Design | Tuần 3 |
| Xong MVP features | Tuần 10 |
| Beta Launch | Tuần 11 |
| Official Launch | Tuần 12 |
| 1,000 users | Tuần 24 |

---

## 9. Risk & Mitigation (Rủi ro và giảm thiểu)

### 9.1. Rủi ro kỹ thuật

| Rủi ro | Mức độ | Khả năng | Chiến lược giảm thiểu |
|--------|--------|----------|---------------------|
| Performance chậm khi nhiều users | Trung bình | Cao | Sử dụng caching, lazy loading, tối ưu database queries |
| Mất dữ liệu người dùng | Thấp | Thấp | Backup định kỳ, sử dụng Firebase có built-in reliability |
| Lỗi đồng bộ dữ liệu offline | Trung bình | Trung bình | Implement offline-first architecture với sync queue |
| Security breach | Thấp | Thấp | Audit code, sử dụng Firebase Security Rules, mã hóa dữ liệu |

### 9.2. Rủi ro người dùng

| Rủi ro | Mức độ | Khả năng | Chiến lược giảm thiểu |
|--------|--------|----------|---------------------|
| Người dùng không hiểu cách dùng | Trung bình | Cao | Onboarding tutorial, tooltip hướng dẫn, video demo |
| Tỷ lệ churn cao | Cao | Trung bình | Gamification, push notification nhắc nhở, UI hấp dẫn |
| Giáo viên ngại chuyển đổi từ công cụ cũ | Cao | Cao | Import tool từ Excel, hỗ trợ migration, training miễn phí |
| Học sinh lười cập nhật app | Trung bình | Trung bình | Force update cho tính năng quan trọng, incentive khi update |

### 9.3. Rủi ro kinh doanh

| Rủi ro | Mức độ | Khả năng | Chiến lược giảm thiểu |
|--------|--------|----------|---------------------|
| Đối thủ cạnh tranh mạnh | Cao | Trung bình | Tập trung vào UI/UX độc đáo, tính năng insights độc đáo |
| Không đạt chỉ tiêu users | Trung bình | Trung bình | Marketing mạnh, hợp tác với trường học, referral program |
| Chi phí vượt ngân sách | Trung bình | Trung bình | Dùng Firebase free tier, Flutter giảm chi phí dev, MVP trước |
| Thay đổi quy định giáo dục | Thấp | Thấp | Theo dõi sát sao, thiết kế hệ thống linh hoạt, dễ chỉnh sửa |

### 9.4. Risk Matrix Tổng quan

```
         Khả năng
         Thấp    Trung bình   Cao
Cao      |       |     X     |  X  |
         |       | (Churn)   |(Giáo viên ngại)|
Trung    |       |     X     |  X  |
bình     |       |(Performance)|(Users ko hiểu)|
         |       |(Churn users)|     |
Thấp     |   X   |           |     |
         |(Mất dữ liệu)|    |
         -------------------------
```

---

## Phụ lục

### Định nghĩa thuật ngữ
- **MVP:** Minimum Viable Product - Sản phẩm tối thiểu khả thi
- **DAU:** Daily Active Users - Người dùng hoạt động hàng ngày
- **CAC:** Customer Acquisition Cost - Chi phí thu hút khách hàng
- **LTV:** Lifetime Value - Giá trị vòng đời khách hàng
- **Churn rate:** Tỷ lệ khách hàng rời bỏ

### Tài liệu tham khảo
- Figma Design Files: [Link to be added]
- Firebase Documentation: https://firebase.google.com/docs
- Flutter Documentation: https://flutter.dev/docs
- Material Design Guidelines: https://material.io/design

### Phê duyệt
- [ ] Product Manager: ___________
- [ ] Tech Lead: ___________
- [ ] UI/UX Designer: ___________
- [ ] Stakeholders: ___________

---

*Tài liệu này được tạo ngày: 02/05/2026*
*Phiên bản: 1.0 - Draft*
