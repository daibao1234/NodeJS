
const express = require('express');
const { exec } = require('child_process');
const crypto = require('crypto');

const app = express();

const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || '123456';

let totalRequests = 0;
const accessStats = {};
const adminSessions = new Map();
const recentRequests = [];

app.use(express.urlencoded({ extended: false }));

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

function renderLayout(title, content, active = '', admin = false) {
    const links = [
        { path: '/', icon: '⌂', name: 'Tổng quan' },
        { path: '/news', icon: '▤', name: 'Tin tức' },
        { path: '/admin', icon: '♙', name: 'Quản trị' },
        { path: '/stats', icon: '▥', name: 'Thống kê' }
    ];

    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | Access Monitor</title>

        <style>
            @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');

            :root {
                --primary: #6366f1;
                --primary-dark: #4f46e5;
                --background: #f5f6fb;
                --surface: #ffffff;
                --text: #1e293b;
                --muted: #94a3b8;
                --border: #edf0f5;
                --sidebar: #171b35;
            }

            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }

            body {
                font-family: 'Be Vietnam Pro', Arial, sans-serif;
                background: var(--background);
                color: var(--text);
                min-height: 100vh;
            }

            a {
                text-decoration: none;
            }

            .app {
                min-height: 100vh;
            }

            .sidebar {
                width: 250px;
                background: var(--sidebar);
                color: white;
                position: fixed;
                inset: 0 auto 0 0;
                padding: 28px 18px;
                display: flex;
                flex-direction: column;
                z-index: 10;
            }

            .brand {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 0 12px;
                margin-bottom: 42px;
            }

            .brand-icon {
                width: 42px;
                height: 42px;
                border-radius: 13px;
                display: grid;
                place-items: center;
                background: linear-gradient(135deg, #818cf8, #4f46e5);
                font-size: 22px;
                font-weight: 800;
            }

            .brand-name {
                font-size: 17px;
                font-weight: 800;
                letter-spacing: -.5px;
            }

            .brand-sub {
                font-size: 10px;
                color: #9ca3af;
                margin-top: 3px;
                letter-spacing: 1.5px;
            }

            .nav-label {
                color: #747d9c;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 1.5px;
                padding: 0 13px;
                margin-bottom: 13px;
            }

            .nav-list {
                display: flex;
                flex-direction: column;
                gap: 7px;
            }

            .nav-link {
                display: flex;
                align-items: center;
                gap: 13px;
                color: #aab1ca;
                padding: 13px 14px;
                border-radius: 10px;
                font-size: 13px;
                font-weight: 500;
                transition: .2s;
            }

            .nav-link:hover {
                background: #292e50;
                color: white;
            }

            .nav-link.active {
                background: linear-gradient(100deg, #6366f1, #4f46e5);
                color: white;
                box-shadow: 0 5px 15px #4f46e544;
            }

            .nav-icon {
                width: 22px;
                text-align: center;
                font-size: 19px;
            }

            .sidebar-bottom {
                margin-top: auto;
            }

            .system-box {
                background: #242a49;
                padding: 15px;
                border-radius: 12px;
                margin-bottom: 20px;
            }

            .system-title {
                font-size: 11px;
                color: #aab1ca;
                margin-bottom: 12px;
            }

            .system-status {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                font-weight: 600;
            }

            .dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #22c55e;
                box-shadow: 0 0 10px #22c55e;
            }

            .user-profile {
                display: flex;
                align-items: center;
                gap: 11px;
                border-top: 1px solid #303654;
                padding: 20px 5px 0;
            }

            .avatar {
                width: 37px;
                height: 37px;
                background: #373d69;
                border-radius: 11px;
                display: grid;
                place-items: center;
                font-weight: 700;
                color: #c7d2fe;
            }

            .user-name {
                font-size: 12px;
                font-weight: 600;
            }

            .user-role {
                font-size: 10px;
                color: #929bb7;
                margin-top: 3px;
            }

            .main {
                margin-left: 250px;
                min-height: 100vh;
            }

            .topbar {
                height: 75px;
                background: white;
                border-bottom: 1px solid var(--border);
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0 40px;
            }

            .breadcrumb {
                color: #94a3b8;
                font-size: 12px;
            }

            .breadcrumb strong {
                color: #334155;
            }

            .top-right {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .top-date {
                color: #94a3b8;
                font-size: 11px;
            }

            .top-avatar {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                display: grid;
                place-items: center;
                color: #4f46e5;
                background: #eef2ff;
                font-weight: 700;
            }

            .content {
                max-width: 1450px;
                padding: 35px 40px 45px;
                margin: auto;
            }

            .page-heading {
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                gap: 20px;
                margin-bottom: 28px;
            }

            .eyebrow {
                color: var(--primary);
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 2px;
                margin-bottom: 10px;
            }

            h1 {
                font-size: 27px;
                letter-spacing: -.8px;
                font-weight: 800;
                color: #1e293b;
            }

            .subtitle {
                color: #94a3b8;
                font-size: 12px;
                line-height: 1.8;
                margin-top: 8px;
            }

            .btn {
                border: none;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 11px 17px;
                border-radius: 9px;
                font-family: inherit;
                font-size: 11px;
                font-weight: 700;
                cursor: pointer;
                transition: .2s;
            }

            .btn-primary {
                color: white;
                background: var(--primary);
                box-shadow: 0 4px 12px #6366f133;
            }

            .btn-primary:hover {
                background: var(--primary-dark);
                transform: translateY(-1px);
            }

            .btn-danger {
                color: #dc2626;
                background: #fef2f2;
            }

            .btn-danger:hover {
                background: #fee2e2;
            }

            .grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 18px;
                margin-bottom: 22px;
            }

            .stat-card {
                background: white;
                border: 1px solid var(--border);
                border-radius: 15px;
                padding: 22px;
                position: relative;
                overflow: hidden;
                transition: .2s;
            }

            .stat-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 25px #1e293b0a;
            }

            .stat-top {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .stat-icon {
                width: 42px;
                height: 42px;
                border-radius: 12px;
                display: grid;
                place-items: center;
                font-size: 20px;
            }

            .purple {
                background: #f0edff;
                color: #7c3aed;
            }

            .blue {
                background: #eaf3ff;
                color: #2563eb;
            }

            .green {
                background: #e8faf1;
                color: #16a34a;
            }

            .stat-label {
                color: #94a3b8;
                font-size: 11px;
                font-weight: 600;
            }

            .stat-value {
                font-size: 32px;
                font-weight: 800;
                letter-spacing: -1px;
                color: #1e293b;
                overflow-wrap: anywhere;
            }

            .stat-description {
                color: #a1aab9;
                font-size: 10px;
                margin-top: 8px;
            }

            .panel {
                background: white;
                border: 1px solid var(--border);
                border-radius: 15px;
                padding: 24px;
                margin-bottom: 20px;
            }

            .panel-heading {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 12px;
                margin-bottom: 23px;
            }

            .panel-title {
                font-size: 14px;
                font-weight: 800;
                color: #334155;
            }

            .panel-subtitle {
                color: #a1aab9;
                font-size: 10px;
                margin-top: 5px;
            }

            .tag {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 7px 11px;
                border-radius: 20px;
                background: #ecfdf5;
                color: #15803d;
                font-size: 10px;
                font-weight: 700;
            }

            .table-wrap {
                overflow-x: auto;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
                min-width: 500px;
            }

            th {
                color: #94a3b8;
                font-size: 10px;
                font-weight: 700;
                padding: 13px 12px;
                background: #f8fafc;
                border-bottom: 1px solid var(--border);
            }

            td {
                padding: 15px 12px;
                border-bottom: 1px solid #f1f5f9;
                font-size: 11px;
                color: #475569;
            }

            tbody tr:hover {
                background: #fafbff;
            }

            .path-name {
                color: #4f46e5;
                font-weight: 700;
            }

            .number {
                font-weight: 800;
                color: #334155;
            }

            .bar-bg {
                height: 7px;
                background: #eef0f6;
                border-radius: 20px;
                width: 100%;
                min-width: 90px;
                overflow: hidden;
            }

            .bar {
                height: 100%;
                background: linear-gradient(90deg, #818cf8, #4f46e5);
                border-radius: 20px;
            }

            .empty {
                text-align: center;
                color: #94a3b8;
                padding: 35px;
            }

            .welcome {
                position: relative;
                overflow: hidden;
                border-radius: 18px;
                padding: 35px;
                margin-bottom: 24px;
                background: linear-gradient(115deg, #3730a3, #6366f1 65%, #818cf8);
                color: white;
            }

            .welcome h2 {
                font-size: 25px;
                font-weight: 800;
                margin-bottom: 10px;
            }

            .welcome p {
                font-size: 12px;
                color: #e0e7ff;
                line-height: 1.8;
                max-width: 510px;
            }

            .welcome .btn {
                background: white;
                color: #4f46e5;
                margin-top: 20px;
            }

            .welcome-decoration {
                position: absolute;
                width: 230px;
                height: 230px;
                border: 1px solid #ffffff25;
                border-radius: 50%;
                right: -50px;
                top: -80px;
                box-shadow: 0 0 0 35px #ffffff0a, 0 0 0 70px #ffffff08;
            }

            .feature-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 17px;
            }

            .feature-card {
                padding: 23px;
                border: 1px solid var(--border);
                border-radius: 14px;
                background: white;
                transition: .2s;
            }

            .feature-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 25px #1e293b0a;
            }

            .feature-icon {
                width: 43px;
                height: 43px;
                border-radius: 12px;
                display: grid;
                place-items: center;
                font-size: 20px;
                background: #eef2ff;
                color: #6366f1;
                margin-bottom: 16px;
            }

            .feature-card h3 {
                font-size: 13px;
                margin-bottom: 9px;
            }

            .feature-card p {
                color: #94a3b8;
                font-size: 11px;
                line-height: 1.8;
            }

            .news-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 18px;
            }

            .news-card {
                padding: 25px;
                background: white;
                border: 1px solid var(--border);
                border-radius: 15px;
            }

            .news-label {
                display: inline-block;
                padding: 6px 10px;
                background: #eef2ff;
                color: #6366f1;
                border-radius: 6px;
                font-size: 9px;
                font-weight: 700;
                margin-bottom: 16px;
            }

            .news-card h3 {
                font-size: 15px;
                margin-bottom: 11px;
            }

            .news-card p {
                font-size: 11px;
                line-height: 1.9;
                color: #94a3b8;
            }

            .login-container {
                max-width: 460px;
                margin: 40px auto;
            }

            .login-card {
                background: white;
                border: 1px solid var(--border);
                border-radius: 18px;
                padding: 35px;
                box-shadow: 0 15px 40px #1e293b09;
            }

            .login-icon {
                width: 55px;
                height: 55px;
                display: grid;
                place-items: center;
                font-size: 25px;
                border-radius: 15px;
                background: #eef2ff;
                color: #6366f1;
                margin-bottom: 22px;
            }

            .login-card h2 {
                font-size: 22px;
                margin-bottom: 10px;
            }

            .login-card > p {
                font-size: 11px;
                color: #94a3b8;
                line-height: 1.8;
            }

            .login-card input {
                width: 100%;
                padding: 14px;
                border: 1px solid #e2e8f0;
                border-radius: 9px;
                margin: 22px 0 13px;
                font-family: inherit;
                font-size: 12px;
                outline: none;
            }

            .login-card input:focus {
                border-color: #818cf8;
                box-shadow: 0 0 0 3px #eef2ff;
            }

            .login-card button {
                width: 100%;
            }

            .error {
                padding: 12px;
                background: #fef2f2;
                border: 1px solid #fee2e2;
                color: #dc2626 !important;
                border-radius: 9px;
                margin-top: 15px;
                font-size: 11px !important;
            }

            .admin-box {
                display: flex;
                align-items: center;
                gap: 17px;
                padding: 23px;
                border: 1px solid var(--border);
                border-radius: 14px;
                background: white;
                margin-bottom: 20px;
            }

            .admin-avatar {
                width: 55px;
                height: 55px;
                display: grid;
                place-items: center;
                border-radius: 15px;
                background: #eef2ff;
                color: #6366f1;
                font-size: 24px;
            }

            .admin-info h3 {
                font-size: 14px;
                margin-bottom: 6px;
            }

            .admin-info p {
                color: #94a3b8;
                font-size: 10px;
            }

            .footer {
                color: #a1aab9;
                font-size: 10px;
                text-align: center;
                padding: 20px;
            }

            .mobile-menu {
                display: none;
            }

            @media (max-width: 1000px) {
                .sidebar {
                    width: 215px;
                }

                .main {
                    margin-left: 215px;
                }

                .content {
                    padding: 30px 24px;
                }

                .topbar {
                    padding: 0 24px;
                }
            }

            @media (max-width: 720px) {
                .sidebar {
                    position: relative;
                    width: 100%;
                    height: auto;
                    padding: 17px;
                }

                .brand {
                    margin-bottom: 18px;
                }

                .nav-label, .sidebar-bottom {
                    display: none;
                }

                .nav-list {
                    flex-direction: row;
                    flex-wrap: wrap;
                }

                .nav-link {
                    padding: 9px 11px;
                    font-size: 11px;
                }

                .main {
                    margin-left: 0;
                }

                .topbar {
                    height: 58px;
                    padding: 0 18px;
                }

                .content {
                    padding: 25px 16px;
                }

                .grid {
                    grid-template-columns: 1fr;
                }

                .feature-grid, .news-grid {
                    grid-template-columns: 1fr;
                }

                .page-heading {
                    align-items: flex-start;
                    flex-direction: column;
                }

                .welcome {
                    padding: 25px;
                }

                h1 {
                    font-size: 23px;
                }

                .top-date {
                    display: none;
                }
            }
        </style>
    </head>

    <body>
        <div class="app">
            <aside class="sidebar">
                <div class="brand">
                    <div class="brand-icon">A</div>
                    <div>
                        <div class="brand-name">Access Monitor</div>
                        <div class="brand-sub">CONTROL CENTER</div>
                    </div>
                </div>

                <div class="nav-label">MENU CHÍNH</div>

                <nav class="nav-list">
                    ${links.map(link => `
                        <a href="${link.path}" class="nav-link ${active === link.path ? 'active' : ''}">
                            <span class="nav-icon">${link.icon}</span>
                            ${link.name}
                        </a>
                    `).join('')}
                </nav>

                <div class="sidebar-bottom">
                    <div class="system-box">
                        <div class="system-title">TRẠNG THÁI HỆ THỐNG</div>
                        <div class="system-status">
                            <span class="dot"></span>
                            Máy chủ đang hoạt động
                        </div>
                    </div>

                    <div class="user-profile">
                        <div class="avatar">${admin ? 'AD' : 'U'}</div>
                        <div>
                            <div class="user-name">${admin ? 'Administrator' : 'Guest User'}</div>
                            <div class="user-role">${admin ? 'Quản trị viên' : 'Người dùng'}</div>
                        </div>
                    </div>
                </div>
            </aside>

            <div class="main">
                <header class="topbar">
                    <div class="breadcrumb">Access Monitor / <strong>${title}</strong></div>
                    <div class="top-right">
                        <span class="top-date">${new Date().toLocaleDateString('vi-VN')}</span>
                        <div class="top-avatar">${admin ? 'AD' : 'U'}</div>
                    </div>
                </header>

                <div class="content">
                    ${content}
                </div>

                <footer class="footer">
                    © ${new Date().getFullYear()} Access Monitor · Built with Node.js & Express.js
                </footer>
            </div>
        </div>
    </body>
    </html>
    `;
}

function renderLogin(message = '') {
    return renderLayout(
        'Xác thực quản trị',
        `
        <div class="login-container">
            <div class="login-card">
                <div class="login-icon">♙</div>
                <div class="eyebrow">ADMINISTRATOR ACCESS</div>
                <h2>Đăng nhập quản trị</h2>
                <p>Nhập mã xác thực để truy cập khu vực quản trị và xem dữ liệu giám sát hệ thống.</p>

                <form action="/admin" method="POST">
                    <input
                        type="password"
                        name="code"
                        placeholder="Nhập mã truy cập"
                        required
                        autofocus
                    >
                    <button class="btn btn-primary" type="submit">
                        Xác nhận truy cập →
                    </button>
                </form>

                ${message ? `<p class="error">${escapeHtml(message)}</p>` : ''}
            </div>
        </div>
        `,
        '/admin'
    );
}

function getToken(req) {
    const cookies = (req.headers.cookie || '').split(';').map(item => item.trim());
    const cookie = cookies.find(item => item.startsWith('adminToken='));

    return cookie ? cookie.substring('adminToken='.length) : '';
}

function requireAdmin(req, res, next) {
    const token = getToken(req);

    if (!token || !adminSessions.has(token)) {
        return res.status(403).send(renderLogin(
            'Bạn chưa được cấp quyền. Vui lòng đăng nhập để tiếp tục.'
        ));
    }

    next();
}

// Middleware 1: Ghi nhật ký và theo dõi truy cập
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh'
    });

    totalRequests++;

    const path = req.path;
    accessStats[path] = (accessStats[path] || 0) + 1;

    res.on('finish', () => {
        console.log(`[${time}] ${req.method} ${req.originalUrl} - ${res.statusCode}`);

        recentRequests.unshift({
            time,
            method: req.method,
            path,
            status: res.statusCode
        });

        if (recentRequests.length > 20) {
            recentRequests.pop();
        }
    });

    next();
});

// Trang chủ
app.get('/', (req, res) => {
    res.status(200).send(renderLayout(
        'Tổng quan',
        `
        <div class="welcome">
            <div class="welcome-decoration"></div>
            <div class="eyebrow" style="color:#c7d2fe">WELCOME TO ACCESS MONITOR</div>
            <h2>Hệ thống giám sát truy cập</h2>
            <p>Nền tảng theo dõi và quản lý hoạt động truy cập website. Kiểm soát các yêu cầu HTTP, ghi nhận nhật ký và thống kê dữ liệu theo thời gian thực trong phiên hoạt động.</p>
            <a class="btn" href="/admin">Truy cập quản trị →</a>
        </div>

        <div class="page-heading">
            <div>
                <div class="eyebrow">SYSTEM OVERVIEW</div>
                <h1>Tổng quan hệ thống</h1>
                <p class="subtitle">Thông tin hoạt động của máy chủ hiện tại.</p>
            </div>
            <span class="tag"><span class="dot"></span> Server Online</span>
        </div>

        <div class="grid">
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Tổng yêu cầu</span>
                    <div class="stat-icon purple">↗</div>
                </div>
                <div class="stat-value">${totalRequests}</div>
                <div class="stat-description">Số yêu cầu đã nhận</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Đường dẫn</span>
                    <div class="stat-icon blue">⌘</div>
                </div>
                <div class="stat-value">${Object.keys(accessStats).length}</div>
                <div class="stat-description">Số đường dẫn đã truy cập</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Trạng thái</span>
                    <div class="stat-icon green">✓</div>
                </div>
                <div class="stat-value" style="font-size:25px">Online</div>
                <div class="stat-description">Máy chủ đang hoạt động</div>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <div>
                    <div class="panel-title">Các chức năng hệ thống</div>
                    <div class="panel-subtitle">Những chức năng chính của ứng dụng</div>
                </div>
            </div>

            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">▤</div>
                    <h3>Quản lý nội dung</h3>
                    <p>Trang tin tức cung cấp nội dung giới thiệu về công nghệ và hệ thống.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">♙</div>
                    <h3>Xác thực quản trị</h3>
                    <p>Kiểm soát quyền truy cập bằng mã xác thực và phiên đăng nhập.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">▥</div>
                    <h3>Thống kê truy cập</h3>
                    <p>Thống kê tổng yêu cầu và số lượng truy cập theo từng đường dẫn.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">⌁</div>
                    <h3>Giám sát máy chủ</h3>
                    <p>Ghi nhận thời gian, phương thức HTTP, đường dẫn và mã trạng thái.</p>
                </div>
            </div>
        </div>
        `,
        '/'
    ));
});

// Trang tin tức
app.get('/news', (req, res) => {
    res.status(200).send(renderLayout(
        'Tin tức',
        `
        <div class="page-heading">
            <div>
                <div class="eyebrow">NEWS & INFORMATION</div>
                <h1>Tin tức công nghệ</h1>
                <p class="subtitle">Thông tin và kiến thức liên quan đến hệ thống web.</p>
            </div>
        </div>

        <div class="news-grid">
            <article class="news-card">
                <span class="news-label">WEB DEVELOPMENT</span>
                <h3>Tìm hiểu về Express.js</h3>
                <p>Express.js là framework của Node.js hỗ trợ xây dựng ứng dụng web, API và xử lý các yêu cầu HTTP một cách linh hoạt.</p>
            </article>

            <article class="news-card">
                <span class="news-label">SYSTEM MONITORING</span>
                <h3>Vai trò của Middleware</h3>
                <p>Middleware giúp xử lý các yêu cầu trước khi đến Route, hỗ trợ ghi nhật ký, kiểm soát truy cập và thống kê hoạt động.</p>
            </article>

            <article class="news-card">
                <span class="news-label">NETWORK</span>
                <h3>Giao thức HTTP</h3>
                <p>HTTP là giao thức trao đổi dữ liệu giữa trình duyệt và máy chủ. Các mã trạng thái phản ánh kết quả xử lý yêu cầu.</p>
            </article>

            <article class="news-card">
                <span class="news-label">SECURITY</span>
                <h3>Bảo vệ khu vực quản trị</h3>
                <p>Việc xác thực người dùng và kiểm soát phiên đăng nhập giúp hạn chế truy cập trái phép vào các chức năng quan trọng.</p>
            </article>
        </div>
        `,
        '/news'
    ));
});

// Trang quản trị
app.get('/admin', (req, res) => {
    const token = getToken(req);

    if (!token || !adminSessions.has(token)) {
        return res.status(403).send(renderLogin());
    }

    res.status(200).send(renderLayout(
        'Quản trị',
        `
        <div class="page-heading">
            <div>
                <div class="eyebrow">ADMIN CONTROL</div>
                <h1>Khu vực quản trị</h1>
                <p class="subtitle">Quản lý quyền truy cập và theo dõi hoạt động hệ thống.</p>
            </div>
            <span class="tag">✓ Đã xác thực</span>
        </div>

        <div class="admin-box">
            <div class="admin-avatar">♙</div>
            <div class="admin-info">
                <h3>Administrator</h3>
                <p>Phiên đăng nhập quản trị đang hoạt động.</p>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <div>
                    <div class="panel-title">Quyền quản trị</div>
                    <div class="panel-subtitle">Các chức năng được cấp quyền</div>
                </div>
            </div>

            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">▥</div>
                    <h3>Thống kê truy cập</h3>
                    <p>Xem tổng số yêu cầu và dữ liệu truy cập theo từng đường dẫn.</p>
                    <a href="/stats" class="btn btn-primary" style="margin-top:17px">Mở thống kê →</a>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">⌁</div>
                    <h3>Nhật ký hoạt động</h3>
                    <p>Theo dõi các yêu cầu và mã trạng thái được ghi nhận trên máy chủ.</p>
                    <span class="tag" style="margin-top:17px">Đang hoạt động</span>
                </div>
            </div>
        </div>

        <form action="/logout" method="POST">
            <button class="btn btn-danger" type="submit">Đăng xuất khỏi hệ thống</button>
        </form>
        `,
        '/admin',
        true
    ));
});

// Xử lý đăng nhập
app.post('/admin', (req, res) => {
    if (req.body.code !== ADMIN_CODE) {
        return res.status(403).send(renderLogin(
            'Mã truy cập không chính xác. Vui lòng kiểm tra lại.'
        ));
    }

    const token = crypto.randomBytes(32).toString('hex');
    adminSessions.set(token, Date.now());

    res.setHeader(
        'Set-Cookie',
        `adminToken=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600`
    );

    res.redirect(303, '/admin');
});

// Đăng xuất
app.post('/logout', (req, res) => {
    const token = getToken(req);

    if (token) {
        adminSessions.delete(token);
    }

    res.setHeader(
        'Set-Cookie',
        'adminToken=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'
    );

    res.redirect(303, '/');
});

// Middleware bảo vệ trang thống kê
app.get('/stats', requireAdmin, (req, res) => {
    const entries = Object.entries(accessStats)
        .sort((a, b) => b[1] - a[1]);

    const maxCount = Math.max(
        ...entries.map(item => item[1]),
        1
    );

    const rows = entries.map(([path, count], index) => `
        <tr>
            <td>${index + 1}</td>
            <td class="path-name">${escapeHtml(path)}</td>
            <td class="number">${count}</td>
            <td>
                <div class="bar-bg">
                    <div class="bar" style="width:${count / maxCount * 100}%"></div>
                </div>
            </td>
        </tr>
    `).join('');

    const recentRows = recentRequests.slice(0, 10).map(item => `
        <tr>
            <td>${escapeHtml(item.time)}</td>
            <td class="path-name">${escapeHtml(item.path)}</td>
            <td>${escapeHtml(item.method)}</td>
            <td>
                <span class="tag" style="${item.status >= 400 ? 'background:#fef2f2;color:#dc2626' : ''}">
                    ${item.status}
                </span>
            </td>
        </tr>
    `).join('');

    const mostVisited = entries.length ? entries[0][0] : 'Chưa có';

    res.status(200).send(renderLayout(
        'Thống kê',
        `
        <div class="page-heading">
            <div>
                <div class="eyebrow">ANALYTICS DASHBOARD</div>
                <h1>Thống kê truy cập</h1>
                <p class="subtitle">Theo dõi và phân tích hoạt động gửi yêu cầu đến máy chủ.</p>
            </div>
            <span class="tag"><span class="dot"></span> Live Session</span>
        </div>

        <div class="grid">
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Tổng yêu cầu</span>
                    <div class="stat-icon purple">↗</div>
                </div>
                <div class="stat-value">${totalRequests}</div>
                <div class="stat-description">Tổng yêu cầu đã ghi nhận</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Đường dẫn truy cập</span>
                    <div class="stat-icon blue">⌘</div>
                </div>
                <div class="stat-value">${entries.length}</div>
                <div class="stat-description">Số đường dẫn khác nhau</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Truy cập nhiều nhất</span>
                    <div class="stat-icon green">★</div>
                </div>
                <div class="stat-value" style="font-size:25px">${escapeHtml(mostVisited)}</div>
                <div class="stat-description">Đường dẫn có nhiều yêu cầu nhất</div>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <div>
                    <div class="panel-title">Lưu lượng truy cập theo đường dẫn</div>
                    <div class="panel-subtitle">Thống kê số yêu cầu được ghi nhận</div>
                </div>
                <span class="tag">Total: ${totalRequests}</span>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Đường dẫn</th>
                            <th>Số yêu cầu</th>
                            <th>Tỷ lệ tương đối</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows || '<tr><td colspan="4" class="empty">Chưa có dữ liệu truy cập.</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="panel">
            <div class="panel-heading">
                <div>
                    <div class="panel-title">Nhật ký truy cập gần đây</div>
                    <div class="panel-subtitle">10 yêu cầu mới nhất được máy chủ ghi nhận</div>
                </div>
                <span class="tag">Server Logs</span>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Thời gian</th>
                            <th>Đường dẫn</th>
                            <th>Phương thức</th>
                            <th>HTTP</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${recentRows || '<tr><td colspan="4" class="empty">Chưa có nhật ký truy cập.</td></tr>'}
                    </tbody>
                </table>
            </div>
        </div>

        <div style="display:flex;justify-content:flex-end">
            <form action="/logout" method="POST">
                <button class="btn btn-danger" type="submit">Đăng xuất</button>
            </form>
        </div>
        `,
        '/stats',
        true
    ));
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send(renderLayout(
        '404 - Không tìm thấy',
        `
        <div class="login-container">
            <div class="login-card" style="text-align:center">
                <div style="font-size:65px;font-weight:800;color:#6366f1;margin-bottom:15px">404</div>
                <h2>Không tìm thấy trang</h2>
                <p>Đường dẫn bạn yêu cầu không tồn tại hoặc đã được thay đổi.</p>
                <a href="/" class="btn btn-primary" style="margin-top:22px">← Quay về trang chủ</a>
            </div>
        </div>
        `
    ));
});

// Khởi động máy chủ
app.listen(PORT, '0.0.0.0', () => {
    const url = `http://localhost:${PORT}`;

    console.log(`Server dang chay tai cong ${PORT}`);
    console.log(`Website: ${url}`);

    if (process.platform === 'win32' && !process.env.PORT) {
        exec(`start "" "${url}"`);
    }
});
