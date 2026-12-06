# ✈️ Airline Booking System – IceTeaJourney

## 1. Giới thiệu dự án

**Airline Booking System – IceTeaJourney** là hệ thống đặt vé máy bay trực tuyến được xây dựng nhằm hỗ trợ khách hàng tìm kiếm chuyến bay, đặt vé, lựa chọn ghế ngồi, thanh toán và quản lý thông tin vé.

Bên cạnh giao diện dành cho khách hàng, hệ thống còn cung cấp trang quản trị (Admin Dashboard) giúp quản trị viên quản lý các dữ liệu và hoạt động của hệ thống như chuyến bay, hãng hàng không, sân bay, máy bay, người dùng, đơn đặt vé, thanh toán và vé máy bay.

Dự án được xây dựng theo mô hình Frontend – Backend, sử dụng MongoDB làm cơ sở dữ liệu và RESTful API để trao đổi dữ liệu giữa hai phía.

### Mục tiêu dự án

- Xây dựng một website đặt vé máy bay có giao diện thân thiện, dễ sử dụng.
- Áp dụng kiến thức về React, TypeScript, Node.js, Express và MongoDB.
- Xây dựng hệ thống đăng ký, đăng nhập và phân quyền người dùng.
- Xây dựng các nghiệp vụ đặt vé, chọn ghế, thanh toán và phát hành vé.
- Xây dựng trang quản trị để quản lý và theo dõi hoạt động hệ thống.
- Thực hành làm việc nhóm, sử dụng Git và GitHub trong quá trình phát triển phần mềm.
- Triển khai ứng dụng lên môi trường Internet.

---

## 2. Công nghệ sử dụng

### 2.1. Frontend

| Công nghệ | Vai trò |
|---|---|
| React | Xây dựng giao diện người dùng theo mô hình Component |
| TypeScript | Bổ sung kiểu dữ liệu, giúp mã nguồn dễ quản lý và hạn chế lỗi |
| Vite | Công cụ khởi tạo và chạy ứng dụng Frontend |
| React Router DOM | Quản lý điều hướng giữa các trang |
| Axios | Gửi HTTP Request đến Backend API |
| Zustand | Quản lý trạng thái dùng chung trong ứng dụng |
| CSS3 | Thiết kế giao diện và bố cục trang web |
| Lucide React | Cung cấp bộ biểu tượng cho giao diện |
| qrcode.react | Tạo mã QR cho thông tin vé |

### 2.2. Backend

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| TypeScript | Phát triển Backend với hệ thống kiểu dữ liệu |
| Express.js | Xây dựng RESTful API và xử lý HTTP Request |
| Mongoose | Kết nối và thao tác với MongoDB |
| MongoDB | Lưu trữ dữ liệu của hệ thống |
| JSON Web Token (JWT) | Xác thực người dùng |
| bcryptjs | Mã hóa mật khẩu trước khi lưu vào cơ sở dữ liệu |
| dotenv | Quản lý biến môi trường |
| CORS | Kiểm soát quyền truy cập API từ các nguồn khác nhau |
| tsx | Hỗ trợ chạy mã nguồn TypeScript trong quá trình phát triển |

### 2.3. Công cụ phát triển và triển khai

| Công cụ | Vai trò |
|---|---|
| Visual Studio Code | Môi trường lập trình |
| Git | Quản lý phiên bản mã nguồn |
| GitHub | Lưu trữ mã nguồn và phối hợp làm việc nhóm |
| MongoDB Atlas | Lưu trữ cơ sở dữ liệu MongoDB trên nền tảng đám mây |
| Render | Triển khai Backend |
| Netlify | Triển khai Frontend |
| Postman / trình duyệt | Kiểm tra API và giao diện ứng dụng |

---

## 3. Kiến trúc hệ thống

Dự án được xây dựng theo mô hình Client – Server, chia thành hai thành phần chính:

### 3.1. Frontend

Frontend chịu trách nhiệm hiển thị giao diện và tương tác với người dùng.

Các nhiệm vụ chính:

- Hiển thị trang chủ và giao diện tìm kiếm chuyến bay.
- Hiển thị danh sách chuyến bay và thông tin chi tiết.
- Cung cấp giao diện đăng ký, đăng nhập và quản lý tài khoản.
- Hỗ trợ đặt vé, chọn ghế và thanh toán.
- Hiển thị thông tin đặt chỗ và vé máy bay.
- Cung cấp giao diện quản trị cho Admin.
- Gửi yêu cầu đến Backend thông qua RESTful API.

### 3.2. Backend

