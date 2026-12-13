/**
 * Kế hoạch SEO 2.03: trang /shop-hoa-tuoi-ha-noi/ liệt kê đủ 12 chi nhánh Hà Nội theo quận nội thành
 * (SHOP_LIST, shop xác nhận 5/11/2026 đều là mặt bằng thật), bảng giá thật từ DB, hướng dẫn giao bệnh viện/văn phòng/nhà tang lễ Hà Nội, FAQ.
 * Chạy sau syncCityPages/syncAreaMeta để ghi đè mô tả mẫu chung. Chạy lặp lại an toàn.
 */
import type { Connection } from "mysql2/promise";
import { site } from "../site";
import { SHOP_LIST } from "./shop-addresses";
import { SERVICE } from "./service-facts";
import { priceRows } from "./da-nang-page";

const SLUG = "shop-hoa-tuoi-ha-noi";

function html(table: string) {
  const tel = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;
  const shops = SHOP_LIST.filter((s) => s.prov === "HÀ NỘI");
  const row = (s: (typeof shops)[number]) => {
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${s.addr}`)}`;
    const street = s.addr.replace(/,?\s*(Thành phố )?Hà Nội.*$/, "");
    return `<tr><td><a href="/${s.page}/">${s.area}</a></td><td>${street} · <a href="${maps}" rel="nofollow noopener" target="_blank">chỉ đường</a></td><td>${SERVICE.deliveryCity}</td></tr>`;
  };
  return `<p>Hoa Thanh Nhã có ${shops.length} chi nhánh phủ khắp 12 quận nội thành Hà Nội. Khi đặt hoa online, đơn được chuyển về cửa hàng gần người nhận nhất để cắm hoa tươi mới và giao tận nơi trong ${SERVICE.deliveryCity}, miễn phí giao nội thành và luôn chụp ảnh hoa thật gửi qua Zalo trước khi giao.</p>

<h2>${shops.length} chi nhánh nội thành Hà Nội</h2>
<table>
<thead><tr><th>Quận</th><th>Địa chỉ</th><th>Giao hoa</th></tr></thead>
<tbody>
${shops.map(row).join("\n")}
</tbody>
</table>
<p>Tất cả chi nhánh Hà Nội mở cửa ${SERVICE.openHours} hằng ngày; khung giờ giao hoa ${SERVICE.deliveryHours}. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao ngay trong ngày. Các quận nội thành miễn phí giao; khu vực ngoại thành (Gia Lâm, Đông Anh, Thanh Trì, Hoài Đức, Đan Phượng, Sóc Sơn, Sơn Tây…) giao ${SERVICE.deliveryProvince}, phụ thu ${SERVICE.outerFee} tùy khoảng cách và shop luôn báo rõ trước khi xác nhận đơn.</p>

<h2>Bảng giá hoa tươi Hà Nội</h2>
<table>
<thead><tr><th>Loại hoa</th><th>Giá</th><th>Phù hợp</th></tr></thead>
<tbody>
${table}
</tbody>
</table>
<p>Giá niêm yết trên website là giá bán thật, chưa gồm VAT 8–10% (có xuất hóa đơn đỏ khi công ty báo lúc đặt). Miễn phí thiệp chúc mừng ghi tay và băng rôn khai trương, chia buồn đúng lễ nghi.</p>

<h2>Giao hoa tới bệnh viện, tòa nhà văn phòng &amp; nhà tang lễ Hà Nội</h2>
<ul>
<li><strong>Văn phòng &amp; khu đô thị:</strong> giao tận sảnh lễ tân Keangnam Landmark 72, Lotte Center Liễu Giai, khu phố cổ Hoàn Kiếm, Vinhomes Royal City, Times City, Smart City, Ocean Park.</li>
<li><strong>Bệnh viện lớn:</strong> giao hoa chúc mừng, thăm hỏi tại Bệnh viện Bạch Mai, Việt Đức, Trung ương Quân đội 108, Vinmec Times City, Đại học Y Hà Nội.</li>
<li><strong>Hoa chia buồn giao gấp tới nhà tang lễ:</strong> hỗ trợ giao nhanh đúng giờ viếng tại Nhà tang lễ Quốc gia (số 5 Trần Thánh Tông), 125 Phùng Hưng, Bệnh viện 354, Thanh Nhàn và Cầu Giấy.</li>
</ul>
<p>Khi đặt giao tới chung cư hoặc tòa nhà văn phòng, bạn ghi rõ tên tòa, tầng/căn hộ và số điện thoại người nhận để shipper liên hệ ngay khi tới sảnh.</p>

<h2>Câu hỏi thường gặp khi đặt hoa ở Hà Nội</h2>
<h3>Shop hoa tươi Hoa Thanh Nhã ở Hà Nội có những chi nhánh nào?</h3>
<p>Shop có ${shops.length} chi nhánh tại ${shops.map((s) => s.area).join(", ")}. Bạn bấm từng quận ở bảng trên để xem đường đi Google Maps gần nhất.</p>
<h3>Đặt hoa Hà Nội giao gấp trong ngày được không?</h3>
<p>Được. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày: 12 quận nội thành ${SERVICE.deliveryCity} (miễn phí giao), huyện ngoại thành ${SERVICE.deliveryProvince}.</p>
<h3>Có xem ảnh hoa thật trước khi shipper đi giao không?</h3>
<p>Có. Thợ cắm xong sẽ chụp ảnh thật bó hoa/kệ hoa kèm băng rôn gửi bạn duyệt qua Zalo trước khi giao. Hoa giống mẫu khoảng 95%; nếu hoa héo hoặc sai mẫu được đổi trả hoặc hoàn tiền 100% trong 24 giờ (<a href="/chinh-sach-hoan-tien-va-tra-hang/">chính sách đổi trả</a>).</p>
<h3>Thanh toán và xuất hóa đơn VAT tại Hà Nội thế nào?</h3>
<p>Hỗ trợ chuyển khoản VietQR hoặc tiền mặt khi nhận hoa (COD). Công ty đặt hoa khai trương, sự kiện cần xuất hóa đơn đỏ VAT chỉ cần nhắn thông tin công ty ngay khi đặt.</p>

<p>Gọi hoặc nhắn Zalo ${tel} để được tư vấn mẫu hoa phù hợp ngân sách. Xem thêm: <a href="/dien-hoa-online/">điện hoa online toàn quốc</a> · <a href="/shop-hoa-tuoi-gan-day/">tìm tiệm hoa gần đây</a>.</p>`;
}

export async function syncHanoiPage(db: Connection): Promise<string[]> {
  const shops = SHOP_LIST.filter((s) => s.prov === "HÀ NỘI").length;
  await db.query("update categories set description = ? where slug = ?", [html(await priceRows(db)), SLUG]);
  await db.query(
    `insert into seo_meta (path, title, description) values (?, ?, ?)
     on duplicate key update title = values(title), description = values(description)`,
    [
      `/${SLUG}/`,
      `Shop Hoa Tươi Hà Nội – ${shops} Chi Nhánh, 60–90p | Hoa Thanh Nhã`,
      `Shop hoa tươi Hà Nội với ${shops} chi nhánh nội thành: Đống Đa, Cầu Giấy, Ba Đình, Hoàn Kiếm… Giao ${SERVICE.deliveryCity} miễn phí, gửi ảnh Zalo trước khi giao. Gọi ${site.phoneDisplay}.`,
    ],
  );
  return [`✓ Trang Hà Nội (2.03): ${shops} chi nhánh`];
}
