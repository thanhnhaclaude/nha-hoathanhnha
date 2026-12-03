# Sổ luồng Vận hành & bảo mật

## Trạng thái hiện tại
- Web chạy trên Hostinger Node.js (Node 20), tự deploy khi `main` có commit mới; CDN của Hostinger (hcdn) đứng trước.
- `npm audit` 0 lỗ hổng (2/12/2026). `security-autofix.yml` chạy 08:00 mỗi ngày, Dependabot mỗi thứ Hai (3 PR đang mở, chưa gộp).
- Hostinger CHƯA có `SMTP_USER`, `SMTP_PASS`, `SHOP_EMAIL`, `SEPAY_API_KEY` (đọc từ `/api/health/` ngày 2/12/2026): web không gửi email báo đơn, chuyển khoản không tự xác nhận.
- Tác vụ hẹn giờ "hoathanhnha-theo-doi-web" trong app Claude chạy `npm run seo:watch` mỗi ngày 09:10 tại `D:\claude-hoa\hoathanhnha` (hỏng 27/11 – 2/12/2026 vì mất file cấu hình, đã tạo lại; lần chạy 23:39 ngày 2/12 thành công).
- Rà soát toàn dự án 2/12/2026: `reports/ra-soat-2026-12-02.md` (chỉ ở máy, `reports/` không lên GitHub).

## Quyết định đã chốt
- Dependabot không tự gộp, chủ shop xem rồi mới đưa lên `main`; bản vá bảo mật cùng phiên bản lớn do `security-autofix.yml` tự commit (4/11/2026).

## Việc cần làm tiếp
- [Shop] Khai báo trên Hostinger: `SMTP_USER`, `SMTP_PASS`, `SHOP_EMAIL` (Bước 8 trong `HUONG-DAN-DEPLOY-HOSTINGER.md`) và `SEPAY_API_KEY` (Bước 7). Chưa có thì đơn mới chỉ thấy trong `/admin`, và trang đơn hàng vẫn hứa "tự cập nhật Đã thanh toán".
- [Shop] Xoá cache CDN trong hPanel. Bản vá chuyển hướng www đã lên web 2/12 và đã thử (host lạ không còn bị chuyển hướng, www vẫn 301 đúng), nhưng URL khác nếu từng bị đầu độc thì chỉ xoá cache mới chắc.
- Giới hạn số lần thử: đăng nhập admin (hiện chỉ chậm 0,4 giây mỗi lần), tra cứu đơn (mã 6 chữ số + số điện thoại), đặt hàng (mỗi đơn gửi email tới địa chỉ khách tự nhập). Trước khi làm phải biết hcdn gửi IP khách ở header nào.
- `/api/health/` công khai cho thấy biến môi trường nào thiếu, host CSDL, nhật ký bảo trì: phần công khai chỉ nên còn `database.status`.
- CDN giữ trang chủ hơn 2 giờ (Age 7660 giây ngày 2/12) dù header ghi 5 phút: kiểm tra cấu hình cache hcdn, giá và bài mới có thể hiện chậm.
- Thiếu header bảo mật (HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy), còn lộ `x-powered-by`: thêm `headers()` và `poweredByHeader: false` trong `next.config.ts`.
- 3 PR Dependabot đang mở (typescript 7, @types/node 26, nhóm bản nhỏ): xem rồi gộp hoặc đóng.
- `.env.example` và README còn `SHIPPING_FEE`, `FREE_SHIPPING_THRESHOLD` (thôi dùng từ 8/11) và phần chuyển từ WordPress đã xong.
- Chờ chủ shop chốt: xoá file thừa (5 file svg mẫu của Next.js trong `public/`, `src/components/hero-slider.tsx`, `public/brand/giao-hoa-hoa-toc.webp`, `public/brand/icon-thanh-nha.png`) và `scripts/import-woo.ts` (web WordPress cũ không còn).
- Chờ chủ shop chốt: lịch sử git. Đề nghị giữ: `.git` 353 MB nhưng 351 MB là ảnh đang dùng trong `public/uploads`, xoá lịch sử chỉ giảm khoảng 2 MB và phải force-push (CLAUDE.md cấm).
- Hai workflow còn dùng `actions/checkout@v4`, `actions/setup-node@v4` (GitHub cảnh báo: chạy trên Node 20 đã hết hạn) và `node-version: 20`: nâng cùng lúc ở `indexnow.yml` và `security-autofix.yml`, giữ cùng bản Node với Hostinger.
- (đề xuất 30/10, từ seo) Workflow `site-health.yml` kiểm tra web 2 giờ/lần.
- `npx tsc --noEmit` cần `.next/types`: chạy `npx next typegen` hoặc `npm run build` trước.

## Nhật ký
- 2026-12-03 — Workflow IndexNow lần #28 lỗi `fetch failed`: lỗi mạng một lần trên máy GitHub, không phải lỗi code (27 lần trước chạy được, web và file khoá đều ổn). Workflow nay tự thử lại sau 1 phút; `scripts/indexnow.ts` in kèm nguyên nhân lỗi và từ chối tham số lạ. Gửi bù bằng tay: Git Bash đổi `/slug/` thành đường dẫn Windows nên script gửi cả 1.260 URL trong sitemap thay vì 1 (IndexNow nhận, HTTP 200) — (commit này)
- 2026-12-02 — Vá lỗ hổng Hostinger báo: minimatch 11.0.4 → 11.0.10 (CVE-2026-140006, 140007, 140008; qua `overrides`, chỉ đồ nghề dev), nodemailer 10.2.1 → 10.6.3 (GHSA-w5r8-mmxv-957g; web không dùng `attachDataUrls`); npm audit 0 lỗ hổng — (commit này)
- 2026-12-02 — Vá lỗ hổng chuyển hướng: lệnh 301 từ www lấy tên miền trong header `X-Forwarded-Host` và bị CDN lưu lại, nên một request là đủ làm cả trang chuyển sang tên miền lạ; nay chỉ nhận đúng `www.<tên miền shop>` (`src/proxy.ts`). Tạo luồng Vận hành, dời nhật ký bảo mật từ sổ Giao diện, tạo lại tác vụ theo dõi web — (608ef9d)
- 2026-12-01 — Vá lỗ hổng Hostinger báo: cross-spawn 7.0.6 → 7.1.2 (CVE-2026-137199), flatted 3.4.4 → 3.5.1 (qua `overrides`), mysql2 3.24.6 → 3.26.0; npm audit 0 lỗ hổng — (79cc02a)
- 2026-11-17 — Vá CVE-2026-119790: next 16.4.2 → 16.4.6; `security-autofix.yml` tự cài bản vá cho gói ghim cứng cùng phiên bản lớn (npm audit fix bỏ qua gói ghim cứng) — (840f744)
- 2026-11-04 — `security-autofix.yml` quét cả gói dev, thêm `.github/dependabot.yml` (hàng tuần, chờ 7 ngày, không tự gộp) — (557e7a7)
- 2026-11-04 — Vá CVE-2026-118764: nâng eslint 10, ép minimatch ^11.0.4 (chỉ đồ nghề dev, web không dùng) — (78ccd7b)
