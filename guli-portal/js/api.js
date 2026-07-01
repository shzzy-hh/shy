const API_BASE = 'http://localhost:3000/api';

const Api = {
  async get(path) {
    const res = await fetch(API_BASE + path);
    return res.json();
  },
  async post(path, body) {
    const res = await fetch(API_BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return res.json();
  },
  async put(path, body) {
    const res = await fetch(API_BASE + path, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return res.json();
  },
  async del(path) {
    const res = await fetch(API_BASE + path, { method: 'DELETE' });
    return res.json();
  },

  // Products
  getProducts(params) { return this.get('/products?' + new URLSearchParams(params)); },
  getProduct(id) { return this.get('/products/' + id); },

  // Categories
  getCategories() { return this.get('/categories'); },
  createCategory(data) { return this.post('/categories', data); },
  updateCategory(id, data) { return this.put('/categories/' + id, data); },
  deleteCategory(id) { return this.del('/categories/' + id); },

  // Brands
  getBrands() { return this.get('/brands'); },
  createBrand(data) { return this.post('/brands', data); },

  // Attributes
  getAttributes() { return this.get('/attributes'); },
  createAttribute(data) { return this.post('/attributes', data); },

  // SPU
  getSPU(params) { return this.get('/spu?' + new URLSearchParams(params)); },
  createSPU(data) { return this.post('/spu', data); },
  updateSPU(id, data) { return this.put('/spu/' + id, data); },

  // SKU
  getSKU(params) { return this.get('/sku?' + new URLSearchParams(params)); },
  updateSKU(id, data) { return this.put('/sku/' + id, data); },

  // Member
  login(data) { return this.post('/login', data); },
  getMembers() { return this.get('/members'); },
  getMember(id) { return this.get('/members/' + id); },

  // Address
  getAddresses() { return this.get('/addresses'); },
  createAddress(data) { return this.post('/addresses', data); },

  // Orders
  getOrders(params) { return this.get('/orders?' + new URLSearchParams(params)); },
  createOrder(data) { return this.post('/orders', data); },
  updateOrderStatus(id, data) { return this.put('/orders/' + id + '/status', data); },

  // Coupons
  getCoupons() { return this.get('/coupons'); },
  createCoupon(data) { return this.post('/coupons', data); },

  // Seckill
  getSeckill() { return this.get('/seckill'); },
  createSeckill(data) { return this.post('/seckill', data); },

  // Admin / Permission
  getAdminUsers() { return this.get('/admin/users'); },
  createAdminUser(data) { return this.post('/admin/users', data); },
  getRoles() { return this.get('/admin/roles'); },
  createRole(data) { return this.post('/admin/roles', data); },
  getMenus() { return this.get('/admin/menus'); },

  // Dashboard
  getDashboardStats() { return this.get('/dashboard/stats'); },
  getDashboardTrend() { return this.get('/dashboard/trend'); },
  getTopSales() { return this.get('/dashboard/top-sales'); }
};
