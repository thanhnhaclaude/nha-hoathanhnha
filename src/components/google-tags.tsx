import { googleConfig } from "@/lib/google";
import { DeferredTagLoader } from "./deferred-tag-loader";

/**
 * Google Analytics 4 (đặt trong <body> của layout gốc). Website chỉ dùng GA4 + thẻ xác minh Search Console.
 *
 * Tốc độ: chỉ phần khởi tạo rất nhỏ chạy ngay (hàng đợi dataLayer/gtag, không sự kiện nào bị mất);
 * gtag.js được tải khi khách bắt đầu thao tác (DeferredTagLoader), riêng trang "đặt hàng thành công"
 * tải ngay để không mất sự kiện mua hàng.
 */
export function GoogleTags() {
  const { gaId, enabled } = googleConfig;
  if (!enabled || !gaId) return null;
  // Bảo mật: loại bỏ tham số ?t=<mã truy cập đơn hàng> trước khi gửi page_location về GA4
  const init = `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};gtag('js',new Date());(function(){var cfg={};try{var u=new URL(location.href);if(u.searchParams.has('t')){u.searchParams.delete('t');cfg.page_location=u.toString();}}catch(e){}gtag('config','${gaId}',cfg);})();`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: init }} />
      <DeferredTagLoader gaId={gaId} />
    </>
  );
}
