// API 配置
const API_BASE = '/api';

// 显示登录模态框
function showLogin() {
    document.getElementById('loginModal').classList.add('active');
}

// 显示注册模态框
function showRegister() {
    document.getElementById('registerModal').classList.add('active');
}

// 关闭模态框
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// 切换模态框
function switchModal(fromId, toId) {
    closeModal(fromId);
    setTimeout(() => {
        document.getElementById(toId).classList.add('active');
    }, 200);
}

// 点击模态框外部关闭
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}

// 处理登录
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '登录中...';
    btn.disabled = true;
    
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // 保存 token
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('username', data.username);
            
            // 显示成功消息
            showNotification('登录成功！欢迎回来，' + data.username, 'success');
            
            // 关闭模态框
            closeModal('loginModal');
            
            // 更新 UI
            updateAuthUI(true, data.username);
            
            // 清空表单
            event.target.reset();
        } else {
            showNotification(data.message || '登录失败，请检查用户名和密码', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('网络错误，请稍后重试', 'error');
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

// 处理注册
async function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '注册中...';
    btn.disabled = true;
    
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // 保存 token
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('username', data.username);
            
            // 显示成功消息
            showNotification('注册成功！欢迎加入', 'success');
            
            // 关闭模态框
            closeModal('registerModal');
            
            // 更新 UI
            updateAuthUI(true, data.username);
            
            // 清空表单
            event.target.reset();
        } else {
            showNotification(data.message || '注册失败，请稍后重试', 'error');
        }
    } catch (error) {
        console.error('Register error:', error);
        showNotification('网络错误，请稍后重试', 'error');
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

// 处理登出
function handleLogout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('username');
    updateAuthUI(false);
    showNotification('已退出登录', 'success');
}

// 更新认证 UI
function updateAuthUI(isLoggedIn, username = '') {
    const navLinks = document.querySelector('.nav-links');
    
    if (isLoggedIn) {
        navLinks.innerHTML = `
            <a href="#" class="nav-link">欢迎，${username}</a>
            <a href="#features" class="nav-link">功能</a>
            <a href="#docs" class="nav-link">文档</a>
            <button class="btn btn-primary" onclick="handleLogout()">退出</button>
        `;
    } else {
        navLinks.innerHTML = `
            <a href="#" class="nav-link active">首页</a>
            <a href="#features" class="nav-link">功能</a>
            <a href="#docs" class="nav-link">文档</a>
            <a href="#" class="nav-link btn-primary" onclick="showLogin()">开始使用</a>
        `;
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 添加样式
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        background: type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#6A54FF',
        color: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '3000',
        animation: 'slideIn 0.3s ease',
        fontWeight: '500'
    });
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 3 秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 添加动画 keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// 页面加载时检查登录状态
document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('username');
    if (username) {
        updateAuthUI(true, username);
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !this.getAttribute('onclick')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
