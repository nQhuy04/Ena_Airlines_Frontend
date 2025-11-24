// src/components/common/chatbotData.js (ĐÃ FIX LỖI NHẬN DIỆN "TRẺ EM")

export const KNOWLEDGE_BASE = [
    // --- SĂN VÉ RẺ (Đã sửa từ khóa chi tiết hơn) ---
    {
        id: 'search_cheap',
        // Xóa từ 'rẻ', 're' đơn lẻ để tránh nhầm với 'trẻ em'
        keywords: ['vé rẻ', 've re', 'giá rẻ', 'gia re', 'khuyến mãi', 'khuyen mai', 'deal', 'tìm vé', 'tim ve', 'săn vé', 'san ve', 'giá tốt'],
        answer: '💸 Mách nhỏ bạn: Để săn vé rẻ nhất, hãy ra Trang chủ và kéo xuống phần "Vé máy bay giá tốt nhất". Hệ thống luôn cập nhật các deal hời trong 30 ngày tới đó!'
    },

    // --- 1. XÃ GIAO ---
    {
        id: 'greeting',
        keywords: ['chào', 'chao', 'hi', 'hello', 'he lo', 'alo', 'ê', 'ơi', 'ban oi'],
        answer: 'Xin chào! 👋 Ena AI luôn sẵn sàng. Bạn cần hỗ trợ tra cứu vé, thủ tục hay các vấn đề khác?'
    },
    {
        id: 'identity',
        keywords: ['tên gì', 'ten gi', 'la ai', 'là ai', 'bot', 'người hay máy'],
        answer: 'Tôi là Ena AI - Trợ lý ảo được thiết kế độc quyền để hỗ trợ khách hàng của ENA Airlines 24/7. 🤖'
    },
    {
        id: 'thanks',
        keywords: ['cảm ơn', 'cam on', 'thank', 'tks', 'ok', 'tốt', 'hay quá', 'gioi'],
        answer: 'Rất vui được hỗ trợ bạn! Chúc bạn có một chuyến bay tuyệt vời cùng ENA Airlines. ✈️'
    },
    
    // --- 2. HƯỚNG DẪN SỬ DỤNG ---
    {
        id: 'guide_login',
        keywords: ['đăng nhập', 'dang nhap', 'đăng ký', 'dang ky', 'tài khoản', 'tai khoan', 'password', 'mật khẩu'],
        answer: '🔐 Để đăng nhập hoặc đăng ký, bạn nhìn lên góc phải màn hình, bấm vào nút "Đăng nhập" hoặc "Đăng ký".\nNếu bạn quên mật khẩu, hãy liên hệ hotline để được cấp lại.'
    },
    {
        id: 'guide_booking',
        keywords: ['đặt vé', 'dat ve', 'mua vé', 'mua ve', 'như thế nào', 'làm sao', 'book', 'cách đặt'],
        answer: '🎫 Quy trình đặt vé rất đơn giản:\n1. Nhập điểm đi, điểm đến tại Trang chủ.\n2. Chọn chuyến bay ưng ý.\n3. Chọn ghế ngồi yêu thích trên sơ đồ.\n4. Điền thông tin & Thanh toán.\nVé sẽ được gửi về email của bạn ngay lập tức!'
    },

    // --- 3. HẠNG VÉ & DỊCH VỤ ---
    {
        id: 'class_diff',
        keywords: ['thương gia', 'thuong gia', 'phổ thông', 'pho thong', 'khác nhau', 'hạng', 'business', 'economy'],
        answer: '✨ Sự khác biệt:\n- Hạng Phổ Thông: Giá tiết kiệm, hành lý 23kg, nước uống miễn phí.\n- Hạng Thương Gia: Ghế rộng êm ái, lối đi riêng, phòng chờ VIP, hành lý 32kg và suất ăn cao cấp.'
    },
    {
        id: 'food',
        keywords: ['đồ ăn', 'do an', 'thức ăn', 'thuc an', 'suất ăn', 'suat an', 'nước', 'nuoc', 'ăn uống'],
        answer: '🍴 Dịch vụ ăn uống:\n- Các chuyến bay nội địa ngắn: Phục vụ nước uống và khăn lạnh miễn phí.\n- Chuyến bay dài hoặc Hạng Thương Gia: Có phục vụ suất ăn nóng theo thực đơn.'
    },

    // --- 4. HÀNH LÝ & THỦ TỤC ---
    {
        id: 'luggage',
        keywords: ['hành lý', 'hanh ly', 'ký gửi', 'ky gui', 'xách tay', 'xach tay', 'vali', 'kg', 'cân', 'mang theo'],
        answer: '🧳 Quy định hành lý:\n- Xách tay: 01 kiện tối đa 7kg.\n- Ký gửi: Phổ thông (23kg), Thương gia (32kg).\nQuá cước sẽ tính phí tại sân bay.'
    },
    {
        id: 'children',
        keywords: ['trẻ em', 'tre em', 'em bé', 'em be', 'baby', 'giấy tờ', 'giay to', 'khai sinh', 'cmnd', 'cccd', 'bầu', 'mang thai'],
        answer: '👶 Trẻ em bay:\n- Dưới 2 tuổi: Miễn phí hoặc phí nhỏ, ngồi lòng bố mẹ.\n- 2-12 tuổi: Vé trẻ em (75% giá).\n\n📄 Giấy tờ:\n- Dưới 14 tuổi: BẮT BUỘC có Giấy khai sinh (Bản gốc hoặc trích lục đỏ). Copy công chứng không được chấp nhận ở một số sân bay.'
    },
    {
        id: 'checkin',
        keywords: ['check in', 'checkin', 'check-in', 'thủ tục', 'thu tuc', 'giờ bay', 'gio bay', 'sân bay', 'san bay'],
        answer: '⏰ Thời gian làm thủ tục:\n- Check-in online: Mở trước 24h bay.\n- Quầy sân bay: Mở trước 3 tiếng, đóng trước 40 phút giờ cất cánh.\n\nKhuyên bạn nên có mặt tại sân bay trước ít nhất 90 phút.'
    },

    // --- 5. HOÀN HỦY & THANH TOÁN ---
    {
        id: 'cancel',
        keywords: ['hủy', 'huy', 'hoàn tiền', 'hoan tien', 'trả vé', 'không đi', 'doi ve'],
        answer: 'Bạn có thể tự hủy vé chưa bay tại mục "Chuyến bay của tôi".\n⚠️ Lưu ý: Phí hủy vé là 15%. Số tiền còn lại (85%) sẽ được hệ thống hoàn tự động trong 24h.'
    },
    {
        id: 'payment',
        keywords: ['thanh toán', 'thanh toan', 'trả tiền', 'tra tien', 'bank', 'chuyển khoản', 'visa', 'thẻ'],
        answer: '💳 Chúng tôi hỗ trợ 2 phương thức:\n1. Thẻ Visa/Mastercard/ATM (Nhận vé ngay).\n2. Chuyển khoản ngân hàng (Giữ chỗ 12h).'
    },

    // --- 6. ĐỊA ĐIỂM ---
    {
        id: 'location_general',
        keywords: ['đà lạt', 'da lat', 'đà nẵng', 'da nang', 'hà nội', 'ha noi', 'sài gòn', 'hcm', 'phú quốc', 'phu quoc', 'nha trang', 'đi đâu', 'du lịch'],
        answer: '🌍 ENA Airlines phủ sóng hầu hết các điểm đến hot: Đà Nẵng, Phú Quốc, Nha Trang, Đà Lạt... Bạn hãy ra Trang chủ xem mục "Điểm đến yêu thích" hoặc "Vé máy bay giá tốt nhất" nhé!'
    },
    
     {
        id: 'feeling',
        keywords: ['ngu', 'dở', 'tệ', 'chán', 'kém', 'sai'],
        answer: 'Xin lỗi nếu tôi làm bạn thất vọng 😔. Vì là AI nên tôi vẫn đang học hỏi mỗi ngày. Bạn có thể gọi 1900 1234 để gặp nhân viên hỗ trợ tốt hơn ạ.'
    }
];