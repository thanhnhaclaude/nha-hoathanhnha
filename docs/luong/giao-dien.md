# Sổ luồng Giao diện & cửa hàng

## Trạng thái hiện tại
- Giao diện mới Phiên bản 3 (Bán hàng chuyển đổi cao — header tìm kiếm & cam kết 1.17, hero + hộp chọn dịp 5 giây, bộ lọc nhanh Dịp & Ngân sách, thẻ SP có sẵn Đặt ngay + Zalo, thanh chốt đơn dính đáy mobile); bản gốc lưu vĩnh viễn tại nhánh `backup/ui-goc-2026-12-16` và tag `ui-goc-2026-12-16` để hoàn tác 1 lệnh khi cần.
- Nút gọi/Zalo/Messenger bo tròn trong mô tả sản phẩm (9bf7b16).
- Trang danh mục, sản phẩm, bài viết, khu vực cache CDN 5 phút; trang chủ ISR 5 phút.

## Quyết định đã chốt
- Phí giao: nội thành miễn phí, không theo giá trị đơn; ngoại thành 50.000đ – 200.000đ tùy khoảng cách, shop báo khi xác nhận đơn (chủ shop chốt 8/11/2026).
- Font, cỡ chữ theo flowervsflorist.com (178abec).

## Việc cần làm tiếp
- Khi form đặt hàng có chọn quận/huyện: tính phí ngoại thành tự động (`shippingConfig` hiện luôn trả 0).
- `npm run lint` còn 2 lỗi `react-hooks/purity` có từ trước (`post-form.tsx` và 1 chỗ khác), không chặn build.
- Khi shop gửi số nhà Cần Giờ: thêm vào `site.stores`, `storeAreas` và đổi "20 cửa hàng" trong `home-view.tsx` thành 21.
- [từ van-hanh, rà soát 2/12] Bài và mô tả quản lý bằng file (`content/bai-viet/`, `src/lib/maintenance/`) bị ghi lại mỗi lần máy chủ khởi động: sửa hoặc tắt xuất bản trong `/admin` sẽ mất sau lần deploy kế. Thêm dòng cảnh báo trong form admin cho các bài này.
- [từ van-hanh, rà soát 2/12] `datePublished` và thẻ `<time>` in giờ Việt Nam kèm đuôi "Z" nên lệch +7 giờ (`[slug]/page.tsx`, `post-card.tsx`, `the/[tag]/page.tsx`): đổi "Z" thành "+07:00". `updated_at` đang lẫn hai kiểu giờ (drizzle ghi UTC, SQL thô ghi giờ Việt Nam).
- [từ van-hanh, rà soát 2/12] `[slug]/page.tsx` truy vấn trang, sản phẩm, danh mục 2 lần mỗi lượt xem (metadata và trang): bọc `getPageBySlug`, `getProductBySlug`, `getCategoryBySlug` bằng `cache()` của React.

## Nhật ký
- 2026-12-16 — Tinh chỉnh cân đối đa thiết bị (360px/375px/768px/1440px) sau kiểm tra trực quan: khóa nút `Đặt ngay` + `Zalo` luôn 1 dòng không rớt chữ trên mobile 360px (`product-card.tsx`, `home-catalog-tabs.tsx`); cân đều chiều cao 6 thẻ dịp + xếp 6 nút nhu cầu thành lưới 3×2 hết chip lẻ & cân đều 4 thẻ cam kết (`home-view.tsx`); rút gọn placeholder tìm kiếm không bị cắt chữ ở tablet 768px (`header.tsx`); đưa nút Thêm vào giỏ/Gọi/Zalo & khung cam kết lên ngay màn hình đầu trên trang chi tiết sản phẩm (`[slug]/page.tsx`) — (commit này)
- 2026-12-16 — Áp dụng giao diện Phiên bản 3 (Bán hàng chuyển đổi cao) sau khi chủ shop duyệt từ 3 bản demo: lưu bản gốc tại nhánh `backup/ui-goc-2026-12-16` & tag `ui-goc-2026-12-16`; cập nhật `header.tsx`, `product-card.tsx` (thêm nút Đặt ngay + Zalo trực tiếp, badge Giao 60–90p), `home-view.tsx` + `home-catalog-tabs.tsx` (hero + hộp chọn dịp 5s + lọc ngân sách + banner Zalo/Gọi), `floating-contact.tsx` (thanh dính đáy mobile), `[slug]/page.tsx` (nút Zalo xanh & khung cam kết 1.17/VAT); giữ nguyên 100% JSON-LD, SEO & LCP — (commit này)
- 2026-12-13 — Chuẩn hóa SEO & GA4 đợt 2: thêm tải dự phòng GA4 sau 3,5 giây và `transport_type: "beacon"` cho sự kiện `generate_lead` (`deferred-tag-loader.tsx`); đồng bộ 14/14 mục 1.17 (`34 tỉnh thành`, VAT 8–10%, 60–90 phút) trong `llms.txt`, `site.ts`, `home-view.tsx`; chuẩn hóa Title 45–60 ký tự + VoC Meta cho `/hoa-khai-truong/`, `/hoa-chia-buon/`, `/shop-hoa-tuoi-da-nang/`, `/shop-hoa-tuoi-gan-day/` (`area-meta.ts`, `seo.ts`); thêm Schema `Florist` cho bài chi nhánh thật và `CollectionPage` + `ItemList` cho trang danh mục (`[slug]/page.tsx`) — (commit này)
- 2026-12-12 — [từ van-hanh] Chặn rò `?t=<token>` đơn hàng vào GA4 (`google-tags.tsx`); bổ sung `alt` cho 6 ảnh tròn danh mục và gán đúng URL chi nhánh cho 20 node `Florist` trang chủ (`home-view.tsx`); thêm ô bẫy bot (honeypot) vào form đặt hoa (`checkout-form.tsx`) — (commit này)
- 2026-12-02 — Giờ đặt đơn trong admin hết lệch +7 giờ (`formatDateTime` in theo UTC, cùng quy ước với ngày đăng bài); `?page` vượt số trang thật trả 404 ở danh mục, danh mục bài viết, /cua-hang/ (trước đó là trang rỗng index được); nhật ký bảo mật dời sang sổ Vận hành — (commit này)
- 2026-11-08 — Phí giao về "nội thành miễn phí" ở thanh toán, giỏ hàng, đơn hàng, email, dữ liệu Google, trang chủ; `SHIPPING_FEE`, `FREE_SHIPPING_THRESHOLD` thôi dùng — (commit này)
- 2026-11-07 — [từ seo] Mô tả tìm kiếm trang sản phẩm: bỏ đoạn khuyến mãi chung của web cũ và mô tả chép y tiêu đề (`generateMetadata`, `seoMetadata`) — (commit này)
- 2026-11-06 — [từ noi-dung] Trang khu vực khai báo Florist cho mọi địa chỉ trong `SHOP_ADDRESSES` (tên theo Maps), một khối cho mỗi địa chỉ — (commit này)
- 2026-11-04 — Nút Địa Điểm tính cả trang khu vực, khối khu vực lên đầu /dia-diem/ — (commit này)
- 2026-11-04 — Gộp Khu vực vào bộ lọc Địa Điểm (admin), xóa 2 danh mục trống tp-ho-chi-minh, da-nang và chuyển hướng 301 — (commit này)
- 2026-11-04 — Thêm nút Khu vực vào Bài viết & trang (admin), quy tắc chủ shop xem localhost trước khi push — (commit này)
- 2026-11-04 — Trang khu vực hiện ở tab Danh mục bài viết (admin) và trên /dia-diem/, vẫn là danh mục sản phẩm để giữ URL và lưới sản phẩm — (commit này)
- 2026-11-03 — Thêm 7 cửa hàng vào `site.ts`, trang chủ ghi 20 cửa hàng, chủ shop cho làm trong phiên Nội dung — (commit này)
- 2026-10-30 — Tạo sổ luồng từ CLAUDE.md và lịch sử commit — (commit này)
