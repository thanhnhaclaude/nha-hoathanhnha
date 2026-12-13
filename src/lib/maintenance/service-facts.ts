/**
 * Cam kết dịch vụ chốt 13/12/2026 (kế hoạch SEO mục 1.17, bảng 1.17-bang-su-that-dich-vu-2026-12-13.md):
 * viết lại trang /cau-hoi-thuong-gap/, /chinh-sach-hoan-tien-va-tra-hang/ và /huong-dan-thanh-toan/ cho đồng nhất với toàn site.
 * Bản cũ nhập từ WordPress ghi mâu thuẫn (giao 30–60 phút / 2 giờ, giờ 8h–20h, Visa/PayPal/MoMo, 150 quốc gia, địa chỉ shop cũ).
 * Sửa cam kết thì sửa SERVICE ở đây; chạy lặp lại an toàn (chỉ ghi khi nội dung khác).
 */
import type { Connection } from "mysql2/promise";

export const SERVICE = {
  deliveryCity: "60–90 phút",
  deliveryProvince: "2–4 giờ",
  openHours: "06:00–21:00",
  deliveryHours: "08:00–20:00",
  lastSameDayOrder: "19:00",
  outerFee: "50.000đ – 200.000đ",
} as const;

const PHONE = '<a href="tel:0396727374">0396.72.73.74</a>';

const FAQ = `<p><strong>1. Shop nhận những hình thức thanh toán nào?</strong></p>
<p>Trả lời: Chuyển khoản ngân hàng qua mã VietQR hiện ngay khi đặt hàng, hoặc trả tiền mặt khi nhận hoa (COD). Hướng dẫn chi tiết ở trang <a href="/huong-dan-thanh-toan/">hướng dẫn thanh toán</a>.</p>
<p><strong>2. Giao hoa mất bao lâu?</strong></p>
<p>Trả lời:</p>
<ul>
<li>Nội thành: ${SERVICE.deliveryCity} sau khi shop xác nhận đơn.</li>
<li>Huyện, xã và các tỉnh khác: ${SERVICE.deliveryProvince}, tùy khoảng cách.</li>
<li>Shop giao hoa từ ${SERVICE.deliveryHours} hằng ngày. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày; đơn sau ${SERVICE.lastSameDayOrder} giao sáng hôm sau, trừ khi shop xác nhận được.</li>
</ul>
<p><strong>3. Tôi có được xem ảnh hoa trước khi giao không?</strong></p>
<p>Trả lời: Có. Shop luôn chụp ảnh thật của bó hoa, giỏ hoa và gửi bạn qua Zalo trước khi giao.</p>
<p><strong>4. Shop giao hoa đến những nơi nào?</strong></p>
<p>Trả lời: Shop giao hoa tận nơi ở 34 tỉnh thành (63 tỉnh thành cũ), có cửa hàng tại TP. Hồ Chí Minh, Hà Nội, Đà Nẵng và nhiều tỉnh. Xem danh sách tại <a href="/dia-diem/">hệ thống cửa hàng</a>.</p>
<p><strong>5. Tôi có thể đặt hoa bằng những cách nào?</strong></p>
<ul>
<li>Đặt trên website <a href="/">hoathanhnha.com</a>.</li>
<li>Gọi hoặc nhắn Zalo ${PHONE}.</li>
<li>Nhắn Facebook Messenger: <a href="http://m.me/109384678381878" rel="nofollow noopener" target="_blank">m.me/109384678381878</a>.</li>
<li>Email: contact@hoathanhnha.com.</li>
<li>Đến trực tiếp các <a href="/dia-diem/">cửa hàng Hoa Thanh Nhã</a>.</li>
</ul>
<p><strong>6. Giá đã bao gồm phí giao và thuế chưa?</strong></p>
<p>Trả lời: Giao hoa nội thành miễn phí. Ngoại thành phụ thu ${SERVICE.outerFee} tùy khoảng cách, shop báo phí khi xác nhận đơn, trước khi giao. Giá chưa gồm thuế VAT; cần hóa đơn VAT, bạn báo khi đặt và gửi thông tin xuất hóa đơn.</p>
<p><strong>7. Hoa giao có giống mẫu trên web không?</strong></p>
<p>Trả lời: Hoa giống mẫu khoảng 95%. Nếu hết loại hoa hoặc phụ kiện trong mẫu, shop gọi báo bạn trước và thay bằng hoa có giá trị, ý nghĩa tương đương.</p>
<p><strong>8. Tôi có thể đổi thông tin hoặc mẫu hoa sau khi đặt không?</strong></p>
<p>Trả lời: Được. Bạn gọi hoặc nhắn Zalo ${PHONE} để đổi tên, địa chỉ người nhận hoặc mẫu hoa: đơn nội thành báo trước giờ giao ít nhất 2 tiếng, đơn đi tỉnh báo trước ít nhất 6 tiếng.</p>
<p><strong>9. Người nhận hoa có phải trả thêm phí nào không?</strong></p>
<p>Trả lời: Không. Người nhận không phải trả thêm khoản nào. Nếu chưa hài lòng với cách phục vụ, vui lòng gọi ${PHONE}.</p>
<p><strong>10. Người nhận không có mặt lúc giao thì sao?</strong></p>
<p>Trả lời: Shop liên hệ người đặt để chọn cách xử lý: giao cho người nhận hộ do bạn chỉ định, hoặc giao đến địa chỉ khác (có thể phụ thu theo khoảng cách). Shop giữ hoa tối đa 4 tiếng chờ liên lạc.</p>
<p><strong>11. Khách quen có được ưu đãi không?</strong></p>
<p>Trả lời: Có. Khách đặt lần sau được giảm giá, chi tiết shop báo khi bạn đặt hàng.</p>
<p><strong>12. Thông tin của tôi có được bảo mật không?</strong></p>
<p>Trả lời: Có. Thông tin người đặt và người nhận chỉ dùng để giao hoa, không chia sẻ cho bên khác.</p>
<p><strong>13. Tôi muốn hợp tác với shop?</strong></p>
<p>Trả lời: Shop luôn hoan nghênh hợp tác. Vui lòng liên hệ ${PHONE} hoặc contact@hoathanhnha.com.</p>`;

