# Backend Portfolio

Portfolio song ngữ của Trần Thái Quốc, xây dựng bằng Next.js App Router, TypeScript và Tailwind CSS.

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000. Trang tiếng Anh ở `/en`, trang tiếng Việt ở `/vi`.

```bash
npm run lint
npm run build
npm start
```

Nội dung hai ngôn ngữ, thông tin liên hệ và các dự án nằm trong `src/lib/content.ts`.

## Cập nhật thông tin liên hệ

- Điền URL cá nhân vào `profile.linkedin` trong `src/lib/content.ts`. Trang tự ẩn liên kết khi giá trị này trống.
- Thay `public/Tran-Thai-Quoc-CV.pdf` để cập nhật cả hai nút tải CV. Tệp này là bản sao độc lập với CV trên Desktop.
