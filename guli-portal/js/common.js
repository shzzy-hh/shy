const App = {
  isLogin: false,
  user: null,
  cartCount: 0,
  cartItems: [],

  init() {
    this.checkLogin();
    this.renderTopbar();
    this.renderCartBadge();
  },

  checkLogin() {
    const token = localStorage.getItem('token');
    if (token) {
      this.isLogin = true;
      this.user = JSON.parse(localStorage.getItem('user') || '{}');
    }
  },

  login(username, password) {
    localStorage.setItem('token', 'mock-token-' + Date.now());
    localStorage.setItem('user', JSON.stringify({ id: 1, username, nickname: username, avatar: '', phone: '138****8888', email: 'u***@example.com', level: '黄金会员', points: 1280, balance: 5200.50 }));
    this.isLogin = true;
    this.user = JSON.parse(localStorage.getItem('user'));
    this.renderTopbar();
    return true;
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLogin = false;
    this.user = null;
    this.renderTopbar();
    this.showToast('已退出登录');
  },

  renderTopbar() {
    const el = document.getElementById('topbar-right');
    if (!el) return;
    if (this.isLogin && this.user) {
      el.innerHTML = `<span class="welcome">欢迎您，${this.user.nickname}</span><a href="profile.html">个人中心</a><a href="order.html">我的订单</a><a href="javascript:void(0)" onclick="App.logout()">退出登录</a>`;
    } else {
      el.innerHTML = `<a href="login.html">你好，请登录</a><a href="login.html?tab=register">免费注册</a>`;
    }
  },

  renderCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.textContent = this.cartCount > 0 ? this.cartCount : '';
      badge.style.display = this.cartCount > 0 ? 'block' : 'none';
    }
  },

  addToCart(skuId, name, spec, price, img) {
    if (!this.isLogin) { this.showToast('请先登录'); setTimeout(() => window.location = 'login.html', 1000); return false; }
    let item = this.cartItems.find(i => i.skuId === skuId);
    if (item) {
      item.count += 1;
    } else {
      this.cartItems.push({ skuId, name, spec, price, img, count: 1, checked: true });
    }
    this.cartCount = this.cartItems.reduce((s, i) => s + i.count, 0);
    this.renderCartBadge();
    this.saveCart();
    this.showToast('已加入购物车');
    return true;
  },

  saveCart() {
    localStorage.setItem('cart_items', JSON.stringify(this.cartItems));
  },

  loadCart() {
    try { this.cartItems = JSON.parse(localStorage.getItem('cart_items') || '[]'); } catch(e) { this.cartItems = []; }
    this.cartCount = this.cartItems.reduce((s, i) => s + i.count, 0);
    this.renderCartBadge();
    return this.cartItems;
  },

  showToast(msg, duration) {
    duration = duration || 1800;
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = 'toast show';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.className = 'toast'; }, duration);
  },

  showModal(html) {
    let overlay = document.getElementById('modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'modal-overlay';
      overlay.className = 'modal-overlay';
      overlay.addEventListener('click', function(e) { if (e.target === this) this.className = 'modal-overlay'; });
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = html;
    overlay.className = 'modal-overlay show';
  },

  closeModal() {
    const el = document.getElementById('modal-overlay');
    if (el) el.className = 'modal-overlay';
  },

  confirm(msg, cb) {
    this.showModal(`<div class="modal-box"><h3>提示</h3><p style="margin:16px 0;font-size:14px;">${msg}</p><div class="btn-group"><button class="btn btn-sm btn-secondary" onclick="App.closeModal()">取消</button><button class="btn btn-sm btn-primary" id="confirm-btn">确定</button></div></div>`);
    document.getElementById('confirm-btn').addEventListener('click', function() { App.closeModal(); if (cb) cb(); });
  },

  formatPrice(p) { return '¥' + parseFloat(p).toFixed(2); },

  formatDate(timestamp) {
    const d = new Date(timestamp);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') + ' ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0') + ':' + String(d.getSeconds()).padStart(2,'0');
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());

const Mock = {
  categories: [
    { id: 1, name: '手机数码', children: [
      { id: 11, name: '手机通讯', brands: ['华为','小米','苹果','OPPO','vivo'] },
      { id: 12, name: '电脑办公', brands: ['联想','戴尔','惠普','华硕'] },
      { id: 13, name: '摄影摄像', brands: ['佳能','尼康','索尼'] }
    ] },
    { id: 2, name: '家用电器', children: [
      { id: 21, name: '大家电', brands: ['海尔','美的','格力','TCL'] },
      { id: 22, name: '生活电器', brands: ['戴森','飞利浦','松下'] },
      { id: 23, name: '厨房电器', brands: ['九阳','苏泊尔','美的'] }
    ] },
    { id: 3, name: '服饰鞋包', children: [
      { id: 31, name: '男装', brands: ['海澜之家','七匹狼','利郎'] },
      { id: 32, name: '女装', brands: ['ONLY','拉夏贝尔','太平鸟'] },
      { id: 33, name: '运动鞋服', brands: ['耐克','阿迪达斯','安踏','李宁'] }
    ] },
    { id: 4, name: '食品生鲜', children: [
      { id: 41, name: '休闲食品', brands: ['良品铺子','三只松鼠','百草味'] },
      { id: 42, name: '生鲜水果', brands: [] },
      { id: 43, name: '酒水饮料', brands: ['茅台','五粮液','青岛啤酒'] }
    ] },
    { id: 5, name: '美妆个护', children: [
      { id: 51, name: '面部护肤', brands: ['兰蔻','雅诗兰黛','SK-II'] },
      { id: 52, name: '彩妆', brands: ['MAC','迪奥','YSL'] }
    ] },
    { id: 6, name: '图书文娱', children: [
      { id: 61, name: '图书', brands: [] },
      { id: 62, name: '文具', brands: ['晨光','得力'] }
    ] }
  ],

  products: (function() {
    const names = [
      'Apple iPhone 15 Pro Max 256GB 原色钛金属',
      '华为 MatePad Pro 13.2英寸 12+512GB WiFi版',
      '联想 ThinkPad X1 Carbon Gen 11 商务轻薄本',
      '小米 Air 3 Pro 真无线降噪耳机',
      '索尼 WH-1000XM5 头戴式无线降噪耳机',
      '戴森 V15 Detect 无线吸尘器',
      '海尔 全空间保鲜 506升 十字对开门冰箱',
      '美的 一级能效 1.5匹 冷暖变频空调',
      '格力 云佳 大1匹 新一级能效 壁挂式空调',
      '九阳 不用手洗 破壁机豆浆机 Y1',
      '耐克 Air Force 1 07 男子空军一号运动鞋',
      '安踏 KT8 汤普森 篮球鞋',
      '海澜之家 轻薄羽绒服 男装',
      'ONLY 春季新款 法式连衣裙',
      '良品铺子 每日坚果 混合坚果 750g',
      '三只松鼠 坚果大礼包 2028g',
      '兰蔻 菁纯面霜 60ml',
      'SK-II 神仙水 230ml 护肤精华露',
      '戴森 Airwrap 多功能美发棒',
      '飞利浦 电动牙刷 HX9352',
      '佳能 EOS R6 Mark II 全画幅微单相机',
      '华为 Mate 60 Pro 昆仑玻璃版',
      '苹果 iPad Pro M4 11英寸 平板电脑',
      '戴尔 XPS 16 9640 轻薄本',
      '华硕 ROG 枪神8 Plus 游戏本',
    ];
    return names.map((name, i) => ({
      id: i + 1,
      name,
      spuName: name,
      img: 'https://picsum.photos/seed/prod' + (i + 1) + '/400/400',
      price: [12999, 5999, 12999, 699, 2499, 4990, 5999, 3299, 2699, 1999, 799, 899, 599, 499, 79, 128, 1380, 1590, 3690, 499, 16999, 6999, 7999, 14999, 13999][i],
      originalPrice: [13999, 6499, 14999, 899, 2999, 5490, 6599, 3599, 2999, 2299, 899, 999, 799, 699, 99, 168, 1580, 1790, 3990, 599, 18999, 7999, 8999, 16999, 15999][i],
      sales: Math.floor(Math.random() * 5000 + 100),
      rating: (Math.random() * 1.5 + 3.5).toFixed(1),
      categoryId: [11,12,12,11,13,22,21,21,21,23,33,33,31,32,41,41,51,51,52,22,13,11,12,12,12][i],
      brand: ['苹果','华为','联想','小米','索尼','戴森','海尔','美的','格力','九阳','耐克','安踏','海澜之家','ONLY','良品铺子','三只松鼠','兰蔻','SK-II','戴森','飞利浦','佳能','华为','苹果','戴尔','华硕'][i]
    }));
  })(),

  getProduct(id) { return this.products.find(p => p.id === id) || this.products[0]; },

  getCartItems() { return JSON.parse(localStorage.getItem('cart_items') || '[]'); },

  generateOrders() {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    if (orders.length === 0) {
      const now = Date.now();
      orders = [
        { orderSn: '202406301234567890', status: '待支付', createTime: now - 3600000, totalAmount: 12999, payAmount: 12999, goods: [this.products[0]], address: { name: '张三', phone: '13800138000', addr: '北京市朝阳区建国路88号SOHO现代城A座1208室' } },
        { orderSn: '202406291234567891', status: '待发货', createTime: now - 86400000, totalAmount: 699, payAmount: 699, goods: [this.products[3]], address: { name: '张三', phone: '13800138000', addr: '北京市朝阳区建国路88号SOHO现代城A座1208室' } },
        { orderSn: '202406281234567892', status: '已发货', createTime: now - 172800000, totalAmount: 5999, payAmount: 5999, goods: [this.products[1]], express: '顺丰快递', expressNo: 'SF1234567890', address: { name: '张三', phone: '13800138000', addr: '北京市朝阳区建国路88号SOHO现代城A座1208室' } },
        { orderSn: '202406201234567893', status: '已完成', createTime: now - 864000000, totalAmount: 4990, payAmount: 4990, goods: [this.products[5]], address: { name: '张三', phone: '13800138000', addr: '北京市朝阳区建国路88号SOHO现代城A座1208室' } },
        { orderSn: '202406251234567894', status: '已取消', createTime: now - 432000000, totalAmount: 3299, payAmount: 3299, goods: [this.products[7]], address: { name: '张三', phone: '13800138000', addr: '北京市朝阳区建国路88号SOHO现代城A座1208室' } },
      ];
      localStorage.setItem('orders', JSON.stringify(orders));
    }
    return orders;
  }
};
