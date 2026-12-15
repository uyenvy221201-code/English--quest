# English Quest – bộ khung triển khai v1

Đây là **bộ khung website có thể triển khai trên Vercel**, chưa phải hệ thống hoàn chỉnh đã chạy online.

## Có trong gói
- Giao diện responsive English Quest.
- Khu vực Teacher Sign in chỉ nhập mã.
- API kiểm tra mã giáo viên ở phía máy chủ, mã mặc định cấu hình là `22122026`.
- API AI Writing gọi Gemini ở phía máy chủ và yêu cầu kết quả JSON song ngữ.
- SQL tạo các bảng lớp, học sinh, bài viết và bài tập; bật RLS và không mở quyền truy cập công khai.
- Speaking được lược bỏ.

## Còn phải cấu hình / phát triển
- Chưa có danh sách lớp và học sinh; cần nhập dữ liệu thật.
- Luồng đăng nhập học sinh và cấp student session chưa được nối hoàn chỉnh.
- Teacher dashboard và import đề mới là khung giao diện, chưa có API quản lý.
- Chưa có lưu kết quả Writing vào database, XP/coins, quiz engine và báo cáo.
- Chưa được deploy hoặc kiểm thử trên tài khoản Supabase/Vercel/Gemini của bạn.

## Triển khai
1. Tạo GitHub repository `english-quest`, tải toàn bộ nội dung thư mục này lên.
2. Vercel → Add New → Project → Import Git Repository.
3. Trong Vercel → Settings → Environment Variables, thêm các biến từ `.env.example`.
   - `SUPABASE_SERVICE_ROLE_KEY` là secret, tuyệt đối không đưa vào frontend, GitHub hay chat.
   - `SESSION_SECRET` cần là chuỗi ngẫu nhiên dài.
   - `TEACHER_ACCESS_CODE` đặt `22122026`.
   - `GEMINI_API_KEY` lấy từ Google AI Studio.
4. Trong Supabase → SQL Editor, chạy `supabase/schema.sql`.
5. Deploy lại sau khi thêm biến môi trường.

**Quan trọng:** Không chia sẻ `service_role key`, Gemini API key, mật khẩu database hoặc `SESSION_SECRET`. Mã giáo viên dùng chung chỉ là lớp bảo vệ đơn giản; trước khi dùng với dữ liệu học sinh thật cần hoàn thiện xác thực, giới hạn truy cập và API phân quyền.