Backend chịu trách nhiệm xử lý nghiệp vụ và quản lý dữ liệu.

Các nhiệm vụ chính:

- Tiếp nhận và xử lý yêu cầu từ Frontend.
- Xác thực và phân quyền người dùng.
- Kiểm tra dữ liệu đầu vào.
- Xử lý nghiệp vụ chuyến bay, đặt vé, thanh toán và phát hành vé.
- Thực hiện truy vấn và cập nhật dữ liệu MongoDB.
- Trả kết quả cho Frontend thông qua JSON.

### 3.3. Cơ sở dữ liệu

Sử dụng MongoDB để lưu trữ các dữ liệu chính:

- Users
- Airlines
- Airports
- Aircrafts
- Flights
- Bookings
- Payments
- Tickets

### 3.4. Luồng hoạt động tổng quát

1. Người dùng thao tác trên giao diện Frontend.
2. Frontend gửi yêu cầu HTTP đến Backend API.
3. Backend tiếp nhận và kiểm tra yêu cầu.
4. Backend thực hiện nghiệp vụ và truy vấn MongoDB thông qua Mongoose.
5. MongoDB trả dữ liệu cho Backend.
6. Backend trả kết quả JSON về Frontend.
7. Frontend cập nhật giao diện theo kết quả nhận được.

---

## 4. Các chức năng chính

### 4.1. Chức năng dành cho khách hàng (User)

- **Trang chủ:** Giới thiệu website và cung cấp giao diện tìm kiếm chuyến bay.
- **Tìm kiếm chuyến bay:** Tìm chuyến bay theo sân bay đi, sân bay đến, ngày khởi hành và số lượng hành khách.
- **Xem kết quả chuyến bay:** Hiển thị thông tin chuyến bay phù hợp với điều kiện tìm kiếm.
- **Đăng ký tài khoản:** Cho phép khách hàng tạo tài khoản mới.
- **Đăng nhập:** Xác thực tài khoản bằng email và mật khẩu.
- **Đặt vé:** Tạo đơn đặt vé cho chuyến bay đã chọn.
- **Thanh toán:** Thực hiện quy trình thanh toán mô phỏng cho đơn đặt vé.
- **Quản lý đặt chỗ:** Theo dõi thông tin các đơn đặt vé của người dùng.
- **Xem vé máy bay:** Xem thông tin vé sau khi đặt vé và thanh toán thành công.
- **Mã QR:** Hiển thị mã QR gắn với thông tin vé máy bay.

### 4.2. Chức năng dành cho quản trị viên (Admin)

- **Dashboard:** Hiển thị thông tin tổng quan và thống kê hoạt động hệ thống.
- **Quản lý hãng hàng không:** Thêm, xem, sửa và xóa thông tin hãng hàng không.
- **Quản lý sân bay:** Thêm, xem, sửa và xóa thông tin sân bay.
- **Quản lý máy bay:** Thêm, xem, sửa và xóa thông tin máy bay.
- **Quản lý chuyến bay:** Tạo mới, cập nhật, xem và quản lý trạng thái chuyến bay.
- **Quản lý người dùng:** Theo dõi và quản lý tài khoản người dùng.
- **Quản lý đặt vé:** Theo dõi danh sách đơn đặt vé.
- **Quản lý thanh toán:** Theo dõi thông tin thanh toán.
- **Quản lý vé:** Theo dõi và quản lý thông tin vé máy bay.

---

## 5. Quy trình nghiệp vụ của hệ thống

Phần này mô tả cách các chức năng kết nối với nhau để tạo thành quy trình hoạt động hoàn chỉnh của hệ thống.

### 5.1. Nghiệp vụ đăng ký và đăng nhập

1. Người dùng truy cập website.
2. Người dùng chọn chức năng đăng ký tài khoản.
3. Nhập các thông tin cần thiết như họ tên, email, mật khẩu 
4. Frontend gửi thông tin đăng ký đến Backend.
5. Backend kiểm tra dữ liệu và kiểm tra email đã tồn tại hay chưa.
6. Mật khẩu được mã hóa bằng bcryptjs trước khi lưu vào MongoDB.
7. Khi đăng ký thành công, người dùng có thể đăng nhập bằng tài khoản vừa tạo.
8. Backend xác thực thông tin đăng nhập và cấp JWT.
9. Frontend sử dụng thông tin xác thực để duy trì trạng thái đăng nhập và truy cập các chức năng được phép.

### 5.2. Nghiệp vụ tìm kiếm chuyến bay

