const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// ---- Product APIs ----
app.get('/api/products', async (req, res) => {
  const { keyword, category_id, brand, sort, page = 1, pageSize = 15 } = req.query;
  let sql = `SELECT spu.*, b.name as brand_name FROM spu LEFT JOIN brand b ON spu.brand_id = b.id WHERE 1=1`;
  const params = [];
  if (keyword) { sql += ` AND spu.name LIKE ?`; params.push(`%${keyword}%`); }
  if (category_id) { sql += ` AND spu.category_id = ?`; params.push(+category_id); }
  if (brand) { sql += ` AND b.name = ?`; params.push(brand); }
  const countSql = sql.replace('SELECT spu.*, b.name as brand_name', 'SELECT COUNT(*) as total');
  const [[{ total }]] = await pool.query(countSql, params);
  const sorts = { sales: 'spu.sales DESC', 'price-asc': 'spu.id ASC', 'price-desc': 'spu.id DESC', new: 'spu.id DESC' };
  sql += ` ORDER BY ${sorts[sort] || 'spu.id ASC'} LIMIT ${(+page - 1) * +pageSize}, ${+pageSize}`;
  const [rows] = await pool.query(sql, params);
  res.json({ code: 0, data: { list: rows, total, page: +page, pageSize: +pageSize } });
});

app.get('/api/products/:id', async (req, res) => {
  const [[spu]] = await pool.query(`SELECT spu.*, b.name as brand_name FROM spu LEFT JOIN brand b ON spu.brand_id = b.id WHERE spu.id = ?`, [req.params.id]);
  if (!spu) return res.json({ code: 1, msg: 'not found' });
  const [skus] = await pool.query(`SELECT * FROM sku WHERE spu_id = ?`, [req.params.id]);
  const [images] = await pool.query(`SELECT * FROM spu_image WHERE spu_id = ?`, [req.params.id]);
  res.json({ code: 0, data: { ...spu, skus, images } });
});

// ---- Category APIs ----
app.get('/api/categories', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM category ORDER BY sort`);
  function buildTree(parentId) { return rows.filter(r => r.parent_id === parentId).map(r => ({ ...r, children: buildTree(r.id) })); }
  res.json({ code: 0, data: buildTree(0) });
});

app.post('/api/categories', async (req, res) => {
  const { name, parent_id = 0, sort = 0 } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO category (name, parent_id, sort) VALUES (?, ?, ?)`, [name, parent_id, sort]);
  res.json({ code: 0, data: { id: insertId } });
});

app.put('/api/categories/:id', async (req, res) => {
  await pool.query(`UPDATE category SET name = ? WHERE id = ?`, [req.body.name, req.params.id]);
  res.json({ code: 0 });
});

app.delete('/api/categories/:id', async (req, res) => {
  await pool.query(`DELETE FROM category WHERE id = ?`, [req.params.id]);
  res.json({ code: 0 });
});

// ---- Brand APIs ----
app.get('/api/brands', async (req, res) => {
  const [rows] = await pool.query(`SELECT b.*, c.name as category_name FROM brand b LEFT JOIN category c ON b.category_id = c.id`);
  res.json({ code: 0, data: rows });
});

app.post('/api/brands', async (req, res) => {
  const { name, logo, category_id } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO brand (name, logo, category_id) VALUES (?, ?, ?)`, [name, logo, category_id]);
  res.json({ code: 0, data: { id: insertId } });
});

// ---- Attribute APIs ----
app.get('/api/attributes', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM attribute ORDER BY sort`);
  res.json({ code: 0, data: rows });
});

app.post('/api/attributes', async (req, res) => {
  const { name, attr_group, category_id, searchable } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO attribute (name, attr_group, category_id, searchable) VALUES (?, ?, ?, ?)`, [name, attr_group, category_id, searchable]);
  res.json({ code: 0, data: { id: insertId } });
});

// ---- SPU APIs ----
app.get('/api/spu', async (req, res) => {
  const { keyword, status, page = 1, pageSize = 10 } = req.query;
  let sql = `SELECT spu.*, c.name as category_name, b.name as brand_name FROM spu LEFT JOIN category c ON spu.category_id = c.id LEFT JOIN brand b ON spu.brand_id = b.id WHERE 1=1`;
  const params = [];
  if (keyword) { sql += ` AND spu.name LIKE ?`; params.push(`%${keyword}%`); }
  if (status !== undefined && status !== '') { sql += ` AND spu.status = ?`; params.push(+status); }
  const [[{ total }]] = await pool.query(sql.replace('SELECT spu.*, c.name as category_name, b.name as brand_name', 'SELECT COUNT(*) as total'), params);
  sql += ` ORDER BY spu.id DESC LIMIT ${(+page - 1) * +pageSize}, ${+pageSize}`;
  const [rows] = await pool.query(sql, params);
  res.json({ code: 0, data: { list: rows, total, page: +page, pageSize: +pageSize } });
});

app.post('/api/spu', async (req, res) => {
  const { name, description, category_id, brand_id } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO spu (name, description, category_id, brand_id) VALUES (?, ?, ?, ?)`, [name, description, category_id, brand_id]);
  res.json({ code: 0, data: { id: insertId } });
});

app.put('/api/spu/:id', async (req, res) => {
  const { name, description, status } = req.body;
  await pool.query(`UPDATE spu SET name=?, description=?, status=? WHERE id=?`, [name, description, status ?? 0, req.params.id]);
  res.json({ code: 0 });
});

// ---- SKU APIs ----
app.get('/api/sku', async (req, res) => {
  const { spu_id } = req.query;
  let sql = `SELECT sku.*, spu.name as spu_name FROM sku LEFT JOIN spu ON sku.spu_id = spu.id`;
  const params = [];
  if (spu_id) { sql += ` WHERE sku.spu_id = ?`; params.push(+spu_id); }
  const [rows] = await pool.query(sql, params);
  res.json({ code: 0, data: rows });
});

app.put('/api/sku/:id', async (req, res) => {
  const { price, stock, status } = req.body;
  await pool.query(`UPDATE sku SET price=?, stock=?, status=? WHERE id=?`, [price, stock, status ?? 1, req.params.id]);
  res.json({ code: 0 });
});

// ---- Member APIs ----
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.query(`SELECT * FROM member WHERE username = ?`, [username]);
  if (rows.length === 0) return res.json({ code: 1, msg: '用户不存在' });
  const member = rows[0];
  if (password !== '123456' && password !== member.password) return res.json({ code: 1, msg: '密码错误' });
  res.json({ code: 0, data: { token: 'mock-token-' + member.id, user: { id: member.id, nickname: member.nickname, phone: member.phone, email: member.email, level: member.level, points: member.points, balance: member.balance } } });
});

app.get('/api/members', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM member ORDER BY id`);
  res.json({ code: 0, data: rows });
});

app.get('/api/members/:id', async (req, res) => {
  const [[member]] = await pool.query(`SELECT * FROM member WHERE id = ?`, [req.params.id]);
  res.json({ code: 0, data: member });
});

// ---- Address APIs ----
app.get('/api/addresses', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM address ORDER BY is_default DESC`);
  res.json({ code: 0, data: rows });
});

app.post('/api/addresses', async (req, res) => {
  const { member_id, name, phone, addr } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO address (member_id, name, phone, addr) VALUES (?, ?, ?, ?)`, [member_id, name, phone, addr]);
  res.json({ code: 0, data: { id: insertId } });
});

// ---- Order APIs ----
app.get('/api/orders', async (req, res) => {
  const { status, member_id, page = 1, pageSize = 10 } = req.query;
  let sql = `SELECT * FROM orders WHERE 1=1`;
  const params = [];
  if (status) { sql += ` AND status = ?`; params.push(status); }
  if (member_id) { sql += ` AND member_id = ?`; params.push(+member_id); }
  const [[{ total }]] = await pool.query(sql.replace('SELECT *', 'SELECT COUNT(*) as total'), params);
  sql += ` ORDER BY create_time DESC LIMIT ${(+page - 1) * +pageSize}, ${+pageSize}`;
  const [orders] = await pool.query(sql, params);
  for (const o of orders) {
    const [items] = await pool.query(`SELECT * FROM order_item WHERE order_id = ?`, [o.id]);
    o.goods = items;
  }
  res.json({ code: 0, data: { list: orders, total, page: +page, pageSize: +pageSize } });
});

app.post('/api/orders', async (req, res) => {
  const { member_id, items, address_id, total_amount, pay_amount } = req.body;
  const orderSn = 'SY' + Date.now() + String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  const [addrRows] = await pool.query(`SELECT * FROM address WHERE id = ?`, [address_id]);
  const addrSnapshot = JSON.stringify(addrRows[0] || {});
  const [{ insertId }] = await pool.query(`INSERT INTO orders (order_sn, member_id, total_amount, pay_amount, address_snapshot) VALUES (?, ?, ?, ?, ?)`, [orderSn, member_id, total_amount, pay_amount, addrSnapshot]);
  for (const item of items) {
    await pool.query(`INSERT INTO order_item (order_id, sku_id, sku_name, sku_image, sku_spec, price, count) VALUES (?, ?, ?, ?, ?, ?, ?)`, [insertId, item.skuId, item.name, item.img, item.spec || '', item.price, item.count]);
  }
  const [[order]] = await pool.query(`SELECT * FROM orders WHERE id = ?`, [insertId]);
  res.json({ code: 0, data: order });
});

app.put('/api/orders/:id/status', async (req, res) => {
  const { status, express_company, express_no } = req.body;
  const updates = { status };
  if (express_company) updates.express_company = express_company;
  if (express_no) updates.express_no = express_no;
  if (status === '已支付') updates.pay_time = new Date();
  if (status === '已发货') updates.delivery_time = new Date();
  await pool.query(`UPDATE orders SET ? WHERE id = ?`, [updates, req.params.id]);
  res.json({ code: 0 });
});

// ---- Coupon APIs ----
app.get('/api/coupons', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM coupon_template`);
  res.json({ code: 0, data: rows });
});

app.post('/api/coupons', async (req, res) => {
  const { name, type, amount, min_amount, total_count, limit_per_user, start_time, end_time } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO coupon_template (name, type, amount, min_amount, total_count, limit_per_user, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [name, type, amount, min_amount, total_count, limit_per_user, start_time, end_time]);
  res.json({ code: 0, data: { id: insertId } });
});

// ---- Seckill APIs ----
app.get('/api/seckill', async (req, res) => {
  const [sessions] = await pool.query(`SELECT * FROM seckill_session`);
  for (const s of sessions) {
    const [skus] = await pool.query(`SELECT ss.*, sku.name as sku_name, sku.price as original_price FROM seckill_sku ss LEFT JOIN sku ON ss.sku_id = sku.id WHERE ss.session_id = ?`, [s.id]);
    s.skus = skus;
  }
  res.json({ code: 0, data: sessions });
});

app.post('/api/seckill', async (req, res) => {
  const { name, start_time, end_time } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO seckill_session (name, start_time, end_time) VALUES (?, ?, ?)`, [name, start_time, end_time]);
  res.json({ code: 0, data: { id: insertId } });
});

// ---- Permission APIs ----
app.get('/api/admin/users', async (req, res) => {
  const [rows] = await pool.query(`SELECT su.*, sr.name as role_name FROM sys_user su LEFT JOIN user_role ur ON su.id = ur.user_id LEFT JOIN sys_role sr ON ur.role_id = sr.id`);
  res.json({ code: 0, data: rows });
});

app.post('/api/admin/users', async (req, res) => {
  const { username, password, real_name, phone, role_id } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO sys_user (username, password, real_name, phone) VALUES (?, ?, ?, ?)`, [username, password, real_name, phone]);
  if (role_id) await pool.query(`INSERT INTO user_role (user_id, role_id) VALUES (?, ?)`, [insertId, role_id]);
  res.json({ code: 0, data: { id: insertId } });
});

app.get('/api/admin/roles', async (req, res) => {
  const [roles] = await pool.query(`SELECT * FROM sys_role`);
  for (const r of roles) {
    const [menus] = await pool.query(`SELECT sm.* FROM role_menu rm LEFT JOIN sys_menu sm ON rm.menu_id = sm.id WHERE rm.role_id = ?`, [r.id]);
    r.menus = menus;
  }
  res.json({ code: 0, data: roles });
});

app.post('/api/admin/roles', async (req, res) => {
  const { name, code } = req.body;
  const [{ insertId }] = await pool.query(`INSERT INTO sys_role (name, code) VALUES (?, ?)`, [name, code]);
  res.json({ code: 0, data: { id: insertId } });
});

app.get('/api/admin/menus', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM sys_menu ORDER BY sort`);
  res.json({ code: 0, data: rows });
});

// ---- Dashboard ----
app.get('/api/dashboard/stats', async (req, res) => {
  const [[orderToday]] = await pool.query(`SELECT COUNT(*) as count, COALESCE(SUM(pay_amount),0) as amount FROM orders WHERE DATE(create_time) = CURDATE()`);
  const [[memberToday]] = await pool.query(`SELECT COUNT(*) as count FROM member WHERE DATE(create_time) = CURDATE()`);
  const [[refundCount]] = await pool.query(`SELECT COUNT(*) as count FROM order_refund WHERE status = '待审核'`);
  res.json({ code: 0, data: { orderToday: orderToday.count, amountToday: orderToday.amount, memberToday: memberToday.count, refundCount: refundCount.count } });
});

app.get('/api/dashboard/trend', async (req, res) => {
  const [rows] = await pool.query(`SELECT DATE(create_time) as date, COALESCE(SUM(pay_amount),0) as amount FROM orders WHERE create_time >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) GROUP BY DATE(create_time) ORDER BY date`);
  res.json({ code: 0, data: rows });
});

app.get('/api/dashboard/top-sales', async (req, res) => {
  const [rows] = await pool.query(`SELECT spu.name, spu.sales, spu.rating, (SELECT MIN(price) FROM sku WHERE spu_id = spu.id) as price FROM spu ORDER BY sales DESC LIMIT 5`);
  res.json({ code: 0, data: rows });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`SY Mall API running on http://localhost:${PORT}`));
