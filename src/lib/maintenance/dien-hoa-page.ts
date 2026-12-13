/**
 * Kế hoạch SEO 2.01: trang trụ cột /dien-hoa-online/ cho cụm "điện hoa online", "đặt hoa tươi online",
 * "gửi hoa tận nơi", "dịch vụ điện hoa uy tín". Mọi cam kết lấy từ SERVICE (bảng sự thật 1.17), không tự hứa thêm.
 * Tạo danh mục nếu chưa có; mô tả + tiêu đề tìm kiếm ghi lại mỗi lần khởi động; mẫu chỉ gán khi danh mục trống.
 */
import type { Connection } from "mysql2/promise";
import { site } from "../site";
import { pick } from "./category-fill";
import { SERVICE } from "./service-facts";

const SLUG = "dien-hoa-online";
const tel = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;
const storeCount = site.stores.reduce((n, g) => n + g.addresses.length, 0);

const html = () => `<h2>Điện hoa online là gì?</h2>
<p>Điện hoa online là cách gửi hoa tươi cho người thân ở xa mà không cần đến tận nơi: bạn chọn mẫu trên website, để lại thông tin người nhận, Hoa Thanh Nhã cắm hoa tại cửa hàng gần người nhận nhất và giao tận tay. Shop có ${storeCount} cửa hàng ở TP. Hồ Chí Minh, Hà Nội, Đà Nẵng và nhiều tỉnh, nhận giao hoa tại 34 tỉnh thành (63 tỉnh thành cũ).</p>

<h2>Đặt hoa online trong 4 bước</h2>
<ol>
<li><strong>Chọn mẫu hoa</strong> theo dịp: <a href="/hoa-sinh-nhat/">hoa sinh nhật</a>, <a href="/hoa-khai-truong/">hoa khai trương</a>, <a href="/hoa-chia-buon/">hoa chia buồn</a>, <a href="/hoa-tinh-yeu/">hoa tình yêu</a>, <a href="/hoa-chuc-mung/">hoa chúc mừng</a> hoặc <a href="/lan-ho-diep/">lan hồ điệp</a>.</li>
<li><strong>Điền thông tin người nhận</strong>: tên, số điện thoại, địa chỉ, giờ muốn giao và lời chúc ghi thiệp (thiệp miễn phí).</li>
<li><strong>Thanh toán</strong>: chuyển khoản bằng mã VietQR hiện ngay sau khi đặt, hoặc trả tiền mặt khi nhận hoa (COD).</li>
<li><strong>Nhận ảnh hoa thật qua Zalo</strong> trước khi giao, rồi shop giao tận tay người nhận.</li>
</ol>

<h2>Thời gian và phí giao hoa</h2>
<table>
<thead><tr><th>Khu vực</th><th>Thời gian giao</th><th>Phí giao</th></tr></thead>
<tbody>
<tr><td>Nội thành</td><td>${SERVICE.deliveryCity} sau khi xác nhận đơn</td><td>Miễn phí</td></tr>
<tr><td>Ngoại thành, huyện, xã</td><td>${SERVICE.deliveryProvince}</td><td>${SERVICE.outerFee} tùy khoảng cách, báo trước khi giao</td></tr>
<tr><td>Tỉnh thành khác</td><td>${SERVICE.deliveryProvince}</td><td>Shop báo khi xác nhận đơn</td></tr>
</tbody>
</table>
<p>Shop giao hoa từ ${SERVICE.deliveryHours} hằng ngày; cửa hàng mở cửa ${SERVICE.openHours}. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày, đơn sau ${SERVICE.lastSameDayOrder} giao sáng hôm sau.</p>

<h2>Cam kết khi đặt điện hoa tại Hoa Thanh Nhã</h2>
<ul>
<li><strong>Gửi ảnh hoa thật trước khi giao</strong> qua Zalo, bạn xem đúng bó hoa người nhận sẽ cầm.</li>
<li><strong>Hoa giống mẫu khoảng 95%</strong>; nếu hết loại hoa trong mẫu, shop gọi báo và thay bằng hoa cùng giá trị, ý nghĩa.</li>
<li><strong>Đổi hoặc hoàn tiền</strong> nếu hoa héo, sai mẫu, sai lời chúc hay giao trễ không báo trước; báo shop trong 24 giờ (xem <a href="/chinh-sach-hoan-tien-va-tra-hang/">chính sách đổi trả</a>).</li>
<li><strong>Miễn phí thiệp và băng rôn</strong> cho hoa khai trương, hoa chúc mừng, hoa chia buồn.</li>
<li><strong>Xuất hóa đơn VAT</strong> cho công ty khi bạn báo lúc đặt (giá chưa gồm VAT).</li>
</ul>

<h2>Gửi hoa tận nơi theo khu vực</h2>
<p>Đặt hoa cho người nhận ở <a href="/shop-hoa-tuoi-thanh-pho-ho-chi-minh/">TP. Hồ Chí Minh</a>, <a href="/shop-hoa-tuoi-ha-noi/">Hà Nội</a>, <a href="/shop-hoa-tuoi-da-nang/">Đà Nẵng</a> hoặc xem <a href="/dia-diem/">toàn bộ khu vực giao hoa</a>. Muốn ghé chọn hoa trực tiếp, xem <a href="/shop-hoa-tuoi-gan-day/">cửa hàng hoa gần bạn</a>.</p>

<h2>Chọn hoa theo ngân sách</h2>
<ul>
<li><a href="/hoa-bo/">Bó hoa tươi</a>: quà sinh nhật, tình yêu, tốt nghiệp.</li>
<li><a href="/gio-hoa-khai-truong-300k/">Giỏ hoa khai trương dưới 1 triệu</a> và <a href="/lang-hoa-khai-truong-500k/">lẵng hoa khai trương</a> cho đối tác, cửa hàng mới.</li>
<li><a href="/hoa-gio/">Giỏ hoa</a> và <a href="/lan-ho-diep/">chậu lan hồ điệp</a> cho sếp, người lớn tuổi.</li>
</ul>

<h2>Câu hỏi thường gặp</h2>
<h3>Đặt điện hoa online có giao trong ngày không?</h3>
<p>Có. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày: nội thành ${SERVICE.deliveryCity}, ngoại thành và tỉnh khác ${SERVICE.deliveryProvince}.</p>
<h3>Làm sao biết hoa giao đúng mẫu?</h3>
<p>Shop luôn chụp ảnh thật của hoa gửi bạn qua Zalo trước khi giao. Nếu hoa sai mẫu hoặc héo, shop đổi hoa hoặc hoàn tiền.</p>
<h3>Phí gửi hoa tận nơi là bao nhiêu?</h3>
<p>Nội thành miễn phí. Ngoại thành ${SERVICE.outerFee} tùy khoảng cách, shop báo phí trước khi giao.</p>
<h3>Thanh toán điện hoa thế nào?</h3>
<p>Chuyển khoản qua mã VietQR hoặc trả tiền mặt khi nhận hoa (COD). Xem <a href="/huong-dan-thanh-toan/">hướng dẫn thanh toán</a>.</p>
<h3>Người nhận không có nhà thì sao?</h3>
<p>Shop gọi người đặt để chọn cách xử lý: gửi người nhận hộ hoặc giao địa chỉ khác. Shop giữ hoa tối đa 4 tiếng chờ liên lạc.</p>

<p>Cần tư vấn mẫu theo ngân sách, gọi hoặc nhắn Zalo ${tel}.</p>`;