1. Người dùng truy cập trang chủ.
2. Nhập sân bay khởi hành và sân bay đến.
3. Chọn ngày khởi hành và số lượng hành khách.
4. Frontend gửi yêu cầu tìm kiếm đến Backend.
5. Backend truy vấn danh sách chuyến bay phù hợp trong MongoDB.
6. Hệ thống trả về kết quả tìm kiếm.
7. Người dùng xem thông tin chuyến bay như hãng hàng không, thời gian khởi hành, thời gian đến và giá vé.
8. Người dùng lựa chọn chuyến bay phù hợp để tiếp tục đặt vé.

### 5.3. Nghiệp vụ đặt vé 

1. Người dùng lựa chọn chuyến bay muốn đặt.
2. Hệ thống kiểm tra thông tin chuyến bay và số lượng ghế.
3. Người dùng nhập hoặc xác nhận thông tin hành khách.
4. Người dùng lựa chọn ghế còn trống.
5. Backend kiểm tra trạng thái ghế để hạn chế việc đặt trùng ghế.
6. Người dùng xác nhận thông tin đặt vé.
7. Backend tạo Booking và lưu thông tin đặt chỗ vào MongoDB.
8. Hệ thống chuyển sang bước thanh toán.

### 5.4. Nghiệp vụ thanh toán

1. Người dùng kiểm tra lại thông tin đơn đặt vé.
2. Hệ thống hiển thị tổng tiền cần thanh toán.
3. Người dùng xác nhận thực hiện thanh toán.
4. Frontend gửi yêu cầu thanh toán đến Backend.
5. Backend xử lý nghiệp vụ thanh toán mô phỏng.
6. Thông tin thanh toán được lưu vào MongoDB.
7. Nếu thanh toán thành công, trạng thái đơn đặt vé được cập nhật.
8. Hệ thống thực hiện quy trình phát hành vé.

**Lưu ý:** Chức năng thanh toán trong dự án được xây dựng theo hình thức mô phỏng phục vụ mục đích học tập, không phải tích hợp cổng thanh toán thực tế.

### 5.5. Nghiệp vụ phát hành và quản lý vé

1. Sau khi thanh toán thành công, Backend thực hiện nghiệp vụ phát hành vé.
2. Hệ thống tạo thông tin vé tương ứng với đơn đặt vé.
3. Thông tin vé được lưu vào MongoDB.
4. Người dùng truy cập mục quản lý vé để xem vé đã phát hành.
5. Hệ thống hiển thị thông tin chuyến bay và thông tin hành khách.
6. Mã QR được tạo để hỗ trợ hiển thị thông tin vé.
7. Người dùng có thể xem và in thông tin vé.

### 5.6. Nghiệp vụ quản lý hồ sơ người dùng

1. Người dùng đăng nhập vào hệ thống.
2. Truy cập trang thông tin cá nhân.
3. Hệ thống lấy thông tin tài khoản từ Backend.
4. Người dùng cập nhật các thông tin được phép chỉnh sửa.
5. Frontend gửi dữ liệu cập nhật đến Backend.
6. Backend kiểm tra và cập nhật thông tin vào MongoDB.
7. Hệ thống trả kết quả cập nhật cho người dùng.

### 5.7. Nghiệp vụ quản lý chuyến bay của Admin

1. Admin đăng nhập vào hệ thống bằng tài khoản có quyền quản trị.
2. Truy cập trang quản lý chuyến bay.
3. Hệ thống hiển thị danh sách chuyến bay.
4. Admin có thể thêm, chỉnh sửa hoặc xóa chuyến bay.
5. Khi tạo hoặc cập nhật chuyến bay, hệ thống kiểm tra các thông tin liên quan như hãng hàng không, máy bay, sân bay đi và sân bay đến.
6. Hệ thống kiểm tra dữ liệu đầu vào, bao gồm tính hợp lệ của thời gian và sân bay.
7. Backend lưu dữ liệu chuyến bay vào MongoDB.
8. Frontend cập nhật lại danh sách chuyến bay sau khi thao tác thành công.

### 5.8. Nghiệp vụ quản lý dữ liệu hệ thống của Admin

Admin có thể quản lý các nhóm dữ liệu sau:

- **Hãng hàng không:** Quản lý thông tin hãng hàng không.
- **Sân bay:** Quản lý tên sân bay, mã sân bay, thành phố và quốc gia.
- **Máy bay:** Quản lý thông tin máy bay, mã máy bay, loại máy bay và số lượng ghế.
- **Người dùng:** Theo dõi và quản lý tài khoản người dùng.
- **Đặt vé:** Theo dõi các đơn đặt vé được tạo trên hệ thống.
- **Thanh toán:** Theo dõi dữ liệu thanh toán.
- **Vé máy bay:** Theo dõi các vé đã được phát hành.

### 5.9. Nghiệp vụ Dashboard

1. Admin đăng nhập thành công.
2. Truy cập trang Dashboard.
3. Frontend gửi yêu cầu lấy dữ liệu thống kê đến Backend.
4. Backend truy vấn các dữ liệu cần thiết.
5. Hệ thống trả dữ liệu thống kê về Frontend.
6. Dashboard hiển thị thông tin tổng quan để hỗ trợ Admin theo dõi hoạt động hệ thống.

---

## 6. Cấu trúc thư mục dự án

Dự án được chia thành hai thư mục chính là `frontend` và `backend`.

```text
major-assignment---group-10/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── flights/
│   │   │   ├── bookings/
│   │   │   ├── tickets/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── services/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── README.md
└── .gitignore
```

### Vai trò các thư mục chính

**Frontend:**

- `components/`: Chứa các component giao diện có thể tái sử dụng.
- `layouts/`: Chứa bố cục chung của các trang.
- `pages/`: Chứa các trang chính của hệ thống.
- `services/`: Chứa các hàm gọi API đến Backend.
- `stores/`: Quản lý trạng thái dùng chung bằng Zustand.
- `types/`: Khai báo các kiểu dữ liệu TypeScript.

**Backend:**

- `config/`: Cấu hình kết nối cơ sở dữ liệu.
- `models/`: Định nghĩa cấu trúc dữ liệu MongoDB bằng Mongoose.
- `controllers/`: Xử lý logic nghiệp vụ.
- `routes/`: Khai báo các API endpoint.
- `middlewares/`: Xử lý xác thực, phân quyền và lỗi.
- `services/`: Chứa các xử lý nghiệp vụ được tách riêng nếu có.

---

## 7. Phân công công việc thành viên

Dự án được thực hiện bởi nhóm 4 thành viên. Nhóm phân chia công việc theo từng module chức năng, mỗi thành viên chịu trách nhiệm phát triển các phần liên quan từ giao diện, API đến xử lý dữ liệu và tích hợp hệ thống.

### 7.1. Hoàng Trung Đức – Nhóm trưởng

**Phụ trách:** Module quản lý chuyến bay và tích hợp hệ thống.

Các công việc thực hiện:

- Khởi tạo dự án và thiết lập cấu trúc mã nguồn.
- Thiết lập Backend với Node.js, Express và TypeScript.
- Thiết lập kết nối MongoDB Atlas.
- Xây dựng Model, Controller và Route cho các dữ liệu hãng hàng không, sân bay, máy bay và chuyến bay.
- Xây dựng API quản lý chuyến bay.
- Xây dựng giao diện quản lý hãng hàng không.
- Xây dựng giao diện quản lý sân bay.
- Xây dựng giao diện quản lý máy bay.
- Xây dựng giao diện quản lý chuyến bay.
- Xử lý phân trang, tìm kiếm và kiểm tra dữ liệu liên quan đến chuyến bay.
- Tích hợp các module đặt vé, thanh toán và vé máy bay.
- Phối hợp tích hợp chức năng xác thực và quản lý người dùng.
- Kiểm tra, sửa lỗi và tích hợp các module của nhóm.
- Hỗ trợ triển khai dự án và hoàn thiện README, báo cáo.

### 7.2. Lưu Khả Linh

**Phụ trách:** Module giao diện khách hàng và các chức năng đặt vé, thanh toán, vé máy bay.

Các công việc thực hiện:

- Xây dựng các Model, Controller và Route ban đầu cho Booking và Payment.
- Xây dựng API tạo, xem và hủy đơn đặt vé.
- Xử lý nghiệp vụ kiểm tra ghế.
- Xây dựng chức năng thanh toán mô phỏng.
- Xử lý nghiệp vụ phát hành vé.
- Xây dựng giao diện trang chủ.
- Xây dựng giao diện Blog.
- Xây dựng giao diện tìm kiếm chuyến bay.
- Xây dựng giao diện đặt vé và thông tin vé.
- Xây dựng các thành phần giao diện Header, Footer và Admin Sidebar.
- Xây dựng các service gọi API và cấu hình điều hướng.
- Hỗ trợ tích hợp giao diện với Backend.
- Thực hiện tìm hiểu kiến thức và chuẩn bị slide thuyết trình.

### 7.3. Nguyễn Duy Cường

**Phụ trách:** Module Dashboard và quản lý đặt vé, thanh toán, vé máy bay dành cho Admin.

Các công việc thực hiện:

- Xây dựng giao diện Admin Dashboard.
- Xử lý dữ liệu thống kê cho Dashboard.
- Xây dựng Backend quản lý Booking.
- Xây dựng Backend quản lý Payment.
- Xây dựng Backend quản lý Ticket.
- Xây dựng giao diện quản lý Booking.
- Xây dựng giao diện quản lý Payment.
- Xây dựng giao diện quản lý Ticket.
- Bổ sung kiểm tra các dữ liệu tham chiếu của chuyến bay.
- Hỗ trợ xử lý Middleware và quản lý lỗi.
- Tích hợp thư viện qrcode.react.
- Phối hợp kiểm tra và tích hợp hệ thống.
- Thực hiện tìm hiểu kiến thức, chuẩn bị báo cáo và thuyết trình.

### 7.4. Phạm Việt Hùng

**Phụ trách:** Module xác thực và quản lý người dùng.

Các công việc thực hiện:

- Xây dựng User Model và quản lý dữ liệu trong collection Users.
- Xây dựng chức năng đăng ký tài khoản.
- Xây dựng chức năng đăng nhập.
- Xây dựng API lấy thông tin người dùng hiện tại.
- Xây dựng API cập nhật thông tin hồ sơ.
- Xây dựng chức năng đổi mật khẩu.
- Xây dựng Middleware xác thực JWT.
- Xây dựng cơ chế phân quyền User và Admin.
- Xây dựng các API quản lý người dùng dành cho Admin.
- Xây dựng giao diện Login.
- Xây dựng giao diện Register.
- Xây dựng giao diện quản lý người dùng.
- Xây dựng Auth Store để quản lý trạng thái đăng nhập.
- Tích hợp chức năng xác thực với các module khác.

**Ghi chú về lịch sử commit:** Một số thay đổi thuộc module Authentication và User được Hoàng Trung Đức hỗ trợ commit/push thay cho Phạm Việt Hùng do Hùng không thể thực hiện thao tác commit tại thời điểm đó. Các chức năng và phần việc này vẫn được ghi nhận là đóng góp của Phạm Việt Hùng.

---

## 8. Lịch sử commit và làm việc nhóm

Nhóm sử dụng Git và GitHub để quản lý mã nguồn, theo dõi tiến độ và phối hợp phát triển dự án.

Mỗi thành viên làm việc trên các nhánh chức năng riêng, sau đó tích hợp mã nguồn vào nhánh chính `main`.

### 8.1. Các nhánh chính

| Nhánh | Mục đích |
|---|---|
| `main` | Chứa phiên bản mã nguồn chính của dự án |
| `feature/flight-management` | Phát triển chức năng quản lý chuyến bay |
| `feature/authentication-user` | Phát triển chức năng xác thực và quản lý người dùng |
| `feature/admin-dashboard` | Phát triển Dashboard và các chức năng quản trị |
| `feature/booking-ticket` | Phát triển các chức năng đặt vé và vé máy bay |

### 8.2. Lịch sử commit theo thành viên

#### Hoàng Trung Đức

| Commit | Nội dung |
|---|---|
| `1e4eb05` | Khởi tạo dự án |
| `b1a96ac` | Thiết lập Backend |
| `de0a1bd` | Thiết lập kết nối MongoDB |
| `b8c73e1` | Phát triển API quản lý chuyến bay |
| `09766e8` | Phát triển giao diện quản lý chuyến bay |
| `c269403` | Phát triển chức năng quản lý hãng hàng không, sân bay và máy bay |
| `379435b` | Hoàn thiện và cập nhật module quản lý chuyến bay |
| `1514f0d` | Commit hỗ trợ module Authentication |
| `95d1f82` | Commit hỗ trợ module User |
| `85bfeac` | Commit hỗ trợ module Authentication và User |
| `8b95a0f` | Tích hợp và cập nhật các chức năng User, Booking và Ticket |

#### Lưu Khả Linh

