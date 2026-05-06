// Product data
const products = [
    {
        id: 2,
        name: 'MacBook Air M2',
        price: 35000000,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
    },
    {
        id: 4,
        name: 'Áo Thun Nam',
        price: 250000,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop'
    },
    {
        id: 5,
        name: 'Dell XPS 13',
        price: 32000000,
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'
    },
    {
        id: 8,
        name: 'Nike Air Max',
        price: 2800000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop'
    },
    {
        id: 9,
        name: 'Sony WH-1000XM5',
        price: 12000000,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
    },
    {
        id: 10,
        name: 'Apple Watch Series 9',
        price: 15000000,
        image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&h=300&fit=crop'
    },
    {
        id: 12,
        name: 'Balo Laptop',
        price: 600000,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop'
    },
    {
        id: 13,
        name: 'Google Pixel 8 Pro',
        price: 24000000,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop'
    },
    {
        id: 16,
        name: 'Lenovo ThinkPad X1',
        price: 30000000,
        image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&h=300&fit=crop'
    },
    {
        id: 18,
        name: 'HP Pavilion 14',
        price: 13000000,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop'
    },
    {
        id: 20,
        name: 'Quần Short Nam',
        price: 180000,
        image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop'
    },
    {
        id: 25,
        name: 'Giày Thể Thao Nữ',
        price: 1800000,
        image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=300&fit=crop'
    },
    {
        id: 26,
        name: 'Túi Xách Nữ',
        price: 850000,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop'
    },
    {
        id: 27,
        name: 'Đồng Hồ Thông Minh',
        price: 8000000,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'
    },
    {
        id: 29,
        name: 'Pin Dự Phòng 20000mAh',
        price: 450000,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop'
    },
    {
        id: 30,
        name: 'Cáp Sạc Nhanh USB-C',
        price: 150000,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop'
    }
];

let cart = [];
let filteredProducts = products;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(filteredProducts);
    setupEventListeners();
    updateCheckoutSummary();
});

function renderProducts(list = products) {
    const grid = document.getElementById('productsGrid');

    if (list.length === 0) {
        grid.innerHTML = '<div class="no-results">Không tìm thấy sản phẩm phù hợp.</div>';
        return;
    }

    grid.innerHTML = list.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}đ</div>
                <button class="add-to-cart" onclick="addToCart(${product.id}, this)">
                    Thêm vào giỏ
                </button>
            </div>
        </div>
    `).join('');
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function addToCart(productId, button) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    animateAddToCart(button);
    updateCartUI();
}

function animateAddToCart(button) {
    if (button) {
        button.classList.add('adding');
        setTimeout(() => button.classList.remove('adding'), 350);
    }

    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.classList.add('added');
        setTimeout(() => cartIcon.classList.remove('added'), 450);
    }
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    document.querySelector('.cart-count').textContent = count || '';
    updateCheckoutSummary();
}

function setupEventListeners() {
    // Cart modal
    document.getElementById('cartIcon').addEventListener('click', openCart);
    document.querySelector('.close').addEventListener('click', closeCart);
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('cartModal');
        if (e.target === modal) closeCart();
    });

    // Chatbot
    document.getElementById('chatToggle').addEventListener('click', toggleChat);
    document.getElementById('closeChat').addEventListener('click', closeChat);
    document.getElementById('sendMessage').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });
    document.getElementById('orderForm').addEventListener('submit', handleOrderSubmit);
    document.getElementById('checkoutButton').addEventListener('click', goToCheckout);
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('searchButton').addEventListener('click', filterProducts);
}

function filterProducts(event) {
    if (event) event.preventDefault();

    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!query) {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query)
        );
    }

    renderProducts(filteredProducts);
}

function goToCheckout() {
    closeCart();
    document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    document.querySelector('.cart-count').textContent = count || '';
    const checkoutButton = document.getElementById('checkoutButton');
    if (checkoutButton) {
        checkoutButton.disabled = count === 0;
    }
    updateCheckoutSummary();
}

function handleOrderSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert('Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi đặt hàng.');
        return;
    }

    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (!name || !email || !phone || !address || !paymentMethod) {
        alert('Vui lòng điền đầy đủ thông tin và chọn phương thức thanh toán.');
        return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Cảm ơn ${name}! Đơn hàng của bạn đã được tiếp nhận. Tổng thanh toán: ${formatPrice(totalPrice)}đ`);

    document.getElementById('orderForm').reset();
    cart = [];
    updateCartUI();
    renderCartItems();
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const summary = document.getElementById('checkoutSummary');
    if (!summary) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) {
        summary.innerHTML = '<p>Giỏ hàng của bạn đang trống. Hãy thêm sản phẩm để đặt hàng.</p>';
    } else {
        summary.innerHTML = `
            <p><strong>Số sản phẩm:</strong> ${totalItems}</p>
            <p><strong>Tổng thanh toán:</strong> ${formatPrice(totalPrice)}đ</p>
        `;
    }
}


function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    renderCartItems();
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('cartTotalItems').textContent = totalItems;
    document.getElementById('cartTotalPrice').textContent = `${formatPrice(totalPrice)}đ`;
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Giỏ hàng trống</p>';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">
            <div>
                <strong>${item.name}</strong><br>
                ${item.quantity}x ${formatPrice(item.price)}đ
            </div>
            <div>${formatPrice(item.price * item.quantity)}đ</div>
        </div>
    `).join('');
}

// Chatbot functions
function toggleChat() {
    const window = document.getElementById('chatWindow');
    window.classList.toggle('active');
}

function closeChat() {
    document.getElementById('chatWindow').classList.remove('active');
}

const SHOP_INFO = {
    name: 'Shop Văn Manh',
    address: 'Số 123 Đường ABC, Phường 1, Quận 1, TP. Hồ Chí Minh',
    hours: '08:00–21:00 (T2–CN)',
    email: 'support@webbanhang.vn',
    hotline: '09049562910904956291'
};

const SHIPPING = {
    freeShipThreshold: 500000,
    regionRules: {
        bac: { fee: 25000, eta: '1–2 ngày' },
        trung: { fee: 30000, eta: '2–3 ngày' },
        nam: { fee: 25000, eta: '1–2 ngày' },
        xa: { fee: 40000, eta: '3–5 ngày' }
    },
    provinceToRegion: {
        'ha noi': 'bac',
        'ha giang': 'bac',
        'cao bang': 'bac',
        'bac kan': 'bac',
        'tuyen quang': 'bac',
        'lao cai': 'bac',
        'dien bien': 'bac',
        'lai chau': 'bac',
        'son la': 'bac',
        'yen bai': 'bac',
        'thai nguyen': 'bac',
        'lang son': 'bac',
        'quang ninh': 'bac',
        'bac giang': 'bac',
        'phu tho': 'bac',
        'vinh phuc': 'bac',
        'bac ninh': 'bac',
        'hai duong': 'bac',
        'hai phong': 'bac',
        'hung yen': 'bac',
        'thai binh': 'bac',
        'ha nam': 'bac',
        'nam dinh': 'bac',
        'ninh binh': 'bac',

        'thanh hoa': 'trung',
        'nghe an': 'trung',
        'ha tinh': 'trung',
        'quang binh': 'trung',
        'quang tri': 'trung',
        'thua thien hue': 'trung',
        'da nang': 'trung',
        'quang nam': 'trung',
        'quang ngai': 'trung',
        'binh dinh': 'trung',
        'phu yen': 'trung',
        'khanh hoa': 'trung',
        'ninh thuan': 'trung',
        'binh thuan': 'trung',
        'kon tum': 'trung',
        'gia lai': 'trung',
        'dak lak': 'trung',
        'dak nong': 'trung',
        'lam dong': 'trung',

        'ho chi minh': 'nam',
        'tp ho chi minh': 'nam',
        'can tho': 'nam',
        'ba ria vung tau': 'nam',
        'dong nai': 'nam',
        'binh duong': 'nam',
        'binh phuoc': 'nam',
        'tay ninh': 'nam',
        'long an': 'nam',
        'tien giang': 'nam',
        'ben tre': 'nam',
        'tra vinh': 'nam',
        'vinh long': 'nam',
        'dong thap': 'nam',
        'an giang': 'nam',
        'kien giang': 'nam',
        'hau giang': 'nam',
        'soc trang': 'nam',
        'bac lieu': 'nam',
        'ca mau': 'nam'
    },
    aliases: {
        'tphcm': 'ho chi minh',
        'tp hcm': 'ho chi minh',
        'hcm': 'ho chi minh',
        'sai gon': 'ho chi minh',
        'sg': 'ho chi minh',
        'hn': 'ha noi',
        'hanoi': 'ha noi',
        'danang': 'da nang',
        'dn': 'da nang',
        'brvt': 'ba ria vung tau'
    }
};

const POLICIES = {
    returns: {
        days: 30,
        conditions: [
            'Sản phẩm còn nguyên tem/nhãn, không bẩn/hỏng do người dùng',
            'Có hoá đơn/biên nhận hoặc thông tin đặt hàng',
            'Phụ kiện đi kèm (nếu có) còn đầy đủ'
        ],
        exclusions: [
            'Sản phẩm hư hỏng do va đập, vào nước, tự ý sửa chữa',
            'Hàng khuyến mãi thanh lý (nếu có ghi rõ không đổi trả)'
        ],
        process: [
            'Liên hệ shop, cung cấp mã đơn + lý do đổi trả',
            'Shop xác nhận, hướng dẫn gửi hàng về',
            'Nhận hàng kiểm tra và xử lý đổi/hoàn theo quy định'
        ]
    },
    warranty: {
        electronicsMonths: 12,
        accessoriesMonths: 6,
        covered: [
            'Lỗi kỹ thuật từ nhà sản xuất',
            'Không can thiệp phần cứng, không rơi vỡ/va đập mạnh'
        ],
        notCovered: [
            'Rơi vỡ, vào nước, cháy nổ do sử dụng sai',
            'Mất phụ kiện, trầy xước ngoại quan'
        ]
    }
};

function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function normalizeText(text) {
    return (text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const productIndex = products.map(p => ({
    ...p,
    normName: normalizeText(p.name)
}));

function cartStats() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { totalItems, totalPrice };
}

function findProductInMessage(normMessage) {
    if (!normMessage) return null;

    let best = null;
    for (const p of productIndex) {
        if (normMessage.includes(p.normName)) return p;

        const tokens = p.normName.split(' ').filter(t => t.length >= 3);
        const hits = tokens.filter(t => normMessage.includes(t)).length;
        if (hits >= 2 && (!best || hits > best.hits)) best = { ...p, hits };
    }
    return best ? best : null;
}

function detectProvince(normMessage) {
    if (!normMessage) return null;

    for (const [alias, canonical] of Object.entries(SHIPPING.aliases)) {
        if (normMessage.includes(alias)) return canonical;
    }

    const provinces = Object.keys(SHIPPING.provinceToRegion).sort((a, b) => b.length - a.length);
    for (const prov of provinces) {
        if (normMessage.includes(prov)) return prov;
    }
    return null;
}

function formatMoney(amount) {
    return `${formatPrice(amount)}đ`;
}

function returnsPolicyText() {
    const p = POLICIES.returns;
    const cond = p.conditions.join('; ');
    const excl = p.exclusions.join('; ');
    return `Đổi trả trong ${p.days} ngày. Điều kiện: ${cond}. Không áp dụng: ${excl}.`;
}

function warrantyPolicyText() {
    const w = POLICIES.warranty;
    const covered = w.covered.join('; ');
    const notCovered = w.notCovered.join('; ');
    return `Bảo hành: điện tử ${w.electronicsMonths} tháng, phụ kiện ${w.accessoriesMonths} tháng. Áp dụng: ${covered}. Không áp dụng: ${notCovered}.`;
}

function shippingQuoteText(normMessage, stats) {
    const province = detectProvince(normMessage);
    if (!province) {
        return `Phí ship tuỳ tỉnh/thành. Bạn cho mình khu vực giao hàng (vd: Hà Nội, TP.HCM, Đà Nẵng) để mình báo phí ship cụ thể.`;
    }

    const region = SHIPPING.provinceToRegion[province] || 'xa';
    const rule = SHIPPING.regionRules[region] || SHIPPING.regionRules.xa;
    const isFree = stats.totalPrice >= SHIPPING.freeShipThreshold && stats.totalItems > 0;
    const feeText = isFree ? '0đ (miễn phí)' : formatMoney(rule.fee);
    const place = province === 'tp ho chi minh' ? 'TP. Hồ Chí Minh' : province.replace(/\b\w/g, c => c.toUpperCase());

    if (stats.totalItems > 0) {
        return `Khu vực: ${place}. Phí ship: ${feeText}. Thời gian giao dự kiến: ${rule.eta}. Miễn phí ship cho đơn từ ${formatMoney(SHIPPING.freeShipThreshold)}.`;
    }
    return `Khu vực: ${place}. Phí ship: ${formatMoney(rule.fee)}. Thời gian giao dự kiến: ${rule.eta}. Miễn phí ship cho đơn từ ${formatMoney(SHIPPING.freeShipThreshold)}.`;
}

function getBotReply(rawMessage) {
    const message = rawMessage.trim();
    const norm = normalizeText(message);
    const product = findProductInMessage(norm);
    const stats = cartStats();

    const containsAny = (needles) => needles.some(k => norm.includes(k));

    if (!norm) {
        return 'Bạn hãy nhập câu hỏi nhé.';
    }

    if (containsAny(['help', 'tro giup', 'huong dan', 'ban co the', 'goi y', 'menu'])) {
        return `Bạn có thể hỏi: giá theo tên sản phẩm, phí ship theo tỉnh/thành, thời gian giao hàng, đổi trả, bảo hành, thanh toán, liên hệ, địa chỉ, giờ làm, thông tin giỏ hàng. Ví dụ: "giá Sony WH-1000XM5", "phí ship Hà Nội", "đổi trả thế nào".`;
    }

    if (containsAny(['xin chao', 'hello', 'hi', 'chao', 'good morning', 'good afternoon', 'good evening'])) {
        return pick([
            'Xin chào! Mình có thể hỗ trợ bạn tìm sản phẩm, xem giá hoặc hướng dẫn đặt hàng.',
            'Chào bạn! Bạn muốn mua sản phẩm nào hôm nay?',
            'Xin chào! Bạn cần mình tư vấn điện thoại, laptop hay phụ kiện?'
        ]);
    }

    if (containsAny(['cam on', 'thank', 'thanks', 'ok', 'oke', 'tuyet', 'hay', 'dep'])) {
        return pick([
            'Cảm ơn bạn! Nếu cần mình hỗ trợ thêm về sản phẩm/đặt hàng cứ nhắn nhé.',
            'Rất vui được hỗ trợ bạn. Bạn muốn xem sản phẩm nào?',
            'Dạ được ạ. Bạn cần hỏi thêm về giá, ship hay thanh toán không?'
        ]);
    }

    if (containsAny(['lien he', 'hotline', 'email', 'so dien thoai', 'phone'])) {
        return `Liên hệ: Email ${SHOP_INFO.email} | Hotline ${SHOP_INFO.hotline}.`;
    }

    if (containsAny(['gio mo cua', 'mo cua', 'dong cua', 'lam viec luc', 'thoi gian'])) {
        return `Giờ làm việc hỗ trợ: ${SHOP_INFO.hours}. Đặt hàng online 24/7 trên website.`;
    }

    if (containsAny(['dia chi', 'o dau', 'cua hang o dau', 'chi nhanh'])) {
        return `Địa chỉ: ${Hoàng_mai.hourshours}. Giờ hỗ trợ: ${SHOP_INFO.hours}.`;
    }

    if (containsAny(['phi ship', 'ship bao nhieu', 'cuoc', 'van chuyen', 'giao hang'])) {
        return shippingQuoteText(norm, stats);
    }

    if (containsAny(['thanh toan', 'payment', 'pay', 'tra the', 'chuyen khoan', 'tien mat', 'cod'])) {
        return 'Shop hỗ trợ: tiền mặt khi nhận hàng (COD), thẻ, và chuyển khoản. Bạn có thể chọn trong phần "Phương thức thanh toán" khi đặt hàng.';
    }

    if (containsAny(['doi tra', 'tra hang', 'hoan tien', 'return', 'refund'])) {
        return returnsPolicyText();
    }

    if (containsAny(['bao hanh', 'warranty', 'hong', 'loi', 'sua'])) {
        return warrantyPolicyText();
    }

    if (containsAny(['khuyen mai', 'giam gia', 'sale', 'discount', 'ma giam'])) {
        return 'Shop thường có ưu đãi theo thời điểm. Bạn đang quan tâm sản phẩm nào để mình gợi ý deal phù hợp?';
    }

    if (containsAny(['tim', 'search', 'tim kiem', 'loc'])) {
        return 'Bạn có thể gõ từ khoá vào ô "Tìm sản phẩm..." rồi bấm nút tìm. Bạn muốn tìm theo tên hay theo loại (điện thoại/laptop/phụ kiện)?';
    }

    if (containsAny(['gio hang', 'cart', 'bao nhieu sp', 'bao nhieu san pham', 'tong tien', 'tong', 'tien'])) {
        if (stats.totalItems === 0) return 'Giỏ hàng đang trống. Bạn hãy bấm "Thêm vào giỏ" ở sản phẩm bạn thích nhé.';
        return `Giỏ hàng hiện có ${stats.totalItems} sản phẩm. Tổng tạm tính: ${formatPrice(stats.totalPrice)}đ. Bạn muốn đặt hàng luôn không?`;
    }

    if (containsAny(['dat hang', 'mua', 'order', 'checkout', 'thanh toan ngay'])) {
        if (stats.totalItems === 0) {
            return 'Bạn hãy thêm sản phẩm vào giỏ trước. Sau đó bấm icon giỏ hàng 🛒 và chọn "Đặt Hàng".';
        }
        return 'Bạn bấm icon giỏ hàng 🛒 → "Đặt Hàng", sau đó điền thông tin và chọn phương thức thanh toán ở phần "Thông Tin Đặt Hàng".';
    }

    if (product) {
        if (containsAny(['gia', 'bao nhieu', 'price', 'cost'])) {
            return `${product.name} hiện có giá ${formatPrice(product.price)}đ. Bạn muốn mình hướng dẫn thêm vào giỏ không?`;
        }
        return `Bạn đang quan tâm "${product.name}". Giá: ${formatPrice(product.price)}đ. Bạn có thể bấm "Thêm vào giỏ" ở sản phẩm để đặt hàng.`;
    }

    if (containsAny(['iphone', 'samsung', 'dien thoai', 'phone', 'smartphone'])) {
        return 'Bạn muốn điện thoại tầm giá bao nhiêu và ưu tiên: chụp ảnh, pin hay hiệu năng?';
    }

    if (containsAny(['laptop', 'macbook', 'dell', 'may tinh'])) {
        return 'Bạn cần laptop để học tập, văn phòng hay đồ hoạ/chơi game? Bạn cho mình tầm giá để mình gợi ý.';
    }

    if (containsAny(['tai nghe', 'headphone', 'watch', 'phu kien', 'airpods'])) {
        return 'Bạn muốn phụ kiện cho iPhone hay Android? (tai nghe, đồng hồ, sạc, pin dự phòng...)';
    }

    return 'Mình chưa hiểu rõ. Bạn có thể hỏi về: giá sản phẩm, ship, thanh toán, đổi trả, bảo hành, hoặc hỏi theo tên sản phẩm (vd: "giá Sony WH-1000XM5").';
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const rawMessage = input.value.trim();
    
    if (!rawMessage) return;
    
    addMessage(rawMessage, 'user');
    input.value = '';
    
    setTimeout(() => {
        const response = getBotReply(rawMessage);
        addMessage(response, 'bot');
    }, 500);
}

function addMessage(text, sender) {
    const messages = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}
