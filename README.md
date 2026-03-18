# Green Tech Hub - Bài kiểm tra Công cụ và môi trường phát triển phần mềm

## 1) Thông tin project Jira
- **Project Name:** Green Tech Hub (GTH)
- **Project Type:** Scrum Software Project
- **Key:** GTH
- **Workflow:** To Do -> In Progress -> Code Review -> Testing -> Done

## 2) EPIC đề xuất
1. **Foundation & Infrastructure** - Thiết lập môi trường phát triển và cấu trúc Git
2. **Web Interface (Frontend)** - Xây dựng giao diện Landing Page quảng bá dự án
3. **Source Control Management** - Quản lý phiên bản và đồng bộ mã nguồn lên cloud
4. **Quality Assurance** - Kiểm thử giao diện và quản lý lỗi phát sinh

## 3) User Stories
### EPIC: Web Interface (Frontend)
- **GTH-01** - Là một khách truy cập, tôi muốn xem các giải pháp công nghệ xanh để hiểu về giá trị của dự án.
- **GTH-02** - Là một đối tác tiềm năng, tôi muốn để lại thông tin liên hệ để nhận tư vấn.

### EPIC: Source Control Management
- **GTH-03** - Là một developer, tôi muốn quản lý mã nguồn theo nhánh để tránh xung đột khi làm việc nhóm.

## 4) Task và Sub-task mẫu
### Story GTH-02: Để lại thông tin liên hệ
- **GTH-04** - Thiết kế Contact Form (Họ tên, Email, Lời nhắn)
- **GTH-05** - Viết validation cho Contact Form (kiểm tra định dạng Email)
- **GTH-06** - Tích hợp CSS cho trạng thái Success/Error của Form

### Story GTH-01: Xem giải pháp công nghệ xanh
- **GTH-07** - Thiết kế Hero Section và thông điệp chính
- **GTH-08** - Xây dựng Solutions Section với 3 giải pháp
- **GTH-09** - Tối ưu responsive cho thiết bị di động

### Story GTH-03: Quản lý mã nguồn
- **GTH-10** - Khởi tạo Git repository và cấu hình `.gitignore`
- **GTH-11** - Tạo nhánh `feature/landing-page`
- **GTH-12** - Tạo nhánh `feature/contact-form`

## 5) Risk và Bug mẫu trong Jira
### Risk
- **RISK-01** - Xung đột mã nguồn khi merge
  - Mức độ: Cao
  - Biện pháp: Yêu cầu Pull Request và review code trước khi merge

- **RISK-02** - Giao diện vỡ trên thiết bị di động
  - Mức độ: Trung bình
  - Biện pháp: Dùng CSS Media Queries và test responsive

### Bug
- **BUG-01** - Form liên hệ không nhận được ký tự tiếng Việt
  - Priority: High
  - Linked Issues: Relates to GTH-02

## 6) Git Flow áp dụng
```bash
git init
git checkout -b main
git checkout -b feature/landing-page
git checkout -b feature/contact-form
```

## 7) Commit message mẫu có mã Jira
```bash
git add .
git commit -m "GTH-07: build hero section and solutions cards"
git commit -m "GTH-04: create contact form layout"
git commit -m "GTH-05: add email validation for contact form"
git commit -m "GTH-06: style success and error states for form"
```

## 8) Remote repository
```bash
git remote add origin [URL]
git push -u origin main
git push -u origin feature/landing-page
git push -u origin feature/contact-form
```

## 9) Deliverables có thể nộp
- Source code website hoàn chỉnh
- Link GitHub/GitLab repository
- Ảnh chụp Jira board và các issue ở trạng thái Done
- File `.zip` source code

## 10) Cách chạy dự án
Chỉ cần mở file `index.html` bằng trình duyệt.
