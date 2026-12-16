# Sổ luồng Vận hành & bảo mật

## Trạng thái hiện tại
- Web chạy trên Hostinger Node.js (Node 20), tự deploy khi `main` có commit mới; Cloudflare Proxy + WAF (`403`) + Zero Trust `/admin*` + Cache Rule (`HIT`, loại trừ Next.js RSC) đã bật LIVE.
- `npm audit` 0 lỗ hổng (16/12/2026). `security-autofix.yml` chạy **2 lần/ngày (08:00 & 20:00 VN)**, Dependabot mỗi thứ Hai.
- Hostinger CHƯA có `SMTP_USER`, `SMTP_PASS`, `SHOP_EMAIL`, `SEPAY_API_KEY` (đọc từ `/api/health/` ngày 2/12/2026): web không gửi email báo đơn, chuyển khoản không tự xác nhận.
- Tác vụ hẹn giờ "hoathanhnha-theo-doi-web" trong app Claude chạy `npm run seo:watch` mỗi ngày 09:10 tại `D:\claude-hoa\hoathanhnha` (hỏng 27/11 – 2/12/2026 vì mất file cấu hình, đã tạo lại; lần chạy 23:39 ngày 2/12 thành công).
- Rà soát toàn dự án 2/12/2026: `reports/ra-soat-2026-12-02.md` (chỉ ở máy, `reports/` không lên GitHub).

## Quyết định đã chốt
- Dependabot không tự gộp, chủ shop xem rồi mới đưa lên `main`; bản vá bảo mật cùng phiên bản lớn do `security-autofix.yml` tự commit (4/11/2026).

## Việc cần làm tiếp
- [Shop] Khai báo trên Hostinger: `SMTP_USER`, `SMTP_PASS`, `SHOP_EMAIL` (Bước 8 trong `HUONG-DAN-DEPLOY-HOSTINGER.md`) và `SEPAY_API_KEY` (Bước 7). Chưa có thì đơn mới chỉ thấy trong `/admin`, và trang đơn hàng vẫn hứa "tự cập nhật Đã thanh toán".
- [Shop] Đưa DNS `hoathanhnha.com` qua Cloudflare Proxy (mây cam), bật WAF chặn `/wp-login.php`, `/wp-admin/`, `/xmlrpc.php` (`403`), bật Cloudflare Zero Trust Access cho `/admin*` (khai báo `CF_ACCESS_TEAM_DOMAIN`, `CF_ACCESS_AUD`, `ADMIN_EMAILS`) & dựng `staging.hoathanhnha.com` khóa Access theo trình tự `wherecanifindthis.com`.
- [Shop] Xoá cache CDN trong hPanel (đo live 12/12/2026 thấy `Age: 150824` giây ≈ 41,9 giờ dù header đặt `s-maxage=300`).
- 3 PR Dependabot đang mở (typescript 7, @types/node 26, nhóm bản nhỏ): xem rồi gộp hoặc đóng.
- Chờ chủ shop chốt: xoá file thừa (5 file svg mẫu của Next.js trong `public/`, `src/components/hero-slider.tsx`, `public/brand/giao-hoa-hoa-toc.webp`, `public/brand/icon-thanh-nha.png`) và `scripts/import-woo.ts` (web WordPress cũ không còn).
- Chờ chủ shop chốt: lịch sử git. Đề nghị giữ: `.git` 353 MB nhưng 351 MB là ảnh đang dùng trong `public/uploads`, xoá lịch sử chỉ giảm khoảng 2 MB và phải force-push (CLAUDE.md cấm).
- (đề xuất 30/10, từ seo) Workflow `site-health.yml` kiểm tra web 2 giờ/lần.
- `npx tsc --noEmit` cần `.next/types`: chạy `npx next typegen` hoặc `npm run build` trước.