const POLICY = `<h2>1. Chính sách giao hàng</h2>
<ul>
<li>Shop giao hoa từ ${SERVICE.deliveryHours} hằng ngày (cửa hàng mở cửa ${SERVICE.openHours}).</li>
<li>Thời gian giao: nội thành ${SERVICE.deliveryCity} sau khi xác nhận đơn; huyện, xã và tỉnh khác ${SERVICE.deliveryProvince}. Đơn đặt trước ${SERVICE.lastSameDayOrder} được giao trong ngày.</li>
<li>Phí giao: nội thành miễn phí; ngoại thành ${SERVICE.outerFee} tùy khoảng cách, shop báo trước khi giao.</li>
<li>Shop chụp ảnh thật của hoa gửi bạn qua Zalo trước khi giao. Hoa giống mẫu khoảng 95%; nếu hết hoa hoặc phụ kiện, shop gọi báo và thay bằng loại có giá trị, ý nghĩa tương đương.</li>
<li>Nếu không liên lạc được người nhận, shop giữ hoa tối đa 4 tiếng và liên hệ người đặt để chọn cách xử lý. Quá 4 tiếng vẫn không liên lạc được, đơn được xem là đã giao.</li>
<li>Địa chỉ nhà, văn phòng, công ty: shop có thể nhờ người khác nhận hộ và ký xác nhận.</li>
<li>Sai địa chỉ hoặc người nhận đã chuyển đi: shop gọi lại người đặt để thống nhất cách xử lý.</li>
</ul>
<h2>2. Trường hợp được đổi hoặc hoàn tiền</h2>
<ul>
<li>Hoa giao không đúng mẫu đã đặt.</li>
<li>Giao trễ giờ đã hẹn mà không báo trước.</li>
<li>Sai lời chúc, sai tên công ty hoặc tên người nhận.</li>
<li>Hoa héo hoặc hư khi giao: hoàn lại 100% tiền hoa.</li>
</ul>
<h2>3. Thời hạn và cách đổi trả</h2>
<ul>
<li>Báo shop trong vòng 24 giờ kể từ lúc nhận hoa, kèm ảnh, qua Zalo hoặc điện thoại ${PHONE}.</li>
<li>Hai bên thống nhất hoàn tiền theo đúng số tiền trên đơn, hoặc giao lại mẫu hoa khác cùng giá trị.</li>
</ul>
<h2>4. Cam kết</h2>
<p>Mọi sản phẩm được thợ cắm hoa của shop kiểm tra trước khi giao. Mọi thắc mắc, vui lòng gọi ${PHONE} hoặc email contact@hoathanhnha.com.</p>`;

const PAYMENT = `<h2>1. Cách đặt hoa</h2>
<ul>
<li>Đặt trên website <a href="/">hoathanhnha.com</a>: chọn mẫu, điền thông tin người nhận và giờ giao, rồi xác nhận đơn.</li>
<li>Gọi hoặc nhắn Zalo ${PHONE}, nhân viên ghi đơn và xác nhận lại với bạn.</li>
<li>Gửi email contact@hoathanhnha.com hoặc nhắn Facebook Messenger.</li>
<li>Đặt trực tiếp tại các <a href="/dia-diem/">cửa hàng Hoa Thanh Nhã</a>.</li>
</ul>
<h2>2. Hình thức thanh toán</h2>
<ul>
<li><strong>Chuyển khoản ngân hàng (VietQR):</strong> sau khi đặt trên website, trang xác nhận hiện mã VietQR có sẵn số tiền và nội dung chuyển khoản. Bạn quét mã bằng ứng dụng ngân hàng là xong.</li>
<li><strong>Trả tiền mặt khi nhận hoa (COD):</strong> người nhận hoặc người đặt thanh toán cho nhân viên giao hàng.</li>
<li><strong>Tiền mặt tại cửa hàng:</strong> khi bạn đặt trực tiếp tại cửa hàng.</li>
</ul>
<h2>3. Xác nhận đơn</h2>
<p>Shop gọi hoặc nhắn Zalo xác nhận đơn, báo phí giao ngoại thành nếu có (${SERVICE.outerFee}; nội thành miễn phí) và gửi ảnh thật của hoa trước khi giao. Giá chưa gồm thuế VAT; cần hóa đơn VAT, bạn báo khi đặt.</p>`;

export async function syncServiceFacts(db: Connection): Promise<string[]> {
  const log: string[] = [];
  for (const [slug, html] of [
    ["cau-hoi-thuong-gap", FAQ],
    ["chinh-sach-hoan-tien-va-tra-hang", POLICY],
    ["huong-dan-thanh-toan", PAYMENT],
  ] as const) {
    const [res] = (await db.query("update pages set content = ? where slug = ? and content <> ?", [html, slug, html])) as [{ affectedRows: number }, unknown];
    if (res.affectedRows) log.push(`✓ /${slug}/: cập nhật cam kết dịch vụ 1.17`);
  }
  return log;
}