| Commit | Nội dung |
|---|---|
| `1ba34d5` | Khởi tạo các thành phần ban đầu |
| `442d256` | Phát triển các chức năng Booking và Payment |
| `2446b2f` | Cập nhật nghiệp vụ đặt vé |
| `70f3b76` | Cập nhật giao diện và xử lý đặt vé |
| `de1b2ee` | Phát triển giao diện trang chủ |
| `df69a16` | Cập nhật giao diện tìm kiếm |
| `e7b3f4a` | Phát triển các thành phần giao diện |
| `5b0acf3` | Cập nhật giao diện đặt vé |
| `07c4ed7` | Cập nhật chức năng vé máy bay |
| `7a26840` | Hoàn thiện các thành phần giao diện |
| `93a3287` | Cập nhật và tích hợp các chức năng |
| `221fb48` | Cập nhật các thành phần giao diện |
| `0c41956` | Hoàn thiện giao diện người dùng |
| `b2aa09b` | Cập nhật và hoàn thiện module |

#### Nguyễn Duy Cường

| Commit | Nội dung |
|---|---|
| `921974f` | Phát triển Admin Dashboard |
| `240fc3d` | Cập nhật Dashboard |
| `25d8a8e` | Phát triển chức năng quản lý Booking |
| `2318740` | Cập nhật chức năng quản lý Booking |
| `293d648` | Phát triển chức năng quản lý Payment |
| `bb3bc02` | Cập nhật chức năng quản lý Payment |
| `e1283ce` | Phát triển chức năng quản lý Ticket |
| `d32b346` | Cập nhật chức năng quản lý Ticket |
| `41def78` | Cập nhật và hoàn thiện các chức năng |
| `3fc7a66` | Cập nhật Backend |
| `c92e031` | Cập nhật xử lý nghiệp vụ |
| `96a5f45` | Cập nhật giao diện quản trị |
| `36e0f85` | Cập nhật các chức năng quản trị |
| `f95fc06` | Cập nhật và sửa lỗi |
| `d607ce5` | Revert thay đổi Authentication |
| `ea5ebbb` | Cập nhật và tích hợp hệ thống |
| `e5f4b9d` | Cập nhật Backend |
| `b143336` | Hoàn thiện các chức năng |
| `ed43806` | Tích hợp module Admin Dashboard |
| `ca98bb8` | Merge module Admin Dashboard |

#### Phạm Việt Hùng

| Commit | Nội dung |
|---|---|
| `1ca6919` | Phát triển chức năng xác thực |
| `bf6c4b0` | Cập nhật Authentication |
| `243eca3` | Phát triển chức năng đăng nhập |
| `b5eba1c` | Phát triển chức năng đăng ký |
| `821a236` | Cập nhật xử lý xác thực |
| `fb88278` | Phát triển chức năng quản lý người dùng |
| `e614493` | Cập nhật module User |
| `1514f0d` | Commit hỗ trợ bởi Hoàng Trung Đức |
| `95d1f82` | Commit hỗ trợ bởi Hoàng Trung Đức |
| `85bfeac` | Commit hỗ trợ bởi Hoàng Trung Đức |

*Lưu ý: Các commit được liệt kê theo lịch sử phát triển và đóng góp của từng thành viên. Một số commit có thể bao gồm nhiều thay đổi hoặc được hỗ trợ commit thay cho thành viên khác.*

### 8.3. Quy trình làm việc nhóm

1. Thành viên cập nhật mã nguồn mới nhất từ nhánh `main`.
2. Thành viên chuyển sang nhánh chức năng được phân công.
3. Tiến hành phát triển và kiểm tra chức năng.
4. Commit các thay đổi với nội dung mô tả phù hợp.
5. Push nhánh chức năng lên GitHub.
6. Tích hợp các nhánh chức năng vào `main`.
7. Kiểm tra lại các chức năng sau khi tích hợp.
8. Sửa lỗi phát sinh và cập nhật phiên bản hoàn thiện.

---

## 9. Hướng dẫn cài đặt, chạy và trải nghiệm các nghiệp vụ

### 9.1. Yêu cầu môi trường

Trước khi chạy dự án, cần cài đặt:

- Node.js và npm.
- MongoDB Atlas hoặc MongoDB tương thích.
- Git.
- Visual Studio Code (khuyến nghị).

### 9.2. Clone source code

Mở Terminal hoặc PowerShell và chạy:

```bash
git clone https://github.com/duchtrgptit-png/major-assignment---group-10.git
```

Di chuyển vào thư mục dự án:

```bash
cd major-assignment---group-10
```

### 9.3. Cấu hình Backend

Di chuyển vào thư mục Backend:

```bash
cd backend
```

Cài đặt các thư viện:

```bash
npm install
```

Tạo file `.env` trong thư mục `backend`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Trong đó:

- `PORT`: Cổng chạy Backend.
- `MONGODB_URI`: Chuỗi kết nối MongoDB.
- `JWT_SECRET`: Khóa bí mật dùng để ký JWT.
- `NODE_ENV`: Môi trường chạy ứng dụng.