## Nhật ký
- 2026-12-16 — Vá lỗ hổng `semver` (`GHSA-rfgr-cjwv-66j6`, `npm audit` 0 lỗ hổng cả prod & dev) và nâng lịch tự động vá `.github/workflows/security-autofix.yml` lên **2 lần/ngày (`08:00` & `20:00` giờ VN)** — (commit này)
- 2026-12-12 — Siết bảo mật đợt 1 chuẩn `wherecanifindthis.com`: bật 6/6 Security Headers hạng A + `poweredByHeader: false` (`next.config.ts`); chặn 308 tên miền tạm `*.hostingersite.com` (`src/proxy.ts`); thu gọn `/api/health/` bản công khai chỉ trả `{ status }` (chi tiết chỉ hiện cho admin); thêm `src/lib/rate-limit.ts` (IP hash) + honeypot + sẵn sàng Cloudflare Turnstile cho `/admin/login`, `placeOrder`, `/tra-cuu-don-hang/`; thêm xác thực Cloudflare Zero Trust Access JWT trong `src/lib/auth.ts`; bỏ `SHIPPING_FEE`/`FREE_SHIPPING_THRESHOLD` cũ ở `.env.example`; nâng `actions/checkout@v5` + `setup-node@v5` ở 2 workflow; chặn rò `?t=` vào GA4 (`google-tags.tsx`); tạo `public/llms.txt`; sửa 6 ảnh trống `alt` & URL 20 node `Florist` trang chủ (`home-view.tsx`) — (commit này)
- 2026-12-03 — Workflow IndexNow lần #28 lỗi `fetch failed`: lỗi mạng một lần trên máy GitHub, không phải lỗi code (27 lần trước chạy được, web và file khoá đều ổn). Workflow nay tự thử lại sau 1 phút; `scripts/indexnow.ts` in kèm nguyên nhân lỗi và từ chối tham số lạ. Gửi bù bằng tay: Git Bash đổi `/slug/` thành đường dẫn Windows nên script gửi cả 1.260 URL trong sitemap thay vì 1 (IndexNow nhận, HTTP 200) — (commit này)
- 2026-12-02 — Vá lỗ hổng Hostinger báo: minimatch 11.0.4 → 11.0.10 (CVE-2026-140006, 140007, 140008; qua `overrides`, chỉ đồ nghề dev), nodemailer 10.2.1 → 10.6.3 (GHSA-w5r8-mmxv-957g; web không dùng `attachDataUrls`); npm audit 0 lỗ hổng — (commit này)
- 2026-12-02 — Vá lỗ hổng chuyển hướng: lệnh 301 từ www lấy tên miền trong header `X-Forwarded-Host` và bị CDN lưu lại, nên một request là đủ làm cả trang chuyển sang tên miền lạ; nay chỉ nhận đúng `www.<tên miền shop>` (`src/proxy.ts`). Tạo luồng Vận hành, dời nhật ký bảo mật từ sổ Giao diện, tạo lại tác vụ theo dõi web — (608ef9d)
- 2026-12-01 — Vá lỗ hổng Hostinger báo: cross-spawn 7.0.6 → 7.1.2 (CVE-2026-137199), flatted 3.4.4 → 3.5.1 (qua `overrides`), mysql2 3.24.6 → 3.26.0; npm audit 0 lỗ hổng — (79cc02a)
- 2026-11-17 — Vá CVE-2026-119790: next 16.4.2 → 16.4.6; `security-autofix.yml` tự cài bản vá cho gói ghim cứng cùng phiên bản lớn (npm audit fix bỏ qua gói ghim cứng) — (840f744)
- 2026-11-04 — `security-autofix.yml` quét cả gói dev, thêm `.github/dependabot.yml` (hàng tuần, chờ 7 ngày, không tự gộp) — (557e7a7)
- 2026-11-04 — Vá CVE-2026-118764: nâng eslint 10, ép minimatch ^11.0.4 (chỉ đồ nghề dev, web không dùng) — (78ccd7b)
