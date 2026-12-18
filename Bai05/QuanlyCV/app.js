require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./src/config/db');
const taskRoutes = require('./src/routes/taskRoutes');

const app = express();

// Kết nối MongoDB
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const renderManagePage = (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TaskFlow — Quản lý công việc hằng ngày</title>
  <style>
    * { box-sizing: border-box; }
    :root {
      --bg: #f1f5f9;
      --surface: #ffffff;
      --surface-2: #f8fafc;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --primary: #4f46e5;
      --primary-hover: #4338ca;
      --success: #059669;
      --warning: #d97706;
      --danger: #dc2626;
      --radius: 12px;
      --shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
    }
    body {
      margin: 0;
      font-family: "Segoe UI", Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    .container {
      max-width: 1120px;
      margin: 28px auto 48px;
      padding: 0 18px;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      background: linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%);
      color: #fff;
      padding: 22px 24px;
      border-radius: 16px;
      box-shadow: var(--shadow);
      margin-bottom: 18px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .brand-logo {
      width: 42px;
      height: 42px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.16);
      display: grid;
      place-items: center;
      font-weight: 800;
      font-size: 18px;
      border: 1px solid rgba(255, 255, 255, 0.25);
    }
    .brand h1 {
      margin: 0;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.2px;
    }
    .brand p {
      margin: 2px 0 0;
      font-size: 13px;
      color: #c7d2fe;
    }
    .api-links {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .api-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      color: #fff;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.24);
      padding: 8px 12px;
      border-radius: 9px;
      font-size: 13px;
      font-weight: 600;
      transition: background 0.15s ease, transform 0.15s ease;
    }
    .api-link:hover {
      background: rgba(255, 255, 255, 0.24);
      transform: translateY(-1px);
    }
    .api-link.primary-link {
      background: #10b981;
      border-color: #10b981;
      color: #052e16;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }
    .stat-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 14px 16px;
      box-shadow: var(--shadow);
    }
    .stat-label {
      font-size: 12px;
      color: var(--muted);
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.4px;
    }
    .stat-value {
      font-size: 24px;
      font-weight: 800;
      margin-top: 4px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 18px 20px;
      box-shadow: var(--shadow);
      margin-bottom: 16px;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 14px;
    }
    .card h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
    }
    .row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
    }
    input, select, button {
      padding: 10px 12px;
      border-radius: 9px;
      border: 1px solid #cbd5e1;
      font-size: 14px;
      background: #fff;
      color: var(--text);
      outline: none;
    }
    input:focus, select:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
    }
    button {
      cursor: pointer;
      background: var(--primary);
      color: #fff;
      border: none;
      font-weight: 600;
      transition: background 0.15s ease, opacity 0.15s ease;
    }
    button:hover { background: var(--primary-hover); }
    button.secondary { background: #475569; }
    button.secondary:hover { background: #334155; }
    button.ghost {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
    }
    button.ghost:hover { background: #e2e8f0; }
    button.success { background: var(--success); }
    button.warning { background: var(--warning); }
    button.danger { background: var(--danger); }
    .table-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow-x: auto;
      box-shadow: var(--shadow);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 760px;
    }
    th, td {
      padding: 12px 14px;
      border-bottom: 1px solid var(--border);
      text-align: left;
      vertical-align: middle;
    }
    th {
      background: var(--surface-2);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: var(--muted);
      font-weight: 700;
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #fafbff; }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      text-transform: lowercase;
    }
    .prio-low { background: #e0f2fe; color: #0369a1; }
    .prio-medium { background: #fef3c7; color: #b45309; }
    .prio-high { background: #fee2e2; color: #b91c1c; }
    .st-pending { background: #f1f5f9; color: #334155; }
    .st-in-progress { background: #e0e7ff; color: #3730a3; }
    .st-completed { background: #dcfce7; color: #15803d; }
    .empty {
      text-align: center;
      color: var(--muted);
      padding: 28px 16px;
      font-size: 14px;
    }
    #msg {
      margin-top: 10px;
      font-size: 13px;
      font-weight: 600;
      color: #047857;
      min-height: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="topbar">
      <div class="brand">
        <div class="brand-logo">TF</div>
        <div>
          <h1>Quản lý công việc hằng ngày</h1>
          <p>Đồng bộ trực tiếp MongoDB • RESTful API <code>/api/tasks</code></p>
        </div>
      </div>
      <nav class="api-links" aria-label="Xem JSON API">
        <a class="api-link primary-link" href="/api/tasks" target="_blank" rel="noopener">JSON /api/tasks ↗</a>
        <a class="api-link" href="/api" target="_blank" rel="noopener">JSON /api ↗</a>
        <a class="api-link" href="/api/tasks?status=completed" target="_blank" rel="noopener">Completed ↗</a>
        <a class="api-link" href="/api/tasks?priority=high" target="_blank" rel="noopener">High Priority ↗</a>
      </nav>
    </header>

    <section class="stats">
      <div class="stat-box">
        <div class="stat-label">Đang hiển thị</div>
        <div class="stat-value" id="statTotal">0</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Đã hoàn thành</div>
        <div class="stat-value" id="statCompleted" style="color:#059669;">0</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Ưu tiên cao</div>
        <div class="stat-value" id="statHigh" style="color:#dc2626;">0</div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <h3 id="formTitle">Thêm công việc mới</h3>
      </div>
      <form id="taskForm" class="row">
        <input type="hidden" id="editId" />
        <input type="text" id="title" placeholder="Tiêu đề công việc *" required style="flex: 2; min-width: 200px;" />
        <input type="text" id="description" placeholder="Mô tả công việc" style="flex: 2; min-width: 190px;" />
        <input type="date" id="dueDate" title="Thời hạn" />
        <select id="priority" title="Mức ưu tiên">
          <option value="low">low</option>
          <option value="medium" selected>medium</option>
          <option value="high">high</option>
        </select>
        <select id="status" title="Trạng thái">
          <option value="pending" selected>pending</option>
          <option value="in-progress">in-progress</option>
          <option value="completed">completed</option>
        </select>
        <button type="submit" id="submitBtn">Thêm việc</button>
        <button type="button" class="secondary" id="cancelBtn" onclick="resetForm()" style="display:none;">Hủy sửa</button>
      </form>
      <div id="msg"></div>
    </section>

    <section class="card">
      <div class="row" style="justify-content: space-between;">
        <div class="row">
          <select id="filterStatus" onchange="loadTasks()">
            <option value="">Tất cả trạng thái</option>
            <option value="pending">pending</option>
            <option value="in-progress">in-progress</option>
            <option value="completed">completed</option>
          </select>
          <select id="filterPriority" onchange="loadTasks()">
            <option value="">Tất cả mức ưu tiên</option>
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
          <button type="button" class="ghost" onclick="quickFilter('status', 'completed')">Đã hoàn thành</button>
          <button type="button" class="ghost" onclick="quickFilter('priority', 'high')">Ưu tiên cao</button>
          <button type="button" class="secondary" onclick="clearFilters()">Tất cả</button>
        </div>
        <a id="currentJsonLink" class="api-link" style="color:#312e81; background:#eef2ff; border-color:#c7d2fe;" href="/api/tasks" target="_blank" rel="noopener">Mở JSON bộ lọc hiện tại ↗</a>
      </div>
    </section>

    <section class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Tiêu đề</th>
            <th>Mô tả</th>
            <th>Thời hạn</th>
            <th>Mức ưu tiên</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody id="taskBody">
          <tr><td colspan="6" class="empty">Đang tải dữ liệu...</td></tr>
        </tbody>
      </table>
    </section>
  </div>

  <script>
    const API = '/api/tasks';
    let currentTasks = [];

    function showMessage(text, isError = false) {
      const el = document.getElementById('msg');
      el.style.color = isError ? '#dc2626' : '#047857';
      el.textContent = text;
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
    }

    function formatDate(val) {
      if (!val) return '-';
      const d = new Date(val);
      if (Number.isNaN(d.getTime())) return String(val);
      return d.toISOString().slice(0, 10);
    }

    function updateStats(tasks) {
      document.getElementById('statTotal').textContent = tasks.length;
      document.getElementById('statCompleted').textContent = tasks.filter((t) => t.status === 'completed').length;
      document.getElementById('statHigh').textContent = tasks.filter((t) => t.priority === 'high').length;
    }

    function syncFilterJsonLink(url) {
      const link = document.getElementById('currentJsonLink');
      link.href = url;
      link.textContent = 'Mở JSON ' + url + ' ↗';
    }

    function quickFilter(type, value) {
      document.getElementById('filterStatus').value = type === 'status' ? value : '';
      document.getElementById('filterPriority').value = type === 'priority' ? value : '';
      loadTasks();
    }

    function clearFilters() {
      document.getElementById('filterStatus').value = '';
      document.getElementById('filterPriority').value = '';
      loadTasks();
    }

    function startEdit(id) {
      const task = currentTasks.find((t) => String(t._id || t.id) === String(id));
      if (!task) return;
      document.getElementById('editId').value = id;
      document.getElementById('title').value = task.title || '';
      document.getElementById('description').value = task.description || '';
      document.getElementById('dueDate').value = task.dueDate ? formatDate(task.dueDate) : '';
      document.getElementById('priority').value = task.priority || 'medium';
      document.getElementById('status').value = task.status || 'pending';
      document.getElementById('formTitle').textContent = 'Cập nhật công việc';
      document.getElementById('submitBtn').textContent = 'Lưu cập nhật';
      document.getElementById('cancelBtn').style.display = 'inline-block';
      document.getElementById('title').focus();
    }

    function resetForm() {
      document.getElementById('taskForm').reset();
      document.getElementById('editId').value = '';
      document.getElementById('formTitle').textContent = 'Thêm công việc mới';
      document.getElementById('submitBtn').textContent = 'Thêm việc';
      document.getElementById('cancelBtn').style.display = 'none';
    }

    async function loadTasks() {
      try {
        const status = document.getElementById('filterStatus').value;
        const priority = document.getElementById('filterPriority').value;
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        if (priority) params.append('priority', priority);

        const url = params.toString() ? \`\${API}?\${params.toString()}\` : API;
        syncFilterJsonLink(url);

        const res = await fetch(url);
        const result = await res.json();
        const tasks = Array.isArray(result) ? result : (result.data || result.tasks || []);
        currentTasks = tasks;
        updateStats(tasks);

        const tbody = document.getElementById('taskBody');
        if (!tasks.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="empty">Không có công việc phù hợp trong MongoDB</td></tr>';
          return;
        }

        tbody.innerHTML = tasks.map((t) => {
          const id = t._id || t.id;
          const prio = t.priority || 'medium';
          const st = t.status || 'pending';
          return \`
            <tr>
              <td><strong>\${escapeHtml(t.title)}</strong></td>
              <td>\${escapeHtml(t.description)}</td>
              <td>\${escapeHtml(formatDate(t.dueDate))}</td>
              <td><span class="badge prio-\${escapeHtml(prio)}">\${escapeHtml(prio)}</span></td>
              <td><span class="badge st-\${escapeHtml(st)}">\${escapeHtml(st)}</span></td>
              <td class="row" style="gap: 6px;">
                <button type="button" class="warning" onclick="startEdit('\${id}')">Sửa</button>
                <button type="button" class="success" onclick="toggleStatus('\${id}', '\${escapeHtml(st)}')">Đổi trạng thái</button>
                <button type="button" class="danger" onclick="deleteTask('\${id}')">Xóa</button>
              </td>
            </tr>
          \`;
        }).join('');
      } catch (err) {
        showMessage('Không tải được danh sách công việc: ' + err.message, true);
      }
    }

    document.getElementById('taskForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const editId = document.getElementById('editId').value;
      const dueDateVal = document.getElementById('dueDate').value;
      const payload = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        priority: document.getElementById('priority').value,
        status: document.getElementById('status').value,
      };
      if (dueDateVal) payload.dueDate = dueDateVal;

      const url = editId ? \`\${API}/\${editId}\` : API;
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        showMessage(data.message || 'Thao tác thất bại', true);
        return;
      }

      resetForm();
      showMessage(editId ? 'Đã cập nhật công việc trên MongoDB' : 'Đã thêm công việc vào MongoDB');
      loadTasks();
    });

    async function toggleStatus(id, currentStatus) {
      const nextStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      const res = await fetch(\`\${API}/\${id}\`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        showMessage('Đã cập nhật trạng thái -> ' + nextStatus);
        loadTasks();
      } else {
        showMessage('Cập nhật trạng thái thất bại', true);
      }
    }

    async function deleteTask(id) {
      const res = await fetch(\`\${API}/\${id}\`, { method: 'DELETE' });
      if (res.ok) {
        showMessage('Đã xóa công việc');
        loadTasks();
      } else {
        showMessage('Xóa công việc thất bại', true);
      }
    }

    loadTasks();
  </script>
</body>
</html>`);
};

// Trang giao diện quản lý công việc chính
app.get('/', renderManagePage);
app.get('/manage', renderManagePage);

// Thông tin tổng quan API dạng JSON
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RESTful API Quản lý công việc hằng ngày (QuanlyCV)',
    endpoints: {
      listAndFilter: 'GET /api/tasks (?status=completed&priority=high)',
      detail: 'GET /api/tasks/:id',
      create: 'POST /api/tasks',
      update: 'PUT /api/tasks/:id',
      remove: 'DELETE /api/tasks/:id',
    },
  });
});

// Routes API liên kết MongoDB
app.use('/api/tasks', taskRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy endpoint',
  });
});

// Xử lý lỗi chung
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'JSON body không hợp lệ',
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ nội bộ',
    error: err.message,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Ứng dụng Quản lý công việc đang chạy tại http://localhost:${PORT}`);
});
