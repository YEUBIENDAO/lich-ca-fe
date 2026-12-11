# Ký Ức Phố Xưa & Vị Đắng Cà Phê — Cà Phê Nhớ (Đà Nẵng)

Ấn phẩm lịch xé tuần hoài cổ dành cho quán cà phê sưu tầm cổ vật **Cà Phê Nhớ — 355 Phan Bội Châu, Phường Bàn Thạch, Thành phố Đà Nẵng**.

## Tính năng chính
- **Lịch xé tuần tương tác (21 tuần):** Hỗ trợ vuốt ngang trên điện thoại hoặc bấm nút xé tờ sang tuần mới, lật mặt trước / mặt sau đọc lời bình và câu chuyện sưu tầm.
- **Đổi ảnh cổ vật từng tuần:** Chọn ảnh từ bộ sưu tập có sẵn của quán, tải ảnh từ điện thoại/máy tính (tự động nén gọn), hoặc dán URL ảnh; lưu trực tiếp trong `localStorage`.
- **Cập nhật thông tin quán:** Chỉnh sửa tên quán, slogan, địa chỉ tại Đà Nẵng, giờ mở cửa, số điện thoại và quà tặng tri ân đồng bộ tức thì trên tờ lịch.
- **PWA-ready:** Hoạt động mượt mà trên điện thoại, hỗ trợ cài đặt ra màn hình chính và xem ngoại tuyến.

## Triển khai lên GitHub & Vercel
1. Đẩy mã nguồn lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Lich xe tuan Ca Phe Nho"
   git branch -M main
   git remote add origin <URL-repo-GitHub-cua-ban>
   git push -u origin main
   ```
2. Vào [vercel.com](https://vercel.com), chọn **Add New Project**, kết nối repository GitHub vừa tạo và bấm **Deploy** (`vercel.json` đã cấu hình sẵn `npm run build` và thư mục `dist`).
