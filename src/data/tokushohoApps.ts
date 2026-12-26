// 特定商取引法に基づく表記のうち「アプリの有料機能（アプリ内課金）」の部分。2026-12-26 制定。
// 日本語が正本。他の言語は参考訳。原稿と調べた内容: kurareceipt の 発売準備/05_公開ページ/特商法_アプリの課金_原稿.md
// 価格を変えたら必ずここも直す: KuraPhoto 2027-01-01（1,800円 → 3,000円）、KuraReceipt の買い切り 2027-04-01（9,800円 → 12,800円）。
import type { Block } from './aboutCopy';

type L = 'ja' | 'zh' | 'zh-TW' | 'en' | 'vi' | 'ko';
const MAIL = '<a href="mailto:info@kurawise.com">info@kurawise.com</a>';
const REPORT = '<a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>';

// KuraReceipt の配信が始まったら true にする（表記に KuraReceipt の分が出て、サポートページにリンクが付く）
export const KURARECEIPT_LIVE = false;
const R = <T,>(...items: T[]): T[] => (KURARECEIPT_LIVE ? items : []);

export const TOKU_INTRO: Record<L, string> = {
  ja: 'Kurawise の「医療コーディネートサービス」と「アプリの有料機能（アプリ内課金）」についての表記です。',
  zh: '本页是 Kurawise 的“医疗协调服务”和“App 付费功能（App 内购买）”的相关标示。以日文版为正本，本页为参考译文。',
  'zh-TW': '本頁是 Kurawise 的「醫療協調服務」和「App 付費功能（App 內購買）」的相關標示。以日文版為正本，本頁為參考譯文。',
  en: 'This page covers two Kurawise services: the medical coordination service and the paid features of our apps (in-app purchases). The Japanese version is authoritative; this is a reference translation.',
  vi: 'Trang này nói về hai dịch vụ của Kurawise: dịch vụ điều phối y tế và tính năng trả phí của ứng dụng (mua trong ứng dụng). Bản tiếng Nhật là bản chính; đây là bản dịch tham khảo.',
  ko: 'Kurawise의 ‘의료 코디네이트 서비스’와 ‘앱 유료 기능(앱 내 구입)’에 관한 표기입니다. 일본어판이 정본이며, 이 페이지는 참고 번역입니다.'
};
export const TOKU_MEDICAL_HEADING: Record<L, string> = {
  ja: '医療コーディネートサービス', zh: '医疗协调服务', 'zh-TW': '醫療協調服務', en: 'Medical coordination service', vi: 'Dịch vụ điều phối y tế', ko: '의료 코디네이트 서비스'
};
export const TOKU_APPS_HEADING: Record<L, string> = {
  ja: 'アプリの有料機能（アプリ内課金）', zh: 'App 付费功能（App 内购买）', 'zh-TW': 'App 付費功能（App 內購買）', en: 'Paid features of our apps (in-app purchases)', vi: 'Tính năng trả phí của ứng dụng (mua trong ứng dụng)', ko: '앱 유료 기능(앱 내 구입)'
};

const h = (text: string): Block => ({ t: 'h3', text });
const p = (text: string): Block => ({ t: 'p', text });
const ul = (...items: string[]): Block => ({ t: 'ul', items });