Thay các giá trị mẫu bằng thông tin cấu hình thực tế. Không đưa file `.env` chứa thông tin bí mật lên GitHub.

Chạy Backend ở chế độ phát triển:

```bash
npm run dev
```

Backend mặc định chạy tại:

```text
http://localhost:5000
```

API sử dụng tiền tố:

```text
http://localhost:5000/api
```

### 9.4. Cấu hình Frontend

Mở một Terminal khác tại thư mục gốc dự án.

Di chuyển vào thư mục Frontend:

```bash
cd frontend
```

Cài đặt các thư viện:

```bash
npm install
```

Tạo file `.env` trong thư mục `frontend`:

```env
VITE_API_URL=http://localhost:5000/api
```

Chạy Frontend:

```bash
npm run dev
```

Frontend mặc định chạy tại:

```text
http://localhost:5173
```

### 9.5. Truy cập và trải nghiệm hệ thống

Sau khi Backend và Frontend đã chạy thành công, mở trình duyệt và truy cập:

```text
http://localhost:5173
```

#### A. Trải nghiệm với vai trò User

**Bước 1: Truy cập trang chủ**

- Mở website.
- Quan sát giao diện trang chủ.
- Sử dụng khu vực tìm kiếm chuyến bay.

**Bước 2: Đăng ký và đăng nhập**

- Truy cập trang đăng ký.
- Nhập thông tin tài khoản.
- Hoàn tất đăng ký.
- Đăng nhập bằng tài khoản vừa tạo.

**Bước 3: Tìm kiếm chuyến bay**

- Chọn sân bay đi.
- Chọn sân bay đến.
- Chọn ngày khởi hành.
- Chọn số lượng hành khách.
- Nhấn tìm kiếm.
- Xem danh sách chuyến bay phù hợp.

**Bước 4: Đặt vé và chọn ghế**

- Chọn chuyến bay muốn đặt.
- Kiểm tra thông tin chuyến bay.
- Nhập thông tin hành khách.
- Chọn ghế còn trống.
- Xác nhận thông tin đặt vé.

**Bước 5: Thanh toán**

- Kiểm tra thông tin đơn đặt vé.
- Xác nhận thanh toán.
- Theo dõi kết quả xử lý thanh toán mô phỏng.

**Bước 6: Xem vé máy bay**

- Truy cập khu vực quản lý vé.
- Xem thông tin vé đã phát hành.
- Kiểm tra thông tin chuyến bay và hành khách.
- Xem mã QR của vé.
- Sử dụng chức năng in vé nếu cần.

**Bước 7: Quản lý tài khoản**

- Truy cập trang hồ sơ cá nhân.
- Xem thông tin tài khoản.
- Cập nhật thông tin cá nhân.
- Sử dụng các chức năng tài khoản được hệ thống hỗ trợ.

#### B. Trải nghiệm với vai trò Admin

**Bước 1: Đăng nhập Admin**

- Truy cập trang đăng nhập.
- Sử dụng tài khoản có quyền Admin.
- Đăng nhập để truy cập trang quản trị.

**Bước 2: Dashboard**

- Truy cập Dashboard.
- Theo dõi các thông tin tổng quan và thống kê.

**Bước 3: Quản lý dữ liệu chuyến bay**

- Truy cập mục Airlines để quản lý hãng hàng không.
- Truy cập mục Airports để quản lý sân bay.
- Truy cập mục Aircrafts để quản lý máy bay.
- Truy cập mục Flights để quản lý chuyến bay.
- Thực hiện thêm, xem, sửa hoặc xóa dữ liệu theo chức năng được cung cấp.

**Bước 4: Quản lý người dùng**

- Truy cập mục Users.
- Xem danh sách tài khoản.
- Theo dõi và quản lý thông tin người dùng.

**Bước 5: Quản lý đặt vé và vé máy bay**

- Truy cập mục Bookings để theo dõi đơn đặt vé.
- Truy cập mục Payments để theo dõi thanh toán.
- Truy cập mục Tickets để theo dõi vé máy bay.

---

## 10. Triển khai dự án (Deployment)

Dự án được triển khai trên các nền tảng đám mây để người dùng có thể truy cập thông qua Internet.

### 10.1. Frontend – Netlify

- Nền tảng: Netlify
- Thư mục triển khai: `frontend`
- Build command:

```bash
npm run build
```

- Publish directory:

```text
dist
```

- Environment Variable:

```env
VITE_API_URL=https://iceteajourney.onrender.com/api
```

Website:

https://major-assignment-group-10.netlify.app/

### 10.2. Backend – Render

- Nền tảng: Render
- Root Directory: `backend`
- Build command:

```bash
npm install --include=dev && npm run build
```

- Start command:

```bash
npm start
```

Các biến môi trường được cấu hình trên Render:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=production
```

Render tự cung cấp biến `PORT` cho ứng dụng.

Backend:

https://iceteajourney.onrender.com

Health check:

https://iceteajourney.onrender.com/api/health

### 10.3. Cơ sở dữ liệu – MongoDB Atlas

MongoDB Atlas được sử dụng để lưu trữ dữ liệu trực tuyến.

Backend kết nối đến MongoDB Atlas thông qua biến môi trường `MONGODB_URI`.

### 10.4. Cấu hình CORS

Backend được cấu hình CORS để cho phép Frontend trên Netlify và môi trường phát triển local gửi yêu cầu đến API.

Các nguồn được cho phép:

```text
http://localhost:5173
https://major-assignment-group-10.netlify.app
```

---

## 11. Kiểm thử và đánh giá

Trong quá trình phát triển, nhóm thực hiện kiểm tra các thành phần của hệ thống nhằm đảm bảo Frontend, Backend và cơ sở dữ liệu hoạt động đồng bộ.

### Các nhóm chức năng cần kiểm tra

| Nhóm chức năng | Nội dung kiểm tra |
|---|---|
| Authentication | Đăng ký, đăng nhập, xác thực JWT và phân quyền |
| User | Xem và cập nhật thông tin cá nhân |
| Flight | Tìm kiếm, tạo và cập nhật chuyến bay |
| Airline | Thêm, sửa, xóa và xem hãng hàng không |
| Airport | Thêm, sửa, xóa và xem sân bay |
| Aircraft | Thêm, sửa, xóa và xem máy bay |
| Booking | Tạo, xem và hủy đơn đặt vé |
| Seat | Kiểm tra trạng thái và lựa chọn ghế |
| Payment | Kiểm tra quy trình thanh toán mô phỏng |
| Ticket | Kiểm tra phát hành và hiển thị vé |
| Admin | Kiểm tra Dashboard và các chức năng quản trị |
| Deployment | Kiểm tra khả năng kết nối giữa Frontend và Backend đã triển khai |

### Một số trường hợp kiểm thử quan trọng

- Đăng ký bằng email đã tồn tại.
- Đăng nhập sai mật khẩu.
- Truy cập chức năng yêu cầu đăng nhập khi chưa xác thực.
- Tìm kiếm chuyến bay với sân bay đi và đến giống nhau.
- Tạo chuyến bay với thông tin tham chiếu không hợp lệ.
- Tạo chuyến bay có thời gian đến không hợp lệ.
- Đặt ghế đã được người khác lựa chọn.
- Truy cập đơn đặt vé không thuộc quyền sở hữu.
- Thực hiện các thao tác quản trị bằng tài khoản không có quyền Admin.
- Kiểm tra dữ liệu sau khi cập nhật trên MongoDB.

---

## 12. Kết luận

Airline Booking System – IceTeaJourney là dự án giúp nhóm vận dụng kiến thức về phát triển ứng dụng Web Full-stack vào một bài toán thực tế.

Thông qua dự án, các thành viên đã có cơ hội thực hành:

- Xây dựng giao diện bằng React và TypeScript.
- Phát triển RESTful API bằng Node.js và Express.
- Thiết kế và thao tác cơ sở dữ liệu MongoDB.
- Xây dựng hệ thống xác thực và phân quyền bằng JWT.
- Xử lý các nghiệp vụ tìm kiếm chuyến bay, đặt vé, chọn ghế, thanh toán và phát hành vé.
- Xây dựng trang quản trị và quản lý dữ liệu.
- Sử dụng Git và GitHub để quản lý mã nguồn và làm việc nhóm.
- Triển khai ứng dụng lên các nền tảng trực tuyến.

Dự án là nền tảng để nhóm tiếp tục mở rộng và hoàn thiện các chức năng trong tương lai, hướng đến một hệ thống đặt vé máy bay trực tuyến hoàn chỉnh hơn.

---

**Dự án:** Airline Booking System – IceTeaJourney  
**Môn học:** Web Programming  
**Nhóm thực hiện:** Group 10  
**Frontend:** React, TypeScript, Vite  
**Backend:** Node.js, Express, TypeScript  
**Database:** MongoDB Atlas  
**Deployment:** Netlify và Render