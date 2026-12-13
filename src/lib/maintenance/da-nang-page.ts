/**
 * Kế hoạch SEO 2.02: viết lại bài /shop-hoa-tuoi-da-nang/ (bài cũ từ WordPress là "Top 14 shop hoa Đà Nẵng",
 * liệt kê địa chỉ, số điện thoại đối thủ và địa chỉ cũ 5 Trần Văn Cẩn). Nội dung mới chỉ nói về 2 cửa hàng thật
 * (storeAreas), giao hoa theo quận, bảng giá lấy giá thấp nhất thật trong DB mỗi lần khởi động, FAQ.
 * Cam kết giao hàng lấy từ SERVICE (1.17). Chạy lặp lại an toàn: chỉ ghi khi nội dung khác.
 */
import type { Connection } from "mysql2/promise";
import { site, storeAreas, cityHubs } from "../site";
import { SERVICE } from "./service-facts";

const SLUG = "shop-hoa-tuoi-da-nang";
const TITLE = "Shop Hoa Tươi Đà Nẵng – 2 Cửa Hàng Thanh Khê & Cẩm Lệ";
const PRICE = "case when p.sale_price > 0 and p.sale_price < p.price then p.sale_price else p.price end";

const GROUPS: [slug: string, label: string, use: string][] = [
  ["hoa-bo", "Bó hoa tươi", "Sinh nhật, tình yêu, tốt nghiệp"],
  ["hoa-sinh-nhat", "Hoa sinh nhật", "Tặng người thân, đồng nghiệp"],
  ["hoa-gio", "Giỏ hoa", "Chúc mừng, thăm hỏi, tặng sếp"],
  ["ke-hoa-khai-truong", "Kệ hoa khai trương", "Khai trương cửa hàng, văn phòng"],
  ["lan-ho-diep", "Lan hồ điệp", "Quà tặng đối tác, mừng tân gia"],
  ["hoa-chia-buon", "Hoa chia buồn", "Viếng tang lễ, đám tang"],
];

const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN")}₫`;

/** Dòng bảng giá "từ …" theo giá thấp nhất đang bán trong DB (dùng chung cho các trang thành phố) */
export async function priceRows(db: Connection) {
  const prices = await minPrices(db);
  return GROUPS.filter(([slug]) => prices.has(slug))
    .map(([slug, label, use]) => `<tr><td><a href="/${slug}/">${label}</a></td><td>từ ${vnd(prices.get(slug)!)}</td><td>${use}</td></tr>`)
    .join("\n");
}

async function minPrices(db: Connection) {
  const [rows] = (await db.query(
    `select c.slug, min(${PRICE}) lo from categories c join product_categories pc on pc.category_id = c.id
     join products p on p.id = pc.product_id where c.slug in (?) and p.is_active = 1 and ${PRICE} > 0 group by c.slug`,
    [GROUPS.map((g) => g[0])],
  )) as [{ slug: string; lo: number }[], unknown];
  return new Map(rows.map((r) => [r.slug, Number(r.lo)]));
}

function html(table: string) {
  const hub = cityHubs[SLUG];
  const tel = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;
  const stores = hub.stores
    .map((s) => {
      const st = storeAreas[s];
      const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${st.street}, ${st.city}`)}`;
      return `<li><strong>${st.street}, Đà Nẵng</strong> — mở cửa ${SERVICE.openHours} hằng ngày · <a href="${maps}" rel="nofollow noopener" target="_blank">chỉ đường Google Maps</a> · <a href="/${s}/">hoa tươi khu vực này</a></li>`;
    })
    .join("\n");
  const outer = new Set(["shop-hoa-tuoi-huyen-hoa-vang"]);
  const areas = hub.areas
    .map(
      (a) =>
        `<tr><td><a href="/${a.slug}/">${a.name}</a></td><td>${outer.has(a.slug) ? SERVICE.deliveryProvince : SERVICE.deliveryCity}</td><td>${outer.has(a.slug) ? `${SERVICE.outerFee} tùy khoảng cách` : "Miễn phí"}</td></tr>`,
    )
    .join("\n");
  return `<p>Hoa Thanh Nhã có 2 cửa hàng hoa tươi tại Đà Nẵng, ở Thanh Khê và Cẩm Lệ. Bạn ghé chọn hoa trực tiếp, hoặc đặt online để shop cắm hoa và giao tận nơi khắp các quận: nội thành ${SERVICE.deliveryCity}, miễn phí giao, gửi ảnh hoa thật qua Zalo trước khi giao.</p>

<h2>Cửa hàng hoa tươi Hoa Thanh Nhã tại Đà Nẵng</h2>
<ul>
${stores}
</ul>
<p>Hotline và Zalo đặt hoa: ${tel}. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày.</p>

<h2>Giao hoa tận nơi theo quận</h2>
<table>
<thead><tr><th>Quận, huyện</th><th>Thời gian giao</th><th>Phí giao</th></tr></thead>
<tbody>
${areas}
</tbody>
</table>
<p>Thời gian tính từ lúc shop xác nhận đơn. Shop giao hoa từ ${SERVICE.deliveryHours} hằng ngày; cần giao đúng giờ cho sự kiện, khai trương, bạn ghi giờ cụ thể khi đặt.</p>

<h2>Bảng giá hoa tươi Đà Nẵng</h2>
<table>
<thead><tr><th>Loại hoa</th><th>Giá</th><th>Phù hợp</th></tr></thead>
<tbody>
${table}
</tbody>
</table>
<p>Giá trên website là giá bán thật, chưa gồm VAT. Thiệp ghi lời chúc và băng rôn khai trương, chia buồn miễn phí.</p>

<h2>Vì sao đặt hoa tại Hoa Thanh Nhã Đà Nẵng</h2>
<ul>
<li><strong>Cửa hàng ngay tại Đà Nẵng</strong>: hoa được cắm và giao từ cửa hàng gần người nhận, đến tay còn tươi.</li>
<li><strong>Gửi ảnh hoa thật trước khi giao</strong> qua Zalo; hoa giống mẫu khoảng 95%, hết loại hoa thì shop gọi báo trước khi thay.</li>
<li><strong>Đổi hoặc hoàn tiền</strong> nếu hoa héo, sai mẫu, sai lời chúc; báo shop trong 24 giờ (<a href="/chinh-sach-hoan-tien-va-tra-hang/">chính sách đổi trả</a>).</li>
<li><strong>Thanh toán</strong> chuyển khoản VietQR hoặc tiền mặt khi nhận hoa (COD); xuất hóa đơn VAT cho công ty khi báo lúc đặt.</li>
</ul>

<h2>Câu hỏi thường gặp</h2>
<h3>Shop hoa tươi Hoa Thanh Nhã ở Đà Nẵng nằm ở đâu?</h3>
<p>Hai cửa hàng: ${hub.stores.map((s) => storeAreas[s].street).join(" và ")}. Cả hai mở cửa ${SERVICE.openHours} hằng ngày.</p>
<h3>Đặt hoa giao trong ngày ở Đà Nẵng được không?</h3>
<p>Được. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày; nội thành ${SERVICE.deliveryCity}, Hòa Vang ${SERVICE.deliveryProvince}.</p>
<h3>Phí giao hoa ở Đà Nẵng bao nhiêu?</h3>
<p>Miễn phí ở các quận nội thành. Hòa Vang và khu vực xa phụ thu ${SERVICE.outerFee} tùy khoảng cách, shop báo trước khi giao.</p>
<h3>Có giao hoa đến bệnh viện, nhà tang lễ, khách sạn không?</h3>
<p>Có. Bạn ghi rõ tên nơi nhận, số phòng hoặc tên người nhận và số điện thoại; shop gọi người nhận trước khi tới.</p>

<p>Xem thêm: <a href="/dien-hoa-online/">điện hoa online toàn quốc</a> · <a href="/shop-hoa-tuoi-gan-day/">cửa hàng hoa gần bạn</a>.</p>`;
}

export async function syncDaNangPage(db: Connection): Promise<string[]> {
  const content = html(await priceRows(db));
  const [res] = (await db.query("update pages set title = ?, content = ? where slug = ? and (content <> ? or title <> ?)", [
    TITLE,
    content,
    SLUG,
    content,
    TITLE,
  ])) as [{ affectedRows: number }, unknown];
  return res.affectedRows ? ["✓ Trang Đà Nẵng (2.02): viết lại nội dung"] : [];
}