export const TOKU_APPS: Record<L, Block[]> = {
  ja: [
    p(`App Store で配信しているアプリ（KuraPhoto・KuraCollage${KURARECEIPT_LIVE ? '・KuraReceipt' : ''}）の、有料機能（Pro）についての表記です。`),
    h('販売業者'),
    p('Kurawise 運営者 智行（個人）。氏名・住所・電話番号は、下のメールにご請求があれば、遅滞なく電子メールで開示します。'),
    h('連絡先'),
    p(`メール：${MAIL}`),
    h('販売価格（税込）'),
    ul(
      'KuraPhoto Pro（買い切り）：1,800円（2026年12月31日まで）、3,000円（2027年1月1日から）',
      'KuraCollage Pro（買い切り）：1,200円',
      ...R('KuraReceipt Pro 年額プラン：1年ごとに 5,800円（初めての方は最初の7日間無料）',
        'KuraReceipt Pro 月額プラン：1か月ごとに 780円',
        'KuraReceipt Pro 買い切り：9,800円（発売記念価格、2027年3月31日まで）、12,800円（2027年4月1日から）')
    ),
    p('日本の App Store での価格です。購入の前に、アプリの購入画面と App Store の確認画面に表示される価格をご確認ください。'),
    h('価格以外にお客様が負担するもの'),
    p('アプリのダウンロードや購入に必要なインターネットの通信料'),
    h('支払方法'),
    p('Apple アカウントに登録されているお支払い方法（App Store での決済）'),
    h('支払時期'),
    ul('買い切り：購入の手続きをしたとき',
      ...R('年額・月額プラン：購入の手続きをしたとき。その後は、更新のたびに請求されます', '無料期間がある場合：無料期間が終わったとき')),
    p('請求の時期は、Apple の手続きによって前後することがあります。'),
    h('提供時期'),
    p('購入の手続きが終わると、すぐに使えます。'),
    ...R(h('自動更新と解約（KuraReceipt Pro の年額・月額プラン）'),
      ul('契約の期間は1年または1か月です。解約するまで、同じ期間・料金で自動的に更新されます',
        '支払総額の目安：年額プランは1年で 5,800円、月額プランは1年続けた場合 9,360円（目安です。1年の契約ではありません）',
        '解約するには、期間または無料期間が終わる24時間前までに、iPhone・iPad の「設定」の自分の名前 →「サブスクリプション」で手続きをしてください',
        '解約しても、期間が終わるまで使えます。無料期間中に解約した場合は、すぐに使えなくなることがあります',
        'アプリを削除しただけでは解約になりません。買い切りを購入しても、年額・月額プランは自動では止まりません')),
    h('返品・返金'),
    p(`デジタルの商品のため、購入後のお客様の都合による返品・キャンセルはお受けしていません。返金は Apple が受け付けて判断します。Apple の「問題を報告する」（${REPORT}）からご請求ください。アプリが正しく動かないときは、上のメールにご連絡ください。`),
    h('動作環境'),
    ul('KuraPhoto：iOS 17.0 以降の iPhone、iPadOS 17.0 以降の iPad、macOS 14.0 以降の Mac',
      'KuraCollage：iOS 17.0 以降の iPhone、iPadOS 17.0 以降の iPad、macOS 14.0 以降の Mac（Apple M1 以降）',
      ...R('KuraReceipt：iOS 17.0 以降の iPhone、iPadOS 17.0 以降の iPad'))
  ],
  zh: [
    p(`这是在 App Store 上架的 App（KuraPhoto、KuraCollage${KURARECEIPT_LIVE ? '、KuraReceipt' : ''}）付费功能（Pro）的相关标示。`),
    h('销售者'),
    p('Kurawise 运营者 智行（个人）。如通过下面的邮箱提出要求，会及时以电子邮件告知姓名、地址、电话。'),
    h('联系方式'),
    p(`邮箱：${MAIL}`),
    h('销售价格（含税）'),
    ul(
      'KuraPhoto Pro（买断）：1,800日元（至2026年12月31日），3,000日元（2027年1月1日起）',
      'KuraCollage Pro（买断）：1,200日元',
      ...R('KuraReceipt Pro 年度方案：每年 5,800日元（首次使用者前7天免费）',
        'KuraReceipt Pro 月度方案：每月 780日元',
        'KuraReceipt Pro 买断：9,800日元（首发优惠价，至2027年3月31日），12,800日元（2027年4月1日起）')
    ),
    p('以上为日本 App Store 的价格。购买前，请确认 App 购买页面和 App Store 确认页面上显示的价格。'),
    h('价格以外需要客人承担的费用'),
    p('下载 App 和购买时所需的网络通信费'),
    h('付款方式'),
    p('Apple 账户中登记的付款方式（通过 App Store 结算）'),
    h('付款时间'),
    ul('买断：办理购买手续时', ...R('年度、月度方案：办理购买手续时；之后每次续订时扣款', '有免费试用期时：免费试用期结束时')),
    p('扣款时间可能因 Apple 的处理而有所前后。'),
    h('提供时间'),
    p('购买手续完成后即可使用。'),
    ...R(h('自动续订和取消（KuraReceipt Pro 年度、月度方案）'),
      ul('合同期限为1年或1个月。取消之前，会以相同的期限和价格自动续订',
        '付款总额参考：年度方案1年 5,800日元；月度方案持续1年为 9,360日元（仅供参考，并非1年期合同）',
        '如需取消，请在当前期限或免费试用期结束前至少24小时，在 iPhone、iPad 的“设置”→ 您的姓名 →“订阅”中办理',
        '取消后，在当前期限结束前仍可使用。在免费试用期内取消时，可能会立即无法使用',
        '仅删除 App 不会取消订阅。即使购买了买断，年度、月度方案也不会自动停止')),
    h('退货・退款'),
    p(`由于是数字商品，购买后不接受因客人自身原因的退货或取消。退款由 Apple 受理并判断，请通过 Apple 的“报告问题”（${REPORT}）申请。App 无法正常运行时，请发送邮件至上述邮箱。`),
    h('运行环境'),
    ul('KuraPhoto：iOS 17.0 或更高版本的 iPhone、iPadOS 17.0 或更高版本的 iPad、macOS 14.0 或更高版本的 Mac',
      'KuraCollage：iOS 17.0 或更高版本的 iPhone、iPadOS 17.0 或更高版本的 iPad、macOS 14.0 或更高版本的 Mac（Apple M1 或更新芯片）',
      ...R('KuraReceipt：iOS 17.0 或更高版本的 iPhone、iPadOS 17.0 或更高版本的 iPad'))
  ],
  'zh-TW': [
    p(`這是在 App Store 上架的 App（KuraPhoto、KuraCollage${KURARECEIPT_LIVE ? '、KuraReceipt' : ''}）付費功能（Pro）的相關標示。`),
    h('銷售者'),
    p('Kurawise 營運者 智行（個人）。如透過下面的電子郵件提出要求，會及時以電子郵件告知姓名、地址、電話。'),
    h('聯絡方式'),
    p(`電子郵件：${MAIL}`),
    h('銷售價格（含稅）'),
    ul(
      'KuraPhoto Pro（買斷）：1,800日圓（至2026年12月31日），3,000日圓（2027年1月1日起）',
      'KuraCollage Pro（買斷）：1,200日圓',
      ...R('KuraReceipt Pro 年度方案：每年 5,800日圓（首次使用者前7天免費）',
        'KuraReceipt Pro 月度方案：每月 780日圓',
        'KuraReceipt Pro 買斷：9,800日圓（上市優惠價，至2027年3月31日），12,800日圓（2027年4月1日起）')
    ),
    p('以上為日本 App Store 的價格。購買前，請確認 App 購買畫面和 App Store 確認畫面上顯示的價格。'),
    h('價格以外需要客人負擔的費用'),
    p('下載 App 和購買時所需的網路通訊費'),
    h('付款方式'),
    p('Apple 帳號中登記的付款方式（透過 App Store 結帳）'),
    h('付款時間'),
    ul('買斷：辦理購買手續時', ...R('年度、月度方案：辦理購買手續時；之後每次續訂時扣款', '有免費試用期時：免費試用期結束時')),
    p('扣款時間可能因 Apple 的處理而有所前後。'),
    h('提供時間'),
    p('購買手續完成後即可使用。'),
    ...R(h('自動續訂和取消（KuraReceipt Pro 年度、月度方案）'),
      ul('合約期限為1年或1個月。取消之前，會以相同的期限和價格自動續訂',
        '付款總額參考：年度方案1年 5,800日圓；月度方案持續1年為 9,360日圓（僅供參考，並非1年期合約）',
        '如需取消，請在目前期限或免費試用期結束前至少24小時，在 iPhone、iPad 的「設定」→ 您的姓名 →「訂閱項目」中辦理',
        '取消後，在目前期限結束前仍可使用。在免費試用期內取消時，可能會立即無法使用',
        '僅刪除 App 不會取消訂閱。即使購買了買斷，年度、月度方案也不會自動停止')),
    h('退貨・退款'),
    p(`由於是數位商品，購買後不接受因客人自身原因的退貨或取消。退款由 Apple 受理並判斷，請透過 Apple 的「回報問題」（${REPORT}）申請。App 無法正常運作時，請寄信至上述電子郵件。`),
    h('執行環境'),
    ul('KuraPhoto：iOS 17.0 或以上版本的 iPhone、iPadOS 17.0 或以上版本的 iPad、macOS 14.0 或以上版本的 Mac',
      'KuraCollage：iOS 17.0 或以上版本的 iPhone、iPadOS 17.0 或以上版本的 iPad、macOS 14.0 或以上版本的 Mac（Apple M1 或以上晶片）',
      ...R('KuraReceipt：iOS 17.0 或以上版本的 iPhone、iPadOS 17.0 或以上版本的 iPad'))
  ],
  en: [
    p(`This section covers the paid features (Pro) of our apps on the App Store (KuraPhoto, KuraCollage${KURARECEIPT_LIVE ? ', KuraReceipt' : ''}).`),
    h('Seller'),
    p('Zhixing, operator of Kurawise (individual). Full name, address and phone number will be disclosed by email without delay upon request to the address below.'),
    h('Contact'),
    p(`Email: ${MAIL}`),
    h('Prices (tax included)'),
    ul(
      'KuraPhoto Pro (one-time purchase): ¥1,800 until December 31, 2026; ¥3,000 from January 1, 2027',
      'KuraCollage Pro (one-time purchase): ¥1,200',
      ...R('KuraReceipt Pro yearly plan: ¥5,800 per year (first 7 days free for new subscribers)',
        'KuraReceipt Pro monthly plan: ¥780 per month',
        'KuraReceipt Pro lifetime: ¥9,800 (launch price, until March 31, 2027); ¥12,800 from April 1, 2027')
    ),
    p('These are the prices on the App Store in Japan. Before you buy, please check the price shown on the purchase screen in the app and on the App Store confirmation screen.'),
    h('Other costs paid by the customer'),
    p('Internet connection charges for downloading and purchasing'),
    h('Payment method'),
    p('The payment method registered to your Apple Account (processed by the App Store)'),
    h('Payment timing'),
    ul('One-time purchase: when you complete the purchase',
      ...R('Yearly and monthly plans: when you complete the purchase, then at each renewal', 'With a free trial: when the free trial ends')),
    p('The exact time of the charge may vary depending on Apple’s processing.'),
    h('When the features become available'),
    p('Immediately after the purchase is completed.'),
    ...R(h('Automatic renewal and cancellation (KuraReceipt Pro yearly and monthly plans)'),
      ul('The contract period is one year or one month. It renews automatically for the same period and price until you cancel',
        'Estimated total: ¥5,800 for one year on the yearly plan; ¥9,360 if you keep the monthly plan for one year (an estimate only, not a one-year contract)',
        'To cancel, go to Settings → your name → Subscriptions on your iPhone or iPad at least 24 hours before the period or free trial ends',
        'After canceling, you can use Pro until the period ends. If you cancel during the free trial, access may end immediately',
        'Deleting the app does not cancel the plan. Buying the lifetime version does not stop a yearly or monthly plan automatically')),
    h('Returns and refunds'),
    p(`Because these are digital products, we do not accept returns or cancellations for the customer’s convenience after purchase. Refund requests are received and decided by Apple. Please use Apple’s “Report a Problem” page (${REPORT}). If an app does not work properly, please contact us at the email address above.`),
    h('System requirements'),
    ul('KuraPhoto: iPhone with iOS 17.0 or later, iPad with iPadOS 17.0 or later, Mac with macOS 14.0 or later',
      'KuraCollage: iPhone with iOS 17.0 or later, iPad with iPadOS 17.0 or later, Mac with macOS 14.0 or later (Apple M1 or later)',
      ...R('KuraReceipt: iPhone with iOS 17.0 or later, iPad with iPadOS 17.0 or later'))
  ],
  vi: [
    p(`Phần này nói về tính năng trả phí (Pro) của các ứng dụng trên App Store (KuraPhoto, KuraCollage${KURARECEIPT_LIVE ? ', KuraReceipt' : ''}).`),
    h('Người bán'),
    p('Zhixing, người vận hành Kurawise (cá nhân). Họ tên, địa chỉ và số điện thoại sẽ được cung cấp ngay qua email khi có yêu cầu gửi đến địa chỉ bên dưới.'),
    h('Liên hệ'),
    p(`Email: ${MAIL}`),
    h('Giá bán (đã gồm thuế)'),
    ul(
      'KuraPhoto Pro (mua một lần): 1.800 yên (đến ngày 31/12/2026), 3.000 yên (từ ngày 1/1/2027)',
      'KuraCollage Pro (mua một lần): 1.200 yên',
      ...R('KuraReceipt Pro gói năm: 5.800 yên mỗi năm (miễn phí 7 ngày đầu cho người đăng ký lần đầu)',
        'KuraReceipt Pro gói tháng: 780 yên mỗi tháng',
        'KuraReceipt Pro mua một lần: 9.800 yên (giá ra mắt, đến ngày 31/3/2027), 12.800 yên (từ ngày 1/4/2027)')
    ),
    p('Đây là giá trên App Store Nhật Bản. Trước khi mua, vui lòng kiểm tra giá hiển thị trên màn hình mua của ứng dụng và màn hình xác nhận của App Store.'),
    h('Chi phí khác khách hàng tự chi trả'),
    p('Cước phí internet khi tải ứng dụng và mua hàng'),
    h('Phương thức thanh toán'),
    p('Phương thức thanh toán đã đăng ký trong Tài khoản Apple (thanh toán qua App Store)'),
    h('Thời điểm thanh toán'),
    ul('Mua một lần: khi hoàn tất thủ tục mua',
      ...R('Gói năm, gói tháng: khi hoàn tất thủ tục mua, sau đó vào mỗi lần gia hạn', 'Nếu có thời gian dùng thử miễn phí: khi thời gian dùng thử kết thúc')),
    p('Thời điểm tính phí có thể sớm hoặc muộn hơn tùy theo xử lý của Apple.'),
    h('Thời gian cung cấp'),
    p('Có thể sử dụng ngay sau khi hoàn tất thủ tục mua.'),
    ...R(h('Tự động gia hạn và hủy (gói năm, gói tháng của KuraReceipt Pro)'),
      ul('Thời hạn hợp đồng là 1 năm hoặc 1 tháng. Gói tự động gia hạn với cùng thời hạn và mức giá cho đến khi bạn hủy',
        'Tổng số tiền ước tính: gói năm 5.800 yên cho 1 năm; gói tháng 9.360 yên nếu dùng liên tục 1 năm (chỉ là ước tính, không phải hợp đồng 1 năm)',
        'Để hủy, hãy vào Cài đặt → tên của bạn → Đăng ký trên iPhone hoặc iPad, ít nhất 24 giờ trước khi kết thúc thời hạn hoặc thời gian dùng thử',
        'Sau khi hủy, bạn vẫn dùng được đến hết thời hạn. Nếu hủy trong thời gian dùng thử, quyền sử dụng có thể kết thúc ngay',
        'Chỉ xóa ứng dụng thì gói không bị hủy. Mua bản một lần cũng không tự động dừng gói năm hoặc gói tháng')),
    h('Trả hàng・hoàn tiền'),
    p(`Vì là sản phẩm kỹ thuật số, chúng tôi không nhận trả hàng hoặc hủy vì lý do cá nhân của khách hàng sau khi mua. Yêu cầu hoàn tiền do Apple tiếp nhận và quyết định. Vui lòng gửi yêu cầu qua trang “Báo cáo sự cố” của Apple (${REPORT}). Nếu ứng dụng không hoạt động đúng, vui lòng liên hệ qua email ở trên.`),
    h('Yêu cầu hệ thống'),
    ul('KuraPhoto: iPhone chạy iOS 17.0 trở lên, iPad chạy iPadOS 17.0 trở lên, máy Mac chạy macOS 14.0 trở lên',
      'KuraCollage: iPhone chạy iOS 17.0 trở lên, iPad chạy iPadOS 17.0 trở lên, máy Mac chạy macOS 14.0 trở lên (chip Apple M1 trở lên)',
      ...R('KuraReceipt: iPhone chạy iOS 17.0 trở lên, iPad chạy iPadOS 17.0 trở lên'))
  ],
  ko: [
    p(`App Store에서 제공하는 앱(KuraPhoto・KuraCollage${KURARECEIPT_LIVE ? '・KuraReceipt' : ''})의 유료 기능(Pro)에 관한 표기입니다.`),
    h('판매자'),
    p('Kurawise 운영자 즈싱(개인). 성명・주소・전화번호는 아래 이메일로 요청하시면 지체 없이 이메일로 공개합니다.'),
    h('연락처'),
    p(`이메일: ${MAIL}`),
    h('판매 가격(세금 포함)'),
    ul(
      'KuraPhoto Pro(1회 구입): 1,800엔(2026년 12월 31일까지), 3,000엔(2027년 1월 1일부터)',
      'KuraCollage Pro(1회 구입): 1,200엔',
      ...R('KuraReceipt Pro 연간 요금제: 1년마다 5,800엔(처음 이용하시는 분은 첫 7일 무료)',
        'KuraReceipt Pro 월간 요금제: 1개월마다 780엔',
        'KuraReceipt Pro 평생 이용권: 9,800엔(출시 기념 가격, 2027년 3월 31일까지), 12,800엔(2027년 4월 1일부터)')
    ),
    p('일본 App Store의 가격입니다. 구입하기 전에 앱의 구입 화면과 App Store 확인 화면에 표시되는 가격을 확인해 주세요.'),
    h('가격 외에 고객이 부담하는 것'),
    p('앱 다운로드와 구입에 필요한 인터넷 통신 요금'),
    h('결제 방법'),
    p('Apple 계정에 등록된 결제 방법(App Store 결제)'),
    h('결제 시기'),
    ul('1회 구입: 구입 절차를 완료했을 때',
      ...R('연간・월간 요금제: 구입 절차를 완료했을 때, 이후 갱신할 때마다 청구', '무료 체험이 있는 경우: 무료 체험이 끝났을 때')),
    p('청구 시기는 Apple의 처리에 따라 다소 달라질 수 있습니다.'),
    h('제공 시기'),
    p('구입 절차가 끝나면 바로 사용할 수 있습니다.'),
    ...R(h('자동 갱신과 해지(KuraReceipt Pro 연간・월간 요금제)'),
      ul('계약 기간은 1년 또는 1개월입니다. 해지할 때까지 같은 기간과 요금으로 자동 갱신됩니다',
        '총 결제 금액 기준: 연간 요금제는 1년에 5,800엔, 월간 요금제는 1년간 계속할 경우 9,360엔(참고 금액이며 1년 계약이 아닙니다)',
        '해지하려면 기간 또는 무료 체험이 끝나기 24시간 전까지 iPhone・iPad의 ‘설정’ → 사용자 이름 → ‘구독’에서 절차를 진행해 주세요',
        '해지해도 기간이 끝날 때까지 사용할 수 있습니다. 무료 체험 중에 해지하면 바로 사용할 수 없게 될 수 있습니다',
        '앱을 삭제하는 것만으로는 해지되지 않습니다. 평생 이용권을 구입해도 연간・월간 요금제는 자동으로 중단되지 않습니다')),
    h('반품・환불'),
    p(`디지털 상품이므로 구입 후 고객 사정에 의한 반품・취소는 받지 않습니다. 환불은 Apple이 접수하고 판단합니다. Apple의 ‘문제 신고’(${REPORT})에서 요청해 주세요. 앱이 제대로 작동하지 않을 때는 위 이메일로 연락해 주세요.`),
    h('사용 환경'),
    ul('KuraPhoto: iOS 17.0 이상의 iPhone, iPadOS 17.0 이상의 iPad, macOS 14.0 이상의 Mac',
      'KuraCollage: iOS 17.0 이상의 iPhone, iPadOS 17.0 이상의 iPad, macOS 14.0 이상의 Mac(Apple M1 이상)',
      ...R('KuraReceipt: iOS 17.0 이상의 iPhone, iPadOS 17.0 이상의 iPad'))
  ]
};
