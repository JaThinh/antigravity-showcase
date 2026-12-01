# Google Antigravity — 3D Motion Showcase (Remotion)

Video motion showcase **Full HD 16:9 (`1920x1080`, `60fps`, `3000 frames = 50s`)** được xây dựng hoàn toàn bằng code với **Remotion + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons**, cá nhân hoá cho không gian làm việc **Google Antigravity** và dự án **H-Lab (`dev_dacs`)** của **Phạm Lê Gia Thịnh ([@JaThinh](https://github.com/JaThinh))**.

---

## Điểm nổi bật kỹ thuật

- **100% Deterministic Frame Animation:** Toàn bộ chuyển động 60fps được tính toán theo frame qua `useCurrentFrame()`, `spring()`, `interpolate()` của Remotion — đảm bảo xuất MP4 mượt tuyệt đối, không lệch/đứng hình.
- **Kiến trúc CSS 3D Đa tầng (`preserve-3d`):** Sân khấu `CameraRig` hỗ trợ góc nghiêng 3D, mặt lưới chân trời hút sâu, hạt ánh sáng đa chiều sâu trục Z, cú máy zoom cận cảnh `2.6x` và hiệu ứng lắp ráp tách lớp `FigmaWireframe`.
- **Tích hợp dự án thực tế `dev_dacs` (H-Lab):**
  - **Scene 1 (`0s – 2.5s`):** Mở đầu với logo vòm cong đa sắc `AntigravityLogo` và vành đai quỹ đạo hành tinh 3D.
  - **Scene 2 (`2.5s – 10s`):** Giao diện Antigravity của **Phạm Lê Gia Thịnh**, gõ `"Xin chào"`, zoom cận cảnh `2.6x` bấm gửi và phản hồi trực tiếp từ `Gemini 4 Carbon High`.
  - **Scene 3 (`10s – 20s`):** Thẻ đăng nhập kính mờ `Agent Access` trên nền tinh vân sao chuyển tiếp sang ma trận 3D **5x2 `AI Agent · 10-Station API KeyPool`**.
  - **Scene 4 (`20s – 29s`):** Swarm 10 `@agent` tự động dựng giao diện **H-Lab · Quản Lí Phòng Lab** (`dev_dacs/frontend` — 14 trang HTML5 Glassmorphism, `TB001–TB012`, trợ lý `LabBot AI`).
  - **Scene 5 (`29s – 38s`):** Swarm 12 `@agent` dựng ma trận 3D kiến trúc **4 Trụ cột OOP & PostgreSQL 15 3-Tier Core** (`dev_dacs/backend` — `CloudSQL → LocalPG → PGlite`, `7/7 Test Suites`).
  - **Scene 6 (`38s – 50s`):** Tinh vân vũ trụ xanh lam – vàng cam, trục chữ xoay 3D `"Build" → "Swarm" → "Code"`, nổ loé sáng sao 4 cánh mở ra kết màn **`Antigravity · BUILD WHAT YOU WANT`**.

---

## Cài đặt & Chạy thử

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000` để xem trực tiếp trên **Remotion Studio**.

## Xuất file Video MP4 (1080p 60fps)

```bash
npx remotion render AntigravityShowcase out/antigravity-giathinh.mp4
```

---

## Tác giả

**Phạm Lê Gia Thịnh** — [@JaThinh](https://github.com/JaThinh)
