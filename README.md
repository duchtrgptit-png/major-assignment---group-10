# Airline Booking System

## 1. Giới thiệu dự án

Airline Booking System là hệ thống đặt vé máy bay trực tuyến được xây dựng nhằm hỗ trợ khách hàng tìm kiếm chuyến bay, đặt vé, thanh toán và quản lý vé đã mua. Hệ thống đồng thời cung cấp trang quản trị dành cho Admin để quản lý chuyến bay, hãng hàng không, sân bay, máy bay, người dùng và các dữ liệu liên quan.

Dự án được phát triển theo mô hình Client – Server, sử dụng React và TypeScript cho Frontend, Node.js và Express cho Backend, MongoDB làm cơ sở dữ liệu.

## 2. Công nghệ sử dụng

### 2.1. Frontend
- React
- TypeScript
- Vite
- React Router
- Axios
- Zustand
- CSS
- Tailwind CSS
- Lucide React
- qrcode.react

### 2.2. Backend
- Node.js
- Express.js
- TypeScript
- Mongoose
- JWT (JSON Web Token)
- bcryptjs

### 2.3. Database
- MongoDB
- MongoDB Atlas

### 2.4. Công cụ phát triển
- Visual Studio Code
- Git
- GitHub
- Postman

## 3. Chức năng hệ thống

### 3.1. Chức năng dành cho khách hàng

- Xem trang chủ và thông tin giới thiệu hệ thống.
- Xem các bài viết và nội dung Blog.
- Tìm kiếm chuyến bay theo sân bay đi, sân bay đến và ngày khởi hành.
- Xem danh sách và thông tin chuyến bay.
- Đăng ký tài khoản.
- Đăng nhập và đăng xuất.
- Đặt vé máy bay.
- Phân bổ ghế cho từng hành khách trong Booking.
- Thực hiện thanh toán.
- Xem thông tin vé đã mua.
- Hiển thị mã QR trên vé.
- Xem và cập nhật thông tin tài khoản cá nhân.
- Đổi mật khẩu.

### 3.2. Chức năng dành cho quản trị viên

- Quản lý chuyến bay (Flight Management).
- Quản lý hãng hàng không (Airline Management).
- Quản lý sân bay (Airport Management).
- Quản lý máy bay (Aircraft Management).
- Quản lý người dùng (User Management).
- Quản lý đặt vé (Booking Management).
- Quản lý thanh toán (Payment Management).
- Quản lý vé máy bay (Ticket Management).
- Xem Dashboard tổng quan.
- Theo dõi và kiểm tra dữ liệu hệ thống.

## 4. Cấu trúc dự án

```text
major-assignment---group-10/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.ts
│   │   └── server.ts
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── layout/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── customer/
│   │   │   ├── auth/
│   │   │   ├── flights/
│   │   │   ├── airlines/
│   │   │   ├── airports/
│   │   │   ├── aircrafts/
│   │   │   ├── bookings/
│   │   │   ├── tickets/
│   │   │   ├── dashboard/
│   │   │   └── ...
│   │   ├── services/
│   │   ├── stores/
│   │   ├── types/
│   │   ├── api.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── styles.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Phân công công việc

Công việc được tổng hợp dựa trên quá trình phát triển, các chức năng thực tế và lịch sử commit của từng thành viên. Một số phần được thành viên khác hỗ trợ commit hộ nên tác giả Git có thể khác với người trực tiếp thực hiện công việc.

### 5.1. Hoàng Trung Đức (leader) - Trung Duc + SoFee

**Các công việc thực hiện:**

- Khởi tạo cấu trúc dự án Frontend và Backend.
- Thiết lập môi trường Backend với Node.js, Express và TypeScript.
- Cấu hình kết nối MongoDB.
- Phát triển Backend cho chức năng quản lý chuyến bay.
- Xây dựng Model, Controller và Routes cho Flight, Airline, Airport và Aircraft.
- Phát triển giao diện quản lý chuyến bay.
- Phát triển giao diện quản lý hãng hàng không, sân bay và máy bay.
- Tham gia tích hợp Authentication và User Management.
- Phát triển chức năng Booking, Payment và Ticket.
- Xây dựng chức năng phân bổ ghế cho hành khách.
- Phát triển chức năng hiển thị vé đã mua.
- Duy trì trạng thái đăng nhập và hoàn thiện giao diện xác thực.
- Tham gia sửa lỗi, tích hợp và hoàn thiện các chức năng sau khi merge.

**Các module liên quan:**
- Project Initialization.
- Flight Management.
- Airline Management.
- Airport Management.
- Aircraft Management.
- Booking.
- Payment.
- Ticket.
- Tích hợp hệ thống.

**Lưu ý:** Những phần giao diện và nghiệp vụ User do Hùng thực hiện nhưng được Đức commit hộ không được tính là phần công việc trực tiếp của Đức.

### 5.2. Lưu Khả Linh - KhaLinhPTIT

**Các công việc thực hiện:**

- Xây dựng các thành phần Backend ban đầu cho Booking và Payment.
- Tạo Model cho Booking, Ticket và Payment.
- Xây dựng API tạo, xem, hủy Booking và kiểm tra chỗ trống.
- Xây dựng API thanh toán mô phỏng và phát hành vé.
- Xây dựng Middleware xác thực tạm thời và phân quyền Admin ở giai đoạn đầu.
- Tích hợp các Routes Booking và Payment vào Backend.
- Dọn dẹp các file JavaScript cũ sau khi chuyển sang cấu trúc TypeScript.
- Phát triển giao diện trang chủ IceTeaJourney.
- Xây dựng giao diện Blog và các trang nội dung.
- Phát triển giao diện tìm kiếm chuyến bay.
- Phát triển giao diện đặt vé và xem vé.
- Xây dựng các thành phần giao diện dùng chung như Header, Footer và Admin Sidebar.
- Tích hợp các Service và cấu hình điều hướng Frontend.

**Các module liên quan:**
- Booking và Payment Backend giai đoạn đầu.
- HomePage.
- Flight Search.
- Booking Interface.
- Ticket Interface.
- Blog.
- Theme và giao diện dùng chung.

### 5.3. Nguyễn Duy Cường - cuong

**Các công việc thực hiện:**

- Hoàn thiện và điều chỉnh các chức năng quản lý dữ liệu Admin.
- Kiểm tra và cải thiện chức năng quản lý Flight, Airline, Airport và Aircraft.
- Xử lý kiểm tra dữ liệu tham chiếu khi tạo và cập nhật chuyến bay.
- Xây dựng chức năng Dashboard Admin.
- Phát triển API và giao diện quản lý Booking.
- Phát triển API và giao diện quản lý Payment và Ticket.
- Hoàn thiện các Routes và Controller liên quan đến quản trị.
- Cải thiện Middleware xác thực và xử lý lỗi.
- Cài đặt thư viện tạo mã QR cho vé.
- Hoàn thiện luồng đăng nhập và đặt vé sau khi tích hợp các nhánh.
- Kiểm tra và chạy thử luồng hoạt động Admin và người dùng.
- Tham gia tích hợp các nhánh chức năng vào nhánh quản trị.
- Thực hiện hoàn tác một phiên bản Authentication đã được tích hợp trước đó để xử lý vấn đề trong quá trình merge.

**Các module liên quan:**
- Admin Dashboard.
- Flight Management.
- Booking Management.
- Payment Management.
- Ticket Management.
- Backend Middleware.
- Tích hợp và kiểm thử hệ thống.

### 5.4. Phạm Việt Hùng - phamviethungmt2007-ops

**Các công việc thực hiện:**

- Xây dựng chức năng Authentication.
- Phát triển giao diện đăng nhập và đăng ký.
- Phát triển giao diện quản lý người dùng dành cho Admin.
- Xây dựng User Model và cấu hình Collection trong MongoDB.
- Xây dựng Auth Controller và Authentication Middleware.
- Phát triển API đăng ký, đăng nhập và xác thực người dùng.
- Xây dựng API lấy danh sách và truy vấn người dùng.
- Phát triển chức năng xem và cập nhật thông tin cá nhân.
- Xây dựng chức năng đổi mật khẩu.
- Xây dựng các Routes quản lý người dùng có bảo vệ bằng xác thực.
- Phát triển và tích hợp Auth Store để quản lý trạng thái đăng nhập.
- Tích hợp chức năng Authentication và User Management vào hệ thống.

**Các thành phần liên quan:**

Frontend:
- `frontend/src/pages/auth/Login.tsx`
- `frontend/src/pages/auth/Register.tsx`
- `frontend/src/pages/users/UserList.tsx`
- `frontend/src/services/auth.service.ts`
- `frontend/src/services/user.service.ts`
- `frontend/src/stores/auth.store.ts`

Backend:
- `backend/src/models/user.model.ts`
- `backend/src/controllers/auth.controller.ts`
- `backend/src/controllers/user.controller.ts`
- `backend/src/middlewares/auth.middleware.ts`
- `backend/src/routes/auth.routes.ts`
- `backend/src/routes/user.routes.ts`

**Lưu ý về commit:** Một số phần Frontend và Backend thuộc chức năng Authentication và User Management do Hùng trực tiếp thực hiện nhưng được Trung Duc commit/push hộ vì Hùng không thể trực tiếp thực hiện thao tác commit. Các phần này vẫn được ghi nhận là đóng góp của Hùng, không phải công việc trực tiếp của Đức.

### 5.5. Công việc hỗ trợ báo cáo và hoàn thiện bài tập lớn

Ngoài việc phát triển các chức năng của hệ thống, các thành viên còn đảm nhận những nhiệm vụ liên quan đến tổng hợp kiến thức, xây dựng tài liệu và chuẩn bị nội dung thuyết trình:

**Hoàng Trung Đức:**
- Rà soát tổng thể nội dung báo cáo và README.
- Kiểm tra tính thống nhất giữa nội dung mô tả, chức năng thực tế và cấu trúc hệ thống.
- Đối chiếu các nội dung kỹ thuật với quá trình triển khai thực tế.
- Tổng hợp, chỉnh sửa và hoàn thiện nội dung trước khi nộp.

**Lưu Khả Linh:**
- Phụ trách xây dựng slide thuyết trình cho đề tài.
- Sắp xếp nội dung trình bày theo bố cục hợp lý.
- Thiết kế slide, lựa chọn hình ảnh và sơ đồ minh họa.
- Chuẩn bị nội dung hỗ trợ quá trình giới thiệu và trình bày sản phẩm.

**Nguyễn Duy Cường:**
- Phụ trách tổng hợp kiến thức chuyên môn liên quan đến đề tài.
- Hệ thống hóa các công nghệ, kiến trúc và quy trình hoạt động của ứng dụng.
- Tổng hợp kiến thức về Frontend, Backend, cơ sở dữ liệu và các chức năng nghiệp vụ.
- Chuẩn bị các nội dung kỹ thuật phục vụ báo cáo và thuyết trình.

**Phạm Việt Hùng:**
- Phụ trách xây dựng và hoàn thiện nội dung báo cáo của đề tài.
- Tổng hợp thông tin về quá trình thực hiện, chức năng và kết quả đạt được.
- Trình bày các nội dung về phân tích, thiết kế và triển khai hệ thống.
- Phối hợp với các thành viên để hoàn thiện tài liệu báo cáo cuối kỳ.

## 6. Lịch sử commit và quá trình phát triển

Lịch sử commit được tổng hợp theo mã commit, ngày thực hiện và nội dung thay đổi. Các commit merge và revert được ghi nhận riêng để thể hiện quá trình phối hợp, tích hợp và xử lý mã nguồn của nhóm.

### 6.1. Trung Duc

| Commit | Ngày | Nội dung |
|---|---|---|
| `1e4eb05` | 2026-11-10 | chore: initialize project structure |
| `b1a96ac` | 2026-11-19 | Initialize flight management backend structure |
| `de0a1bd` | 2026-11-25 | feat(flight-management): implement CRUD APIs |
| `b8c73e1` | 2026-11-26 | feat(flight): complete flight management backend |
| `09766e8` | 2026-11-30 | feat(flight): implement flight creation UI |
| `c269403` | 2026-11-30 | feat: complete airline aircraft and airport management UI |
| `379435b` | 2026-11-30 | merge branch main into feature/flight-management |
| `1514f0d` | 2026-12-02 | feat: implement user authentication (commit hộ Hùng) |
| `95d1f82` | 2026-12-02 | feat: integrate authentication and user management (commit hộ Hùng) |
| `85bfeac` | 2026-12-03 | feat: add user registration (commit hộ Hùng) |
| `8b95a0f` | 2026-12-04 | feat: improve authentication UI and persist login state (có thay đổi thuộc User của Hùng và các thay đổi Booking/Ticket của Đức) |

**Chi tiết các thay đổi:**

- `1e4eb05`: Khởi tạo cấu trúc ban đầu của dự án.
- `b1a96ac`: Thiết lập Backend, package, TypeScript và cấu hình kết nối cơ sở dữ liệu.
- `de0a1bd`: Xây dựng CRUD API cho Flight, Airline, Airport và Aircraft.
- `b8c73e1`: Hoàn thiện Backend quản lý chuyến bay và các Model liên quan.
- `09766e8`: Khởi tạo Frontend React và giao diện quản lý chuyến bay.
- `c269403`: Hoàn thiện giao diện quản lý Airline, Aircraft và Airport.
- `1514f0d`: Xây dựng Authentication và User Management (phần User do Hùng thực hiện, Đức commit hộ).
- `95d1f82`: Tích hợp Authentication và User Management (phần User do Hùng thực hiện, Đức commit hộ).
- `85bfeac`: Bổ sung giao diện đăng ký tài khoản (do Hùng thực hiện, Đức commit hộ).
- `8b95a0f`: Hoàn thiện trạng thái đăng nhập, giao diện tài khoản, Booking, Payment, phân bổ ghế và vé đã mua. Những thay đổi thuộc User được ghi nhận cho Hùng; phần Booking và Ticket được ghi nhận cho Đức.

### 6.2. KhaLinhPTIT

| Commit | Ngày | Nội dung |
|---|---|---|
| `1ba34d5` | 2026-11-27 | them phan booking (models, controllers, routes) |
| `442d256` | 2026-11-28 | Merge branch 'main' into feature/booking-ticket |
| `2446b2f` | 2026-11-30 | feat: them model Booking, Ticket, Payment |
| `70f3b76` | 2026-11-30 | feat: them middleware xac thuc tam thoi va phan quyen admin |
| `de1b2ee` | 2026-11-30 | feat: them API booking (tao, xem, huy, kiem tra cho trong) |
| `df69a16` | 2026-11-30 | feat: them API thanh toan mo phong va phat hanh ve |
| `e7b3f4a` | 2026-11-30 | chore: gan routes bookings va payments vao app |
| `5b0acf3` | 2026-11-30 | chore: xoa code JavaScript cu cua phan booking |
| `07c4ed7` | 2026-12-01 | Merge branch 'feature/booking-ticket' |
| `7a26840` | 2026-12-01 | Merge branch vào main, fix auth middleware |
| `93a3287` | 2026-12-03 | feat: add IceTeaJourney home, blog pages and theme styles |
| `221fb48` | 2026-12-03 | chore: add images for homepage and blog posts |
| `0c41956` | 2026-12-03 | chore: finalize index.html and App.tsx routing |
| `b2aa09b` | 2026-12-03 | feat: hoàn thiện giao diện luồng tìm chuyến, đặt vé và xem vé |

**Chi tiết các thay đổi:**

- `1ba34d5`: Khởi tạo phần Booking bằng JavaScript, gồm các Model, Controller và Routes ban đầu.
- `2446b2f`: Bổ sung Model Booking, Ticket và Payment trong cấu trúc TypeScript.
- `70f3b76`: Xây dựng Middleware xác thực tạm thời và phân quyền Admin ở giai đoạn đầu.
- `de1b2ee`: Xây dựng API tạo, xem, hủy Booking và kiểm tra chỗ trống.
- `df69a16`: Xây dựng API thanh toán mô phỏng và phát hành vé.
- `e7b3f4a`: Tích hợp Booking Routes và Payment Routes vào ứng dụng.
- `5b0acf3`: Xóa các file JavaScript cũ sau khi chuyển đổi cấu trúc Backend.
- `93a3287`: Xây dựng trang chủ IceTeaJourney, Blog và giao diện Theme.
- `221fb48`: Bổ sung hình ảnh cho trang chủ và bài viết.
- `0c41956`: Hoàn thiện cấu hình index.html và điều hướng App.
- `b2aa09b`: Hoàn thiện giao diện tìm kiếm chuyến bay, đặt vé, xem vé và các Service liên quan.

### 6.3. cuong

| Commit | Ngày | Nội dung |
|---|---|---|
| `921974f` | 2026-12-01 | fix(admin): validate tham chiếu khi tạo flight, chặn giờ đến trước giờ đi khi cập nhật |
| `240fc3d` | 2026-12-01 | Merge branch main |
| `25d8a8e` | 2026-12-01 | Merge branch main into feature/admin-dashboard |
| `2318740` | 2026-12-02 | Merge branch main |
| `293d648` | 2026-12-02 | Merge branch main |
| `bb3bc02` | 2026-12-02 | Merge branch main into feature/admin-dashboard |
| `e1283ce` | 2026-12-02 | feat(backend): cải thiện quản lý đặt vé cho Admin |
| `d32b346` | 2026-12-02 | Hoàn thiện chức năng Payment và Ticket cho Admin Backend |
| `41def78` | 2026-12-02 | Hoàn thiện chức năng Dashboard Admin |
| `3fc7a66` | 2026-12-02 | Hoàn thiện chức năng quản lý Booking Admin |
| `c92e031` | 2026-12-02 | Hoàn thiện chức năng quản lý Ticket Admin |
| `96a5f45` | 2026-12-03 | Merge branch main into feature/admin-dashboard |
| `36e0f85` | 2026-12-03 | xóa test consolog push nhầm |
| `f95fc06` | 2026-12-03 | Merge branch feature/booking-ticket into feature/admin-dashboard |
| `d607ce5` | 2026-12-02 | Revert "Feature/authentication user" |
| `ea5ebbb` | 2026-12-02 | Merge pull request #7 from revert-6-feature/authentication-user |
| `e5f4b9d` | 2026-12-03 | Hoàn thiện luồng đăng nhập và đặt vé sau khi merge |
| `b143336` | 2026-12-03 | Install qrcode.react for ticket QR code |
| `ed43806` | 2026-12-04 | Kiểm tra các chức năng Admin và chạy luồng người dùng |
| `ca98bb8` | 2026-12-04 | Merge branch feature/admin-dashboard |

**Chi tiết các thay đổi:**

- `921974f`: Bổ sung kiểm tra dữ liệu tham chiếu khi tạo chuyến bay và kiểm tra thời gian khởi hành, đến khi cập nhật.
- `e1283ce`: Cải thiện xử lý Booking cho Admin ở Backend.
- `d32b346`: Hoàn thiện API quản lý Payment và Ticket.
- `41def78`: Xây dựng Dashboard Admin, API thống kê và các Service liên quan.
- `3fc7a66`: Xây dựng giao diện quản lý Booking Admin.
- `c92e031`: Xây dựng giao diện quản lý Ticket Admin và tích hợp API.
- `36e0f85`: Dọn dẹp nội dung kiểm tra bị đưa nhầm vào code.
- `d607ce5`: Hoàn tác commit tích hợp chức năng Authentication trước đó trong quá trình xử lý xung đột và điều chỉnh nhánh.
- `ea5ebbb`: Merge nhánh revert Authentication vào hệ thống.
- `e5f4b9d`: Hoàn thiện luồng đăng nhập và đặt vé sau khi tích hợp.
- `b143336`: Cài đặt thư viện qrcode.react để hỗ trợ mã QR trên vé.
- `ed43806`: Kiểm tra và điều chỉnh các chức năng Admin, Dashboard và luồng người dùng.
- `ca98bb8`: Tích hợp nhánh feature/admin-dashboard.

**Ghi chú về phần hoàn tác Authentication của Hùng:** Commit `d607ce5` là thao tác revert một phiên bản Authentication đã được merge trước đó. Việc revert này không đồng nghĩa với việc Hùng không thực hiện chức năng Authentication. Các phần Authentication và User sau đó tiếp tục được xây dựng, tích hợp và hoàn thiện. Công việc User vẫn được ghi nhận cho Hùng; các commit do Đức thực hiện hộ được chú thích riêng trong mục 6.1.

### 6.4. phamviethungmt2007-ops (Hùng)

| Commit | Tác giả Git | Ngày | Nội dung |
|---|---|---|---|
| `1ca6919` | phamviethungmt2007-ops | 2026-11-27 | feat(auth): implement user model, auth controller, middleware and routes |
| `bf6c4b0` | phamviethungmt2007-ops | 2026-11-30 | fix(auth): specify User collection name in user model |
| `243eca3` | phamviethungmt2007-ops | 2026-11-30 | Merge pull request #4 |
| `b5eba1c` | phamviethungmt2007-ops | 2026-12-01 | feat(user): add user profile, password change, and user query controller |
| `821a236` | phamviethungmt2007-ops | 2026-12-01 | feat(user): add protected user routes |
| `fb88278` | phamviethung2007-ops | 2026-12-01 | feat(user): mount user routes in app |
| `e614493` | phamviethungmt2007-ops | 2026-12-01 | Merge pull request #6 |
| `1514f0d` | Trung Duc (commit hộ Hùng) | 2026-12-02 | feat: implement user authentication |
| `95d1f82` | Trung Duc (commit hộ Hùng) | 2026-12-02 | feat: integrate authentication and user management |
| `85bfeac` | Trung Duc (commit hộ Hùng) | 2026-12-03 | feat: add user registration |

**Chi tiết các thay đổi:**

- `1ca6919`: Xây dựng User Model, Auth Controller, Middleware và Auth Routes.
- `bf6c4b0`: Chỉ định rõ tên Collection `Users` trong User Model.
- `b5eba1c`: Xây dựng Controller lấy thông tin người dùng, truy vấn User, cập nhật hồ sơ và đổi mật khẩu.
- `821a236`: Xây dựng các API quản lý User có bảo vệ bằng xác thực.
- `fb88278`: Tích hợp User Routes vào Backend.
- `1514f0d`: Bổ sung các thành phần Authentication và User Management (phần User do Hùng thực hiện, Đức commit hộ).
- `95d1f82`: Tích hợp giao diện và API Authentication, User Management (phần User do Hùng thực hiện, Đức commit hộ).
- `85bfeac`: Bổ sung giao diện đăng ký tài khoản (do Hùng thực hiện, Đức commit hộ).

**Ghi chú về tác giả Git:** Các commit `1514f0d`, `95d1f82` và `85bfeac` hiển thị tác giả Git là Trung Duc. Tuy nhiên, phần công việc Authentication và User tương ứng do Hùng thực hiện; Đức chỉ hỗ trợ thao tác commit/push vì Hùng không thể trực tiếp commit. Do đó, các thay đổi thuộc User được ghi nhận cho Hùng trong phân công đóng góp.

## 7. Quy trình làm việc nhóm

- Các thành viên phát triển chức năng trên các nhánh riêng.
- Sử dụng Git để quản lý mã nguồn và theo dõi lịch sử thay đổi.
- Sử dụng GitHub Pull Request để tích hợp các nhánh.
- Kiểm tra và xử lý xung đột trong quá trình merge.
- Thực hiện kiểm thử các chức năng sau khi tích hợp.
- Phối hợp hoàn thiện các luồng hoạt động giữa Frontend, Backend và MongoDB.

## 8. Hướng dẫn cài đặt và chạy dự án

### 8.1. Yêu cầu môi trường

- Node.js
- npm
- MongoDB hoặc tài khoản MongoDB Atlas

### 8.2. Cài đặt Backend

Mở terminal tại thư mục gốc dự án:

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Khởi chạy Backend bằng script development được khai báo trong `backend/package.json`.

### 8.3. Cài đặt Frontend

Mở terminal mới tại thư mục gốc dự án:

```bash
cd frontend
npm install
```

Tạo file `.env` nếu cần:

```env
VITE_API_URL=http://localhost:5000/api
```

Khởi chạy Frontend bằng script development được khai báo trong `frontend/package.json`.

## 9. Kết luận

Airline Booking System là dự án giúp các thành viên vận dụng kiến thức về phát triển ứng dụng Web vào việc xây dựng một hệ thống đặt vé máy bay trực tuyến.

Trong quá trình thực hiện, nhóm đã áp dụng React, TypeScript, Node.js, Express và MongoDB để xây dựng các chức năng tìm kiếm chuyến bay, đặt vé, thanh toán, quản lý vé, xác thực và quản trị dữ liệu.

Bên cạnh kiến thức lập trình, dự án còn giúp các thành viên rèn luyện kỹ năng làm việc nhóm, quản lý mã nguồn bằng Git/GitHub, xử lý xung đột và tích hợp các module trong một hệ thống hoàn chỉnh.