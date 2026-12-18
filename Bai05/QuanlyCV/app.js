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
  <title>Quản lý công việc hằng ngày</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      max-width: 1040px;
      margin: 28px auto;
      padding: 0 16px;
      background: #f4f6f9;
      color: #1e293b;
    }
    h1 { margin: 0 0 18px; font-size: 26px; }
    .card {
      background: #fff;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
      margin-bottom: 16px;
    }
    .card h3 { margin: 0 0 12px; font-size: 16px; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    input, select, button {
      padding: 9px 12px;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      font-size: 14px;
      background: #fff;
    }
    button {
      cursor: pointer;
      background: #2563eb;
      color: #fff;
      border: none;
      font-weight: 600;
    }
    button:hover { opacity: 0.92; }
    button.secondary { background: #475569; }
    button.danger { background: #dc2626; }
    button.success { background: #16a34a; }
    button.warning { background: #d97706; }
    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    }
    th, td {
      padding: 11px 12px;
      border-bottom: 1px solid #e2e8f0;
      text-align: left;
      vertical-align: middle;
    }
    th { background: #f8fafc; font-weight: 700; }
    .badge {
      display: inline-block;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      background: #e2e8f0;
      color: #0f172a;
    }
    .empty { text-align: center; color: #64748b; padding: 20px; }
    #msg { margin-top: 8px; font-size: 13px; color: #0f766e; min-height: 18px; }
  </style>
</head>
<body>
  <h1>Quản lý công việc hằng ngày</h1>

  <div class="card">
    <h3 id="formTitle">Thêm công việc mới</h3>
    <form id="taskForm" class="row">
      <input type="hidden" id="editId" />
      <input type="text" id="title" placeholder="Tiêu đề công việc *" required style="flex: 2; min-width: 190px;" />
      <input type="text" id="description" placeholder="Mô tả công việc" style="flex: 2; min-width: 180px;" />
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
  </div>

  <div class="card row">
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
    <button type="button" class="secondary" onclick="quickFilter('status', 'completed')">Đã hoàn thành</button>
    <button type="button" class="secondary" onclick="quickFilter('priority', 'high')">Ưu tiên cao</button>
    <button type="button" class="secondary" onclick="clearFilters()">Tất cả</button>
  </div>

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

  <script>
    const API = '/api/tasks';
    let currentTasks = [];

    function showMessage(text, isError = false) {
      const el = document.getElementById('msg');
      el.style.color = isError ? '#dc2626' : '#0f766e';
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
        const res = await fetch(url);
        const result = await res.json();
        const tasks = Array.isArray(result) ? result : (result.data || result.tasks || []);
        currentTasks = tasks;

        const tbody = document.getElementById('taskBody');
        if (!tasks.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="empty">Không có công việc phù hợp trong MongoDB</td></tr>';
          return;
        }

        tbody.innerHTML = tasks.map((t) => {
          const id = t._id || t.id;
          return \`
            <tr>
              <td><strong>\${escapeHtml(t.title)}</strong></td>
              <td>\${escapeHtml(t.description)}</td>
              <td>\${escapeHtml(formatDate(t.dueDate))}</td>
              <td><span class="badge">\${escapeHtml(t.priority || 'medium')}</span></td>
              <td><span class="badge">\${escapeHtml(t.status || 'pending')}</span></td>
              <td class="row" style="gap: 6px;">
                <button type="button" class="warning" onclick="startEdit('\${id}')">Sửa</button>
                <button type="button" class="success" onclick="toggleStatus('\${id}', '\${escapeHtml(t.status)}')">Đổi trạng thái</button>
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