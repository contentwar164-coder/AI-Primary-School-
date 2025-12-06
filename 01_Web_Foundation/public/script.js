// AI Primary School - Main JavaScript File
console.log("AI Primary School - Loading...");

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log("Page loaded successfully!");
    
    // Check if user is returning visitor
    checkReturningVisitor();
    
    // Initialize animations
    initializeAnimations();
    
    // Set current year in footer
    setCurrentYear();
    
    // Add loading animation
    showLoadingAnimation();
});

// Check if user is returning visitor
function checkReturningVisitor() {
    const lastVisit = localStorage.getItem('lastVisit');
    const currentTime = new Date().getTime();
    
    if (!lastVisit) {
        console.log("Welcome new visitor!");
        localStorage.setItem('lastVisit', currentTime);
    } else {
        const daysSinceLastVisit = Math.floor((currentTime - lastVisit) / (1000 * 60 * 60 * 24));
        console.log(`Welcome back! Last visit was ${daysSinceLastVisit} days ago.`);
        
        if (daysSinceLastVisit > 7) {
            showWelcomeBackMessage();
        }
    }
}

// Show welcome back message
function showWelcomeBackMessage() {
    const message = document.createElement('div');
    message.className = 'welcome-message';
    message.innerHTML = `
        <div class="welcome-content">
            <i class="fas fa-hand-wave"></i>
            <h3>Welcome Back!</h3>
            <p>We've added new lessons since your last visit!</p>
            <button class="btn-close-welcome">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .welcome-message {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #1E88E5, #64B5F6);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.5s ease-out;
        }
        
        .welcome-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .welcome-content i.fa-hand-wave {
            font-size: 2rem;
        }
        
        .welcome-content h3 {
            margin: 0;
            font-size: 1.1rem;
        }
        
        .welcome-content p {
            margin: 5px 0 0;
            font-size: 0.9rem;
            opacity: 0.9;
        }
        
        .btn-close-welcome {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: auto;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Close button functionality
    message.querySelector('.btn-close-welcome').addEventListener('click', function() {
        message.style.animation = 'slideOut 0.5s ease-out forwards';
        setTimeout(() => message.remove(), 500);
    });
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (document.body.contains(message)) {
            message.style.animation = 'slideOut 0.5s ease-out forwards';
            setTimeout(() => message.remove(), 500);
        }
    }, 10000);
}

// Initialize animations
function initializeAnimations() {
    // Add scroll animations to elements
    const animatedElements = document.querySelectorAll('.feature-card, .class-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // Add animation styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .feature-card, .class-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature-card.animated, .class-card.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        .feature-card:nth-child(1).animated { transition-delay: 0.1s; }
        .feature-card:nth-child(2).animated { transition-delay: 0.2s; }
        .feature-card:nth-child(3).animated { transition-delay: 0.3s; }
        .feature-card:nth-child(4).animated { transition-delay: 0.4s; }
        .feature-card:nth-child(5).animated { transition-delay: 0.5s; }
        .feature-card:nth-child(6).animated { transition-delay: 0.6s; }
        
        .class-card:nth-child(1).animated { transition-delay: 0.1s; }
        .class-card:nth-child(2).animated { transition-delay: 0.2s; }
        .class-card:nth-child(3).animated { transition-delay: 0.3s; }
        .class-card:nth-child(4).animated { transition-delay: 0.4s; }
    `;
    document.head.appendChild(animationStyle);
}

// Set current year in footer
function setCurrentYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }
}

// Show loading animation
function showLoadingAnimation() {
    // Remove loading animation after page loads
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
}

// Add loading animation styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #1E88E5, #64B5F6);
        z-index: 9999;
        opacity: 1;
        transition: opacity 0.5s ease;
    }
    
    body::after {
        content: '🎓 AI School';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2.5rem;
        color: white;
        font-weight: bold;
        z-index: 10000;
        opacity: 1;
        transition: opacity 0.5s ease;
        animation: pulse 2s infinite;
    }
    
    body.loaded::before,
    body.loaded::after {
        opacity: 0;
        pointer-events: none;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
`;
document.head.appendChild(loadingStyle);

// Form validation for future forms
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                    
                    // Add error message
                    if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'This field is required';
                        errorMsg.style.color = '#dc3545';
                        errorMsg.style.fontSize = '0.8rem';
                        errorMsg.style.marginTop = '5px';
                        input.parentNode.insertBefore(errorMsg, input.nextSibling);
                    }
                } else {
                    input.classList.remove('error');
                    
                    // Remove error message
                    if (input.nextElementSibling && input.nextElementSibling.classList.contains('error-message')) {
                        input.nextElementSibling.remove();
                    }
                }
            });
            
            if (isValid) {
                alert('Form submitted successfully!');
                form.reset();
            }
        });
    }
}

// Add form styles
const formStyle = document.createElement('style');
formStyle.textContent = `
    input.error {
        border-color: #dc3545 !important;
    }
    
    .error-message {
        animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-5px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(formStyle);

// Export functions for use in other files
window.AISchool = {
    validateForm: validateForm,
    initializeAnimations: initializeAnimations
};

console.log("AI School JavaScript loaded successfully! 🚀");