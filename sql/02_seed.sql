USE sy_mall;

INSERT INTO category (id, name, parent_id, sort) VALUES
(1, '手机数码', 0, 1),
(11, '手机通讯', 1, 1), (111, '智能手机', 11, 1), (112, '功能机', 11, 2), (113, '对讲机', 11, 3),
(12, '电脑办公', 1, 2), (121, '笔记本', 12, 1), (122, '台式机', 12, 2), (123, '平板电脑', 12, 3),
(13, '摄影摄像', 1, 3), (131, '单反相机', 13, 1), (132, '微单相机', 13, 2),
(2, '家用电器', 0, 2),
(21, '大家电', 2, 1), (211, '冰箱', 21, 1), (212, '洗衣机', 21, 2), (213, '空调', 21, 3),
(22, '生活电器', 2, 2), (221, '吸尘器', 22, 1), (222, '电风扇', 22, 2),
(23, '厨房电器', 2, 3), (231, '电饭煲', 23, 1), (232, '破壁机', 23, 2),
(3, '服饰鞋包', 0, 3),
(31, '男装', 3, 1), (311, '羽绒服', 31, 1), (312, '休闲裤', 31, 2),
(32, '女装', 3, 2), (321, '连衣裙', 32, 1), (322, '针织衫', 32, 2),
(33, '运动鞋服', 3, 3), (331, '跑步鞋', 33, 1), (332, '篮球鞋', 33, 2),
(4, '食品生鲜', 0, 4),
(41, '休闲食品', 4, 1), (42, '生鲜水果', 4, 2),
(5, '美妆个护', 0, 5),
(51, '面部护肤', 5, 1), (52, '彩妆', 5, 2);

INSERT INTO brand (id, name, logo, category_id) VALUES
(1, '苹果', 'https://picsum.photos/seed/apple/120/40', 11),
(2, '华为', 'https://picsum.photos/seed/huawei/120/40', 11),
(3, '小米', 'https://picsum.photos/seed/xiaomi/120/40', 11),
(4, '联想', 'https://picsum.photos/seed/lenovo/120/40', 12),
(5, '戴尔', 'https://picsum.photos/seed/dell/120/40', 12),
(6, '戴森', 'https://picsum.photos/seed/dyson/120/40', 22),
(7, '海尔', 'https://picsum.photos/seed/haier/120/40', 21),
(8, '美的', 'https://picsum.photos/seed/midea/120/40', 21),
(9, '耐克', 'https://picsum.photos/seed/nike/120/40', 33),
(10, '安踏', 'https://picsum.photos/seed/anta/120/40', 33),
(11, '索尼', 'https://picsum.photos/seed/sony/120/40', 13),
(12, '佳能', 'https://picsum.photos/seed/canon/120/40', 13);

INSERT INTO attribute (id, name, attr_group, category_id, searchable) VALUES
(1, '颜色', '销售属性', 11, 1),
(2, '存储容量', '销售属性', 11, 1),
(3, 'CPU型号', '规格参数', 12, 0),
(4, '内存容量', '规格参数', 12, 1);

INSERT INTO spu (id, name, description, category_id, brand_id, status, sales, rating) VALUES
(1, 'Apple iPhone 15 Pro Max 256GB 原色钛金属', 'A17 Pro芯片，钛金属设计，4800万像素主摄', 111, 1, 1, 1256, 4.8),
(2, '华为 Mate 60 Pro 昆仑玻璃版', '麒麟芯片，卫星通话，昆仑玻璃', 111, 2, 1, 982, 4.9),
(3, '联想 ThinkPad X1 Carbon Gen 11', '14英寸商务轻薄本，i7-1360P，16GB', 121, 4, 1, 621, 4.7),
(4, '戴森 V15 Detect 无线吸尘器', '激光探测，智能灰尘感应，60分钟续航', 221, 6, 1, 568, 4.6),
(5, '索尼 WH-1000XM5 头戴降噪耳机', '行业领先降噪，30小时续航', 113, 11, 1, 445, 4.8),
(6, '耐克 Air Force 1 07 男子运动鞋', '经典空军一号，百搭小白鞋', 331, 9, 1, 2350, 4.7),
(7, '安踏 KT8 汤普森篮球鞋', '氮科技中底，3D HUG稳定系统', 332, 10, 1, 890, 4.5),
(8, '华为 MatePad Pro 13.2英寸 12+512GB', 'OLED柔性屏，天生会画', 123, 2, 1, 756, 4.8),
(9, '戴尔 XPS 16 9640 轻薄本', 'Intel Core Ultra 7，32GB LPDDR5X', 121, 5, 1, 312, 4.6),
(10, '佳能 EOS R6 Mark II 全画幅微单', '2420万像素，40张/秒连拍', 132, 12, 1, 423, 4.9);

INSERT INTO sku (id, spu_id, name, price, stock, stock_locked, sku_code, image, spec_json, status) VALUES
(1, 1, 'iPhone 15 Pro Max 黑色 256GB', 12999.00, 100, 2, 'AP-IP15-BK256', 'https://picsum.photos/seed/sku1/400/400', '{"颜色":"黑色","版本":"256GB"}', 1),
(2, 1, 'iPhone 15 Pro Max 白色 256GB', 12999.00, 80, 1, 'AP-IP15-WH256', 'https://picsum.photos/seed/sku2/400/400', '{"颜色":"白色","版本":"256GB"}', 1),
(3, 1, 'iPhone 15 Pro Max 黑色 512GB', 13999.00, 50, 0, 'AP-IP15-BK512', 'https://picsum.photos/seed/sku3/400/400', '{"颜色":"黑色","版本":"512GB"}', 0),
(4, 2, '华为 Mate 60 Pro 雅丹黑 512GB', 6999.00, 200, 5, 'HW-M60-BK512', 'https://picsum.photos/seed/sku4/400/400', '{"颜色":"雅丹黑","版本":"512GB"}', 1),
(5, 2, '华为 Mate 60 Pro 白沙银 512GB', 6999.00, 150, 3, 'HW-M60-SL512', 'https://picsum.photos/seed/sku5/400/400', '{"颜色":"白沙银","版本":"512GB"}', 1),
(6, 2, '华为 Mate 60 Pro 雅丹黑 1TB', 7999.00, 30, 0, 'HW-M60-BK1T', 'https://picsum.photos/seed/sku6/400/400', '{"颜色":"雅丹黑","版本":"1TB"}', 1),
(7, 3, 'ThinkPad X1 Carbon i7 16GB 512GB', 12999.00, 60, 1, 'LN-TP-X1C-16', 'https://picsum.photos/seed/sku7/400/400', '{"配置":"i7/16GB/512GB"}', 1),
(8, 4, '戴森 V15 Detect', 4990.00, 80, 0, 'DY-V15', 'https://picsum.photos/seed/sku8/400/400', '{"颜色":"金色"}', 1),
(9, 5, '索尼 WH-1000XM5 黑色', 2499.00, 120, 2, 'SN-WH1000XM5-BK', 'https://picsum.photos/seed/sku9/400/400', '{"颜色":"黑色"}', 1),
(10, 5, '索尼 WH-1000XM5 铂金银', 2499.00, 90, 1, 'SN-WH1000XM5-SL', 'https://picsum.photos/seed/sku10/400/400', '{"颜色":"铂金银"}', 1),
(11, 6, '耐克 Air Force 1 07 白色 42码', 799.00, 500, 10, 'NK-AF1-WH42', 'https://picsum.photos/seed/sku11/400/400', '{"颜色":"白色","尺码":"42"}', 1),
(12, 7, '安踏 KT8 篮球鞋 黑白 43码', 899.00, 300, 5, 'AT-KT8-BW43', 'https://picsum.photos/seed/sku12/400/400', '{"颜色":"黑白","尺码":"43"}', 1);

INSERT INTO member (id, username, password, nickname, phone, email, level, points, balance, pay_password) VALUES
(1, 'zhangsan', '$2a$10$dummy', '张三', '138****8888', 'z***@example.com', '黄金会员', 1280, 5200.50, '$2a$10$dummy'),
(2, 'lisi', '$2a$10$dummy', '李四', '139****9999', 'l***@example.com', '钻石会员', 8560, 12680.00, '$2a$10$dummy'),
(3, 'wangwu', '$2a$10$dummy', '王五', '137****7777', 'w***@example.com', '普通会员', 120, 320.00, '$2a$10$dummy');

INSERT INTO address (id, member_id, name, phone, addr, is_default) VALUES
(1, 1, '张三', '13800138000', '北京市朝阳区建国路88号SOHO现代城A座1208室', 1),
(2, 1, '张三', '13800138000', '上海市浦东新区陆家嘴金融中心B座2201', 0);

INSERT INTO orders (id, order_sn, member_id, status, total_amount, pay_amount, freight, address_snapshot) VALUES
(1, 'SY202607011234560001', 1, '待支付', 12999.00, 12999.00, 0, '{"name":"张三","phone":"13800138000","addr":"北京市朝阳区..."}'),
(2, 'SY202607011234560002', 1, '待发货', 699.00, 699.00, 0, '{"name":"张三","phone":"13800138000","addr":"北京市朝阳区..."}');

INSERT INTO order_item (order_id, sku_id, sku_name, sku_image, sku_spec, price, count) VALUES
(1, 1, 'iPhone 15 Pro Max 黑色 256GB', 'https://picsum.photos/seed/sku1/400/400', '黑色/256GB', 12999.00, 1),
(2, 11, '耐克 Air Force 1 07 白色', 'https://picsum.photos/seed/sku11/400/400', '白色/42码', 799.00, 1);

INSERT INTO coupon_template (id, name, type, amount, min_amount, total_count, received_count, used_count, limit_per_user, start_time, end_time) VALUES
(1, '全场满减券', '满减券', 20.00, 200.00, 10000, 3256, 1892, 1, '2026-01-01', '2026-07-31'),
(2, '新人专享直减券', '直减券', 10.00, 0.00, 5000, 2100, 980, 1, '2026-01-01', '2026-12-31'),
(3, '数码品类券', '满减券', 50.00, 1000.00, 3000, 856, 320, 1, '2026-06-01', '2026-08-15');

INSERT INTO seckill_session (id, name, start_time, end_time, status) VALUES
(1, '618数码狂欢', '2026-06-18 10:00:00', '2026-06-18 12:00:00', '已预热'),
(2, '7月清凉节', '2026-07-01 20:00:00', '2026-07-01 22:00:00', '待预热');

INSERT INTO seckill_sku (session_id, sku_id, seckill_price, seckill_stock, limit_per_user) VALUES
(1, 1, 9999.00, 100, 1),
(2, 8, 3999.00, 50, 1);

INSERT INTO sys_user (id, username, password, real_name, phone) VALUES
(1, 'admin', '$2a$10$dummy', '超级管理员', '138****0001'),
(2, 'operator_01', '$2a$10$dummy', '运营小张', '138****0002'),
(3, 'ware_01', '$2a$10$dummy', '仓库老王', '138****0003');

INSERT INTO sys_role (id, name, code) VALUES
(1, '超级管理员', 'ROLE_ADMIN'),
(2, '运营', 'ROLE_OPERATOR'),
(3, '仓库管理', 'ROLE_WARE');

INSERT INTO sys_menu (id, name, parent_id, path, permission) VALUES
(1, '数据看板', 0, '/dashboard', 'dashboard:view'),
(2, '商品管理', 0, '/product', 'product:view'),
(21, '分类管理', 2, '/category', 'category:view'),
(22, 'SPU管理', 2, '/spu', 'spu:view'),
(3, '订单管理', 0, '/order', 'order:view'),
(4, '营销管理', 0, '/marketing', 'marketing:view'),
(5, '会员管理', 0, '/member', 'member:view'),
(6, '权限管理', 0, '/permission', 'permission:view');

INSERT INTO user_role (user_id, role_id) VALUES (1, 1), (2, 2), (3, 3);
INSERT INTO role_menu (role_id, menu_id) VALUES
(1, 1), (1, 2), (1, 21), (1, 22), (1, 3), (1, 4), (1, 5), (1, 6),
(2, 1), (2, 2), (2, 21), (2, 22), (2, 3), (2, 4), (2, 5),
(3, 3);

INSERT INTO ware_sku (sku_id, stock, stock_locked) VALUES
(1, 100, 2), (2, 80, 1), (3, 50, 0), (4, 200, 5), (5, 150, 3),
(6, 30, 0), (7, 60, 1), (8, 80, 0), (9, 120, 2), (10, 90, 1),
(11, 500, 10), (12, 300, 5);
