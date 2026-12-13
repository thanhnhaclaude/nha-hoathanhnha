/**
 * Kế hoạch SEO 2.03: trang /shop-hoa-tuoi-thanh-pho-ho-chi-minh/ liệt kê đủ 24 chi nhánh TP.HCM theo quận
 * (SHOP_LIST, shop xác nhận 5/11/2026 đều là mặt bằng thật), bảng giao theo quận/huyện, bảng giá thật từ DB, FAQ.
 * Chạy sau syncCityPages/syncAreaMeta để ghi đè mô tả mẫu chung và tiêu đề "6 cửa hàng". Chạy lặp lại an toàn.
 */
import type { Connection } from "mysql2/promise";
import { site } from "../site";
import { SHOP_LIST } from "./shop-addresses";
import { SERVICE } from "./service-facts";
import { priceRows } from "./da-nang-page";

const SLUG = "shop-hoa-tuoi-thanh-pho-ho-chi-minh";
const OUTER = /^shop-hoa-tuoi-huyen-/;

function html(table: string) {
  const tel = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;
  const shops = SHOP_LIST.filter((s) => s.prov === "HỒ CHÍ MINH");
  const row = (s: (typeof shops)[number]) => {
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${s.addr}`)}`;
    const street = s.addr.replace(/,?\s*(Thành phố )?Hồ Chí Minh.*$/, "");
    const outer = OUTER.test(s.page);
    return `<tr><td><a href="/${s.page}/">${s.area}</a></td><td>${street} · <a href="${maps}" rel="nofollow noopener" target="_blank">chỉ đường</a></td><td>${outer ? SERVICE.deliveryProvince : SERVICE.deliveryCity}</td></tr>`;
  };
  const inner = shops.filter((s) => !OUTER.test(s.page));
  const outer = shops.filter((s) => OUTER.test(s.page));
  return `<p>Hoa Thanh Nhã có ${shops.length} chi nhánh tại TP. Hồ Chí Minh, mỗi quận, huyện đều có cửa hàng nhận đơn. Đặt hoa online, shop cắm hoa ở chi nhánh gần người nhận và giao tận nơi: nội thành ${SERVICE.deliveryCity}, miễn phí giao, gửi ảnh hoa thật qua Zalo trước khi giao.</p>

<h2>${inner.length} chi nhánh nội thành</h2>
<table>
<thead><tr><th>Quận</th><th>Địa chỉ</th><th>Giao hoa</th></tr></thead>
<tbody>
${inner.map(row).join("\n")}
</tbody>
</table>

<h2>${outer.length} chi nhánh ngoại thành</h2>
<table>
<thead><tr><th>Huyện</th><th>Địa chỉ</th><th>Giao hoa</th></tr></thead>
<tbody>
${outer.map(row).join("\n")}
</tbody>
</table>
<p>Tất cả chi nhánh mở cửa ${SERVICE.openHours} hằng ngày; shop giao hoa ${SERVICE.deliveryHours}. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày. Nội thành miễn phí giao; ngoại thành phụ thu ${SERVICE.outerFee} tùy khoảng cách, shop báo trước khi giao.</p>

<h2>Bảng giá hoa tươi TP.HCM</h2>
<table>
<thead><tr><th>Loại hoa</th><th>Giá</th><th>Phù hợp</th></tr></thead>
<tbody>
${table}
</tbody>
</table>
<p>Giá trên website là giá bán thật, chưa gồm VAT. Thiệp ghi lời chúc và băng rôn khai trương, chia buồn miễn phí.</p>

<h2>Giao hoa đến bệnh viện, văn phòng, chung cư</h2>
<p>Điểm giao thường gặp: bệnh viện Chợ Rẫy, Từ Dũ, Nhân dân 115; khu văn phòng Quận 1, Phú Mỹ Hưng, Thủ Thiêm; Landmark 81, Vinhomes Central Park; sân bay Tân Sơn Nhất. Bạn ghi tên tòa nhà, số phòng hoặc căn hộ và số điện thoại người nhận; shipper gọi khi tới sảnh.</p>

<h2>Câu hỏi thường gặp</h2>
<h3>Shop hoa tươi Hoa Thanh Nhã ở TP.HCM có những chi nhánh nào?</h3>
<p>${shops.length} chi nhánh ở ${shops.map((s) => s.area).join(", ")}. Địa chỉ từng chi nhánh ở bảng trên.</p>
<h3>Đặt hoa giao trong ngày ở TP.HCM được không?</h3>
<p>Được. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày: các quận ${SERVICE.deliveryCity}, các huyện ${SERVICE.deliveryProvince}.</p>
<h3>Thanh toán thế nào?</h3>
<p>Chuyển khoản qua mã VietQR hoặc trả tiền mặt khi nhận hoa (COD). Công ty cần hóa đơn VAT, báo khi đặt.</p>
<h3>Hoa giao có giống mẫu không?</h3>
<p>Shop gửi ảnh hoa thật qua Zalo trước khi giao; hoa giống mẫu khoảng 95%. Hoa héo, sai mẫu được đổi hoặc hoàn tiền (<a href="/chinh-sach-hoan-tien-va-tra-hang/">chính sách đổi trả</a>).</p>

<p>Gọi hoặc nhắn Zalo ${tel} để được tư vấn mẫu. Xem thêm: <a href="/dien-hoa-online/">điện hoa online toàn quốc</a> · <a href="/shop-hoa-tuoi-gan-day/">cửa hàng hoa gần bạn</a>.</p>`;
}

export async function syncHcmPage(db: Connection): Promise<string[]> {
  const shops = SHOP_LIST.filter((s) => s.prov === "HỒ CHÍ MINH").length;
  await db.query("update categories set description = ? where slug = ?", [html(await priceRows(db)), SLUG]);
  await db.query("update seo_meta set title = ?, description = ? where path = ?", [
    `Shop Hoa Tươi TPHCM – ${shops} Chi Nhánh Các Quận, Giao Nhanh | Hoa Thanh Nhã`,
    `Shop hoa tươi TP.HCM: ${shops} chi nhánh ở mọi quận, huyện. Giao nội thành ${SERVICE.deliveryCity}, miễn phí, gửi ảnh hoa thật trước khi giao. Gọi ${site.phoneDisplay}.`,
    `/${SLUG}/`,
  ]);
  return [`✓ Trang TP.HCM (2.03): ${shops} chi nhánh`];
}
