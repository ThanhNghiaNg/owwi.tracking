# Nhịp / TrackingApp

Mobile-first, offline-first PWA for tracking daily activities across day, week, month, and year.

## Run

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm test
npm run build
```

Preview production output:

```bash
npm run preview
```

## Current capabilities

- One-tap capture from Today; two-tap capture from any period
- Undo latest capture
- Day/week/month/year aggregation and period navigation
- Seven-day consistency view
- IndexedDB persistence
- Installable PWA/service worker
- Responsive, reduced-motion and keyboard-focus support

Product rationale and future sync architecture: [`PRODUCT.md`](./PRODUCT.md).
Generated design source of truth: [`design-system/trackingapp/MASTER.md`](./design-system/trackingapp/MASTER.md).

## Tài khoản, xác thực và đồng bộ

Nhịp có hai vùng dữ liệu tách biệt:

- **Local**: IndexedDB trên thiết bị; không bị xóa hoặc ghi đè khi đăng nhập/đăng xuất.
- **Cloud account**: snapshot MongoDB riêng theo user. Khi đăng nhập, UI dùng snapshot account; đăng xuất quay về local.

Quy tắc consent/sync:

1. Account chưa có cloud data + local có data → hỏi trước khi upload.
2. Account đã có cloud data → tải cloud data, không hỏi upload local và không tự gửi local.
3. Sync dùng `revision`; stale client nhận `409 REVISION_CONFLICT`, không ghi đè dữ liệu mới.
4. Thay đổi khi đang đăng nhập được ghi vào cloud snapshot; local vẫn nguyên vẹn.

### Chạy development

```bash
cp .env.example .env
# điền biến môi trường
npm run dev:api   # API :5021
npm run dev       # PWA :5020, proxy /api → :5021
```

Biến bắt buộc: `MONGODB_URI`, `JWT_SECRET`, `SMTP_NAME`, `SMTP_PASSWORD`, `GOOGLE_CLIENT_ID`, `VITE_GOOGLE_CLIENT_ID`. Gmail SMTP dùng app password; không dùng mật khẩu Gmail thường. Google OAuth cần thêm origin `http://localhost:5020` (và domain HTTPS production) trong Google Cloud Console.

Auth cookie: httpOnly, SameSite=Lax; production bật Secure. OTP 10 phút; reset link 30 phút; password bcrypt cost 12; auth endpoints rate-limited.


## Deploy Vercel (frontend + API)

1. Import this repository into Vercel.
2. Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `APP_URL`, `SMTP_NAME`, `SMTP_PASSWORD`, `GOOGLE_CLIENT_ID`, `VITE_GOOGLE_CLIENT_ID`.
3. Set `APP_URL` to the production Vercel/custom-domain URL, then deploy.

Vercel serves the Vite PWA and the Express API together under `/api`; `API_PORT` is not used in production. MongoDB must be reachable from Vercel (MongoDB Atlas recommended). Add the deployed origin to the Google OAuth Web client.
