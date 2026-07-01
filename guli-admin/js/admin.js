const Admin = {
  user: { name: '超级管理员', role: '超级管理员' },

  init() {
    this.renderUserInfo();
  },

  renderUserInfo() {
    const el = document.getElementById('adminInfo');
    if (el) el.innerHTML = `<div class="name">${this.user.name}</div><div class="role">${this.user.role}</div>`;
    const el2 = document.getElementById('topbarUser');
    if (el2) el2.innerHTML = `<span>${this.user.name}</span><a href="#" onclick="Admin.showToast('已退出')">退出</a>`;
  },

  showToast(msg, duration) {
    duration = duration || 1800;
    let el = document.getElementById('adminToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'adminToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = 'toast show';
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.className = 'toast'; }, duration);
  },

  showModal(html) {
    let overlay = document.getElementById('adminModal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'adminModal';
      overlay.className = 'modal-overlay';
      overlay.addEventListener('click', function(e) { if (e.target === this) this.className = 'modal-overlay'; });
      document.body.appendChild(overlay);
    }
    overlay.innerHTML = html;
    overlay.className = 'modal-overlay show';
  },

  closeModal() {
    const el = document.getElementById('adminModal');
    if (el) el.className = 'modal-overlay';
  },

  confirm(msg, cb) {
    this.showModal(`<div class="modal-box" style="min-width:360px;"><h3>提示</h3><p style="margin:16px 0;font-size:14px;">${msg}</p><div class="form-actions"><button class="btn btn-default" onclick="Admin.closeModal()">取消</button><button class="btn btn-primary" id="adminConfirmBtn">确定</button></div></div>`);
    document.getElementById('adminConfirmBtn').addEventListener('click', function() { Admin.closeModal(); if (cb) cb(); });
  },

  formatDate(timestamp) {
    const d = new Date(timestamp);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') + ' ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0') + ':' + String(d.getSeconds()).padStart(2,'0');
  },

  formatPrice(p) { return '¥' + parseFloat(p).toFixed(2); }
};

document.addEventListener('DOMContentLoaded', () => Admin.init());

// Sidebar navigation
function navigateTo(page) {
  const pages = {
    dashboard: 'dashboard.html',
    category: 'category.html',
    product: 'product.html',
    order: 'order.html',
    marketing: 'marketing.html',
    member: 'member.html',
    permission: 'permission.html'
  };
  if (pages[page]) location = pages[page];
}
