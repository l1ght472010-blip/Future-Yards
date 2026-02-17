// ============ FORM VALIDATION ============

function validateLoginForm() {
    const nameInput = document.querySelector('#login-name');
    const passwordInput = document.querySelector('#login-password');

    if (!nameInput) return true;

    const name = nameInput.value.trim();

    if (name.length < 2) {
        alert('Имя должно содержать минимум 2 символа');
        nameInput.focus();
        return false;
    }

    if (!passwordInput || !passwordInput.value) {
        alert('Введите пароль');
        if (passwordInput) passwordInput.focus();
        return false;
    }

    return true;
}

function validateRecycleForm() {
    const material = document.querySelector('select[name="material"]');
    const weight = document.querySelector('input[name="weight"]');
    
    if (!weight || !material) return true;
    
    const weightValue = parseFloat(weight.value);
    
    if (isNaN(weightValue) || weightValue <= 0) {
        alert('Пожалуйста, введите корректный вес');
        weight.focus();
        return false;
    }
    
    if (weightValue > 1000) {
        alert('Вес не может быть более 1000 кг');
        return false;
    }
    
    return true;
}

function validateBookingForm() {
    const timeInput = document.querySelector('input[name="booking_time"]');
    
    if (!timeInput) return true;
    
    if (!timeInput.value) {
        alert('Пожалуйста, выберите время');
        timeInput.focus();
        return false;
    }
    
    return true;
}

// ============ FORM SUBMISSION HANDLERS ============

document.addEventListener('DOMContentLoaded', function() {
    // Attach form validators
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const formId = form.id || form.action;
            
            if (formId.includes('login')) {
                if (!validateLoginForm()) {
                    e.preventDefault();
                }
            } else if (formId.includes('recycle')) {
                if (!validateRecycleForm()) {
                    e.preventDefault();
                }
            } else if (formId.includes('booking')) {
                if (!validateBookingForm()) {
                    e.preventDefault();
                }
            }
        });
    });
    
    // Add animation to cards on load
    const cards = document.querySelectorAll('.card, .product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
});

// ============ MARKETPLACE INTERACTIONS ============

function buyItem(itemId, itemName, itemPrice) {
    if (confirm(`Вы хотите купить "${itemName}" за ${itemPrice} 🪙?`)) {
        // Form will be submitted via button
        return true;
    }
    return false;
}

// ============ COPY TO CLIPBOARD ============

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Скопировано!');
    });
}

// ============ ANIMATIONS ============

function addRippleEffect(element) {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// ============ NUMBER FORMATTING ============

function formatNumber(num) {
    return new Intl.NumberFormat('ru-RU').format(num);
}

// Update numbers on page
document.addEventListener('DOMContentLoaded', function() {
    const numberElements = document.querySelectorAll('[data-format-number]');
    numberElements.forEach(el => {
        const value = parseInt(el.textContent);
        if (!isNaN(value)) {
            el.textContent = formatNumber(value);
        }
    });
});

// ============ DARK MODE TOGGLE (Optional) ============

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
});

// ============ LIVE STATS UPDATE ============

function updateUserStats() {
    fetch('/api/user_stats')
        .then(response => response.json())
        .then(data => {
            const pointsElement = document.querySelector('[data-stat="points"]');
            const recyclingCountElement = document.querySelector('[data-stat="recycling-count"]');
            const recyclingWeightElement = document.querySelector('[data-stat="recycling-weight"]');
            
            if (pointsElement) pointsElement.textContent = formatNumber(data.points);
            if (recyclingCountElement) recyclingCountElement.textContent = formatNumber(data.recycling_count);
            if (recyclingWeightElement) recyclingWeightElement.textContent = (Math.round(data.recycling_weight * 10) / 10).toLocaleString('ru-RU');
        })
        .catch(error => console.log('Stats update not available'));
}

// Update stats every 5 seconds
setInterval(updateUserStats, 5000);
updateUserStats();

// ============ KEYBOARD SHORTCUTS ============

document.addEventListener('keydown', function(e) {
    // Ctrl+Shift+Esc to logout
    if (e.ctrlKey && e.shiftKey && e.key === 'Escape') {
        if (confirm('Вы хотите выйти?')) {
            window.location.href = '/logout';
        }
    }
});

// ============ SMOOTH SCROLL ============

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ DEBOUNCE HELPER ============

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============ CONFIRM DELETE ============

function confirmAction(message) {
    return confirm(message || 'Вы уверены?');
}

// ============ LOCAL STORAGE HELPERS ============

function saveToLocalStorage(key, value) {
    localStorage.setItem('future_yards_' + key, JSON.stringify(value));
}

function getFromLocalStorage(key) {
    const item = localStorage.getItem('future_yards_' + key);
    return item ? JSON.parse(item) : null;
}

// ============ NOTIFICATION SYSTEM ============

function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// ============ MOBILE MENU ============

function toggleMobileMenu() {
    const menu = document.querySelector('nav');
    if (menu) {
        menu.classList.toggle('active');
    }
}
