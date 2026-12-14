/**
 * Kế hoạch SEO 2.03 (tiếp sau TP.HCM, Hà Nội): các trang thành phố cầu cao (Đà Lạt, Nha Trang, Buôn Ma Thuột,
 * Vũng Tàu, Huế, Biên Hòa/Đồng Nai) liệt kê chi nhánh thật cùng tỉnh (SHOP_LIST, shop xác nhận 5/11/2026),
 * bảng giá thật từ DB, nơi giao đặc thù từng địa phương, FAQ theo bảng cam kết 1.17.
 * Ghi đè mô tả mẫu chung của syncCityPages nên phải chạy sau syncCityPages/syncAreaMeta. Chạy lặp lại an toàn.
 */
import type { Connection } from "mysql2/promise";
import { site } from "../site";
import { SHOP_LIST } from "./shop-addresses";
import { SERVICE } from "./service-facts";
import { priceRows } from "./da-nang-page";

type Hub = {
  slug: string;
  city: string;
  province: string;
  /** Trang chi nhánh cùng tỉnh, chi nhánh trong thành phố đứng đầu */
  pages: string[];
  intro: string;
  places: string[];
  outer: string;
  title: string;
  description: string;
};

const HUBS: Hub[] = [
  {
    slug: "shop-hoa-tuoi-da-lat",
    city: "Đà Lạt",
    province: "Lâm Đồng",
    pages: ["shop-hoa-tuoi-da-lat", "shop-hoa-tuoi-bao-loc", "shop-hoa-tuoi-lam-dong"],
    intro:
      "Đà Lạt là thủ phủ hoa của cả nước, nên khách đặt hoa ở đây thường kỹ về độ tươi và màu hoa. Chi nhánh 38 Lữ Gia (Phường 9) cắm hoa trong ngày từ hoa vườn Đà Lạt, giao tận nơi trong trung tâm và các phường lân cận.",
    places: [
      "<strong>Khách sạn, homestay, resort:</strong> giao tận lễ tân, ghi rõ tên khách và số phòng để nhân viên nhận hộ khi khách đi tham quan.",
      "<strong>Tiệc cưới, cầu hôn, kỷ niệm:</strong> hoa bó, hoa cầm tay và trang trí bàn tiệc theo giờ hẹn; nên đặt trước 1–2 ngày vào cuối tuần và mùa lễ.",
      "<strong>Bệnh viện, văn phòng, cửa hàng khai trương:</strong> giỏ hoa thăm bệnh, kệ hoa khai trương kèm băng rôn ghi miễn phí.",
      "<strong>Hoa chia buồn:</strong> giao gấp vòng hoa, kệ hoa viếng tới nhà tang lễ, tư gia đúng giờ viếng.",
    ],
    outer: "các huyện, xã xa trung tâm Đà Lạt và Bảo Lộc",
    title: "Shop Hoa Tươi Đà Lạt – Giao 60–90p Tận Nơi | Hoa Thanh Nhã",
    description: `Shop hoa tươi Đà Lạt tại 38 Lữ Gia, Phường 9: hoa sinh nhật, khai trương, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh thật qua Zalo trước giao. Gọi ${site.phoneDisplay}.`,
  },
  {
    slug: "shop-hoa-tuoi-nha-trang",
    city: "Nha Trang",
    province: "Khánh Hòa",
    pages: ["shop-hoa-tuoi-nha-trang", "shop-hoa-tuoi-cam-ranh", "shop-hoa-tuoi-khanh-hoa", "shop-hoa-tuoi-ninh-thuan"],
    intro:
      "Chi nhánh 76 Lê Hồng Phong (Phước Tân) nhận đơn và cắm hoa trong ngày cho khách ở Nha Trang, khách du lịch và người ở xa gửi hoa về cho gia đình. Đơn ở Cam Ranh, Ninh Hòa do chi nhánh cùng tỉnh giao để giữ hoa tươi và đúng giờ.",
    places: [
      "<strong>Khách sạn, resort ven biển:</strong> giao tận lễ tân theo tên khách và số phòng, hợp cho dịp sinh nhật, kỷ niệm, cầu hôn khi đi du lịch.",
      "<strong>Văn phòng, cửa hàng khai trương:</strong> kệ hoa, giỏ hoa khai trương kèm băng rôn miễn phí, giao và dựng trước giờ lễ.",
      "<strong>Bệnh viện:</strong> giỏ hoa thăm bệnh nhẹ mùi, gọn, dễ đặt cạnh giường bệnh.",
      "<strong>Hoa chia buồn:</strong> giao gấp vòng hoa, kệ hoa viếng tới nhà tang lễ, tư gia đúng giờ viếng.",
    ],
    outer: "Cam Ranh, Ninh Hòa, Diên Khánh, Cam Lâm và các xã xa trung tâm",
    title: "Shop Hoa Tươi Nha Trang – Giao Nhanh 60–90p | Hoa Thanh Nhã",
    description: `Shop hoa tươi Nha Trang tại 76 Lê Hồng Phong: hoa sinh nhật, khai trương, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh thật qua Zalo trước giao. Gọi ${site.phoneDisplay}.`,
  },
  {
    slug: "shop-hoa-tuoi-buon-ma-thuot",
    city: "Buôn Ma Thuột",
    province: "Đắk Lắk",
    pages: ["shop-hoa-tuoi-buon-ma-thuot", "shop-hoa-tuoi-dak-lak"],
    intro:
      "Hoa Thanh Nhã có 2 chi nhánh ngay tại Buôn Ma Thuột (136 QL14 Tân Thành và 561 Hà Huy Tập), thuận tiện cắm và giao hoa tươi trong ngày cho toàn bộ các phường trung tâm cũng như gửi hoa từ xa về cho gia đình, đối tác tại Đắk Lắk.",
    places: [
      "<strong>Cửa hàng, công ty, ngân hàng khai trương:</strong> khu vực đường Lê Duẩn, Nguyễn Tất Thành, Phan Chu Trinh, ngã 6 Buôn Ma Thuột — giao và dựng kệ hoa đúng giờ lễ, in băng rôn miễn phí.",
      "<strong>Bệnh viện &amp; trường đại học:</strong> Bệnh viện Đa khoa vùng Tây Nguyên, Bệnh viện Thiện Hạnh, Đại học Tây Nguyên — giỏ hoa thăm hỏi gọn nhẹ, hoa tốt nghiệp tươi mới.",
      "<strong>Nhà hàng, khách sạn, quán cà phê trung tâm:</strong> hoa bó sinh nhật, kỷ niệm, hoa bàn tiệc giao tận lễ tân theo giờ hẹn.",
      "<strong>Hoa chia buồn:</strong> giao gấp vòng hoa, kệ hoa viếng trang trọng tới tư gia và nhà tang lễ trên địa bàn.",
    ],
    outer: "các huyện Cư M'gar, Krông Pắc, Buôn Hồ, Ea Kar, Krông Ana và vùng lân cận",
    title: "Shop Hoa Tươi Buôn Ma Thuột – Giao 60–90p | Hoa Thanh Nhã",
    description: `Shop hoa tươi Buôn Ma Thuột (136 QL14 & 561 Hà Huy Tập): hoa sinh nhật, khai trương, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh Zalo trước giao. Gọi ${site.phoneDisplay}.`,
  },
  {
    slug: "shop-hoa-tuoi-vung-tau",
    city: "Vũng Tàu",
    province: "Bà Rịa – Vũng Tàu",
    pages: ["shop-hoa-tuoi-vung-tau", "shop-hoa-tuoi-ba-ria"],
    intro:
      "Chi nhánh 462 Bình Giã (Nguyễn An Ninh, Vũng Tàu) và chi nhánh 89 Hà Huy Giáp (TP. Bà Rịa) nhận cắm và giao hoa tươi trong ngày khắp khu Bãi Trước, Bãi Sau, trung tâm hành chính Bà Rịa và các khu công nghiệp dầu khí.",
    places: [
      "<strong>Khách sạn, resort ven biển Bãi Sau – Bãi Trước:</strong> giao tận sảnh lễ tân cho khách du lịch đặt hoa sinh nhật, cầu hôn, kỷ niệm ngày cưới.",
      "<strong>Văn phòng dầu khí, cảng biển &amp; khai trương cửa hàng:</strong> kệ hoa chúc mừng, chậu lan hồ điệp sang trọng, hỗ trợ xuất hóa đơn VAT 8–10% khi công ty báo lúc đặt.",
      "<strong>Bệnh viện &amp; khu dân cư:</strong> Bệnh viện Vũng Tàu, các khu đô thị Chí Linh, Trung tâm Đô thị mới — giao nội thành miễn phí.",
      "<strong>Hoa chia buồn:</strong> giao nhanh vòng hoa, kệ hoa tang lễ trang nghiêm tới tư gia, nhà tang lễ đúng giờ viếng.",
    ],
    outer: "TP. Bà Rịa, Phú Mỹ, Long Điền, Đất Đỏ, Châu Đức và Xuyên Mộc",
    title: "Shop Hoa Tươi Vũng Tàu – Giao Nhanh 60–90p | Hoa Thanh Nhã",
    description: `Shop hoa tươi Vũng Tàu tại 462 Bình Giã & chi nhánh Bà Rịa: hoa khai trương, sinh nhật, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh Zalo trước giao. Gọi ${site.phoneDisplay}.`,
  },
  {
    slug: "shop-hoa-tuoi-hue",
    city: "Huế",
    province: "Thành phố Huế",
    pages: ["shop-hoa-tuoi-hue", "shop-hoa-tuoi-thua-thien-hue"],
    intro:
      "Chi nhánh 74A Hai Bà Trưng (Vĩnh Ninh, ngay trung tâm TP. Huế) và điểm giao Phú Vang chuyên cắm hoa tươi mới mỗi ngày, phục vụ khách đặt hoa nội thành Huế hai bờ sông Hương và khách ở xa gửi tặng người thân.",
    places: [
      "<strong>Bệnh viện &amp; trường đại học:</strong> Bệnh viện Trung ương Huế, Bệnh viện Đại học Y Dược Huế, các trường thuộc Đại học Huế — giao nhanh giỏ hoa thăm hỏi, bó hoa tốt nghiệp.",
      "<strong>Khách sạn, nhà hàng dọc sông Hương &amp; đường Lê Lợi, Hùng Vương:</strong> hoa sinh nhật, hoa sự kiện, hoa chúc mừng giao tận nơi theo giờ hẹn.",
      "<strong>Cửa hàng, văn phòng khai trương:</strong> kệ hoa, lẵng hoa khai trương kèm băng rôn miễn phí, chụp ảnh thật gửi duyệt trước khi giao.",
      "<strong>Hoa chia buồn:</strong> vòng hoa, kệ hoa viếng trang nhã đúng lễ nghi địa phương, giao gấp tới tư gia và nhà tang lễ.",
    ],
    outer: "Hương Thủy, Hương Trà, Phú Vang, Phú Lộc, Quảng Điền và Phong Điền",
    title: "Shop Hoa Tươi Huế – Giao Nhanh 60–90p | Hoa Thanh Nhã",
    description: `Shop hoa tươi Huế tại 74A Hai Bà Trưng, Vĩnh Ninh: hoa sinh nhật, khai trương, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh Zalo trước khi giao. Gọi ${site.phoneDisplay}.`,
  },
  {
    slug: "shop-hoa-tuoi-bien-hoa",
    city: "Biên Hòa",
    province: "Đồng Nai",
    pages: [
      "shop-hoa-tuoi-bien-hoa",
      "shop-hoa-tuoi-long-khanh",
      "shop-hoa-tuoi-long-thanh",
      "shop-hoa-tuoi-trang-bom",
      "shop-hoa-tuoi-nhon-trach",
      "shop-hoa-tuoi-vinh-cuu",
      "shop-hoa-tuoi-xuan-loc",
      "shop-hoa-tuoi-thong-nhat",
      "shop-hoa-tuoi-dinh-quan",
      "shop-hoa-tuoi-cam-my",
    ],
    intro:
      "Với 10 chi nhánh phủ khắp Biên Hòa, Long Khánh, Long Thành, Trảng Bom, Nhơn Trạch và các huyện Đồng Nai, Hoa Thanh Nhã cắm hoa tại chi nhánh gần người nhận nhất để giữ hoa luôn tươi và giao đúng giờ cho cả khách lẻ lẫn doanh nghiệp khu công nghiệp.",
    places: [
      "<strong>Khu công nghiệp &amp; doanh nghiệp Đồng Nai:</strong> KCN Amata, Biên Hòa 2, Loteco, Long Thành, Nhơn Trạch, Giang Điền — chuyên kệ hoa khai trương, hoa sự kiện, hỗ trợ xuất hóa đơn đỏ VAT 8–10%.",
      "<strong>Trung tâm Biên Hòa &amp; khu dân cư:</strong> đường Phạm Văn Thuận, Đồng Khởi, Võ Thị Sáu, Nguyễn Ái Quốc, khu đô thị Aqua City — giao miễn phí nội thành.",
      "<strong>Bệnh viện lớn:</strong> Bệnh viện Đa khoa Đồng Nai, Bệnh viện Đa khoa Thống Nhất, Bệnh viện Quốc tế Hoàn Mỹ — giao giỏ hoa chúc mừng, thăm hỏi.",
      "<strong>Hoa chia buồn:</strong> giao nhanh vòng hoa, kệ hoa tang lễ từ chi nhánh gần nhất trong 10 điểm tại Đồng Nai.",
    ],
    outer: "các xã xa trung tâm Biên Hòa và khu vực huyện thuộc tỉnh Đồng Nai",
    title: "Shop Hoa Tươi Biên Hòa – Giao Nhanh 60–90p | Hoa Thanh Nhã",
    description: `Shop hoa tươi Biên Hòa (33 Điểu Xiển) & 10 chi nhánh khắp Đồng Nai: hoa khai trương, sinh nhật, chia buồn giao ${SERVICE.deliveryCity}, gửi ảnh Zalo trước giao. Gọi ${site.phoneDisplay}.`,
  },
];

const shopsOf = (h: Hub) => h.pages.map((p) => SHOP_LIST.find((s) => s.page === p)).filter((s) => s != null);
// Bỏ Plus Code (vd. "R495+5FG, " hoặc "6957+34Q ") và mã bưu chính ở địa chỉ hiển thị
const street = (addr: string) => addr.replace(/^[A-Z0-9]{4}\+[A-Z0-9]{2,3}[,\s]+/, "").replace(/\s+\d{6}$/, "");

function html(h: Hub, table: string) {
  const tel = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;
  const shops = shopsOf(h);
  const row = (s: (typeof shops)[number]) => {
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${s.addr}`)}`;
    return `<tr><td><a href="/${s.page}/">${s.area}</a></td><td>${street(s.addr)} · <a href="${maps}" rel="nofollow noopener" target="_blank">chỉ đường</a></td></tr>`;
  };
  return `<p>${h.intro} Mọi đơn đều được chụp ảnh hoa thật gửi qua Zalo trước khi giao.</p>

<h2>${shops.length} chi nhánh Hoa Thanh Nhã tại ${h.province}</h2>
<table>
<thead><tr><th>Chi nhánh</th><th>Địa chỉ</th></tr></thead>
<tbody>
${shops.map(row).join("\n")}
</tbody>
</table>
<p>Cửa hàng mở ${SERVICE.openHours} hằng ngày, giao hoa ${SERVICE.deliveryHours}. Nội thành ${h.city} giao ${SERVICE.deliveryCity}, miễn phí giao; ${h.outer} giao ${SERVICE.deliveryProvince}, phụ thu ${SERVICE.outerFee} tùy khoảng cách, shop báo rõ trước khi xác nhận đơn. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày.</p>

<h2>Bảng giá hoa tươi ${h.city}</h2>
<table>
<thead><tr><th>Loại hoa</th><th>Giá</th><th>Phù hợp</th></tr></thead>
<tbody>
${table}
</tbody>
</table>
<p>Giá trên website là giá bán thật, chưa gồm VAT 8–10% (xuất hóa đơn đỏ khi báo lúc đặt). Miễn phí thiệp ghi tay và băng rôn khai trương, chia buồn.</p>

<h2>Giao hoa ở ${h.city}: những nơi khách hay đặt</h2>
<ul>
${h.places.map((p) => `<li>${p}</li>`).join("\n")}
</ul>
<p>Khi giao tới khách sạn, chung cư hoặc tòa văn phòng, bạn ghi rõ tên nơi nhận, số phòng/tầng và số điện thoại người nhận để shipper gọi ngay khi tới.</p>

<h2>Câu hỏi thường gặp khi đặt hoa ở ${h.city}</h2>
<h3>Shop hoa tươi Hoa Thanh Nhã ở ${h.city} ở đâu?</h3>
<p>Chi nhánh ${h.city}: ${street(shops[0]?.addr ?? "")}. Cùng tỉnh ${h.province} còn ${shops.length - 1} chi nhánh tại ${shops.slice(1).map((s) => s.area).join(", ")}.</p>
<h3>Đặt hoa ${h.city} giao gấp trong ngày được không?</h3>
<p>Được. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày: nội thành ${h.city} ${SERVICE.deliveryCity}, xa trung tâm ${SERVICE.deliveryProvince}.</p>
<h3>Ở xa có đặt hoa gửi về ${h.city} được không?</h3>
<p>Được. Bạn đặt online hoặc nhắn Zalo, chuyển khoản VietQR; chi nhánh ${h.city} cắm hoa, gửi ảnh thật cho bạn duyệt rồi mới giao. Hoa héo hoặc sai mẫu được đổi hoặc hoàn tiền trong 24 giờ (<a href="/chinh-sach-hoan-tien-va-tra-hang/">chính sách đổi trả</a>).</p>

<p>Gọi hoặc nhắn Zalo ${tel} để được tư vấn mẫu hợp ngân sách. Xem thêm: <a href="/dien-hoa-online/">điện hoa online toàn quốc</a> · <a href="/shop-hoa-tuoi-gan-day/">tìm tiệm hoa gần đây</a>.</p>`;
}

export async function syncCityHubPages(db: Connection): Promise<string[]> {
  const table = await priceRows(db);
  const done: string[] = [];
  for (const h of HUBS) {
    const [res] = (await db.query("update categories set description = ? where slug = ?", [html(h, table), h.slug])) as [{ affectedRows: number }, unknown];
    if (!res.affectedRows) continue;
    await db.query(
      `insert into seo_meta (path, title, description) values (?, ?, ?)
       on duplicate key update title = values(title), description = values(description)`,
      [`/${h.slug}/`, h.title, h.description],
    );
    done.push(`${h.city} (${shopsOf(h).length} chi nhánh)`);
  }
  return [`✓ Trang thành phố (2.03): ${done.join(", ") || "không có"}`];
}
