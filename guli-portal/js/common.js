const API_BASE = 'http://localhost:3000/api';
async function apiGet(path) { const r = await fetch(API_BASE + path); return (await r.json()).data; }
async function apiPost(path, body) { const r = await fetch(API_BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return (await r.json()).data; }
async function apiPut(path, body) { const r = await fetch(API_BASE + path, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return (await r.json()).data; }
async function apiDel(path) { const r = await fetch(API_BASE + path, { method: 'DELETE' }); return (await r.json()).data; }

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

  async login(username, password) {
    const res = await fetch(API_BASE + '/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const json = await res.json();
    if (json.code !== 0) { this.showToast(json.msg); return false; }
    const { token, user } = json.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    this.isLogin = true;
    this.user = user;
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
  _categories: null,
  _products: null,

  async categories() {
    if (!this._categories) { this._categories = (await apiGet('/categories')); }
    return this._categories;
  },

  async products() {
    if (!this._products) { const res = await apiGet('/products?pageSize=50'); this._products = res.list; }
    return this._products;
  },

  async getProduct(id) {
    const res = await apiGet('/products/' + id);
    const sku = res.skus?.[0] || {};
    return { id: res.id, name: res.name, img: sku.image || 'https://picsum.photos/seed/prod' + id + '/400/400', price: sku.price || 0, originalPrice: 0, sales: res.sales, rating: res.rating, brand: res.brand_name, categoryId: res.category_id };
  },

  getCartItems() { return JSON.parse(localStorage.getItem('cart_items') || '[]'); },

  async generateOrders() {
    const res = await apiGet('/orders?member_id=1&pageSize=20');
    return res.list.map(o => ({
      orderSn: o.order_sn, status: o.status, createTime: new Date(o.create_time).getTime(),
      totalAmount: o.total_amount, payAmount: o.pay_amount,
      goods: (o.goods || []).map(g => ({ name: g.sku_name, img: g.sku_image, price: g.price, spec: g.sku_spec, count: g.count })),
      address: o.address_snapshot ? JSON.parse(o.address_snapshot) : { name: '', phone: '', addr: '' },
      express: o.express_company || '', expressNo: o.express_no || ''
    }));
  }
};