export async function syncDienHoaPage(db: Connection): Promise<string[]> {
  await db.query(
    `insert into categories (name, slug, parent_id, description, sort_order) values (?, ?, null, ?, 90)
     on duplicate key update description = values(description)`,
    ["Điện Hoa Online", SLUG, html()],
  );
  const [[cat]] = (await db.query(
    "select id, (select count(*) from product_categories pc where pc.category_id = categories.id) n from categories where slug = ?",
    [SLUG],
  )) as [{ id: number; n: number }[], unknown];
  let note = "";
  if (Number(cat.n) === 0) {
    const ids = await pick(db, { slug: SLUG, from: ["hoa-bo", "hoa-gio", "hoa-sinh-nhat", "hoa-khai-truong"], limit: 24 });
    if (ids.length) await db.query("insert ignore into product_categories (product_id, category_id) values ?", [ids.map((id) => [id, cat.id])]);
    note = `, gán ${ids.length} mẫu`;
  }
  await db.query(
    `insert into seo_meta (path, title, description) values (?, ?, ?) on duplicate key update title = values(title), description = values(description)`,
    [
      `/${SLUG}/`,
      "Điện Hoa Online Toàn Quốc – Đặt Hoa Tươi, Gửi Hoa Tận Nơi | Hoa Thanh Nhã",
      `Điện hoa online: đặt hoa tươi, gửi hoa tận nơi ${SERVICE.deliveryCity} nội thành, giao trong ngày, gửi ảnh hoa thật trước khi giao. ${storeCount} cửa hàng. Gọi ${site.phoneDisplay}.`,
    ],
  );
  return [`✓ Trang điện hoa online (2.01)${note}`];
}
