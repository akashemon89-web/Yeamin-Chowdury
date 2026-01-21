// ============================================
// PREMIUM ANALYTICAL LABORATORY PORTFOLIO
// JavaScript Implementation
// ============================================

// DOM Elements
const preloader = document.getElementById('preloader');
const contactPanelBtn = document.getElementById('contactPanelBtn');
const floatingPanel = document.querySelector('.floating-panel');
const backToTopBtn = document.getElementById('backToTopBtn');
const typingText = document.getElementById('typingText');
const particlesContainer = document.getElementById('particles');
const instrumentsGrid = document.querySelector('.instruments-grid');
const copyButtons = document.querySelectorAll('.copy-btn');
const contactForm = document.getElementById('contactForm');
const skillsChart = document.getElementById('skillsChart');

// Instrument Data
const instruments = [
    {
        name: "ICP-MS",
        icon: "fas fa-atom",
        color: "cyan",
        models: [
            "Agilent 7700",
            "Agilent 7850", 
            "Agilent 7900",
            "PerkinElmer NexION 300X"
        ],
        description: "Inductively Coupled Plasma Mass Spectrometry"
    },
    {
        name: "LC-MS/MS",
        icon: "fas fa-vial",
        color: "blue",
        models: [
            "Sciex 5500+",
            "Shimadzu Nexera"
        ],
        description: "Liquid Chromatography Tandem Mass Spectrometry"
    },
    {
        name: "LC-MS/MS",
        icon: "fas fa-flask",
        color: "emerald",
        models: [
            "Agilent 6470 LC/TQ"
        ],
        description: "Liquid Chromatography Tandem Mass Spectrometry"
    },
    {
        name: "LC-MS",
        icon: "fas fa-tint",
        color: "violet",
        models: [
            "Agilent 1290 Infinity II"
        ],
        description: "Liquid Chromatography Mass Spectrometry"
    },
    {
        name: "GC-MS/MS",
        icon: "fas fa-chart-line",
        color: "cyan",
        models: [
            "Agilent 7000E GC/TQ"
        ],
        description: "Gas Chromatography Tandem Mass Spectrometry"
    },
    {
        name: "Ion Chromatography",
        icon: "fas fa-filter",
        color: "blue",
        models: [
            "Metrohm 940",
            "Metrohm 944",
            "Metrohm 945"
        ],
        description: "Ion Exchange Chromatography"
    },
    {
        name: "XRF",
        icon: "fas fa-radiation",
        color: "emerald",
        models: [
            "XOS"
        ],
        description: "X-Ray Fluorescence Spectrometry"
    }
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize preloader
    initializePreloader();
    
    // Initialize typing animation
    initializeTypingAnimation();
    
    // Initialize particles
    initializeParticles();
    
    // Initialize instrument cards
    initializeInstrumentCards();
    
    // Initialize copy buttons
    initializeCopyButtons();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize back to top button
    initializeBackToTop();
    
    // Initialize floating panel
    initializeFloatingPanel();
    
    // Initialize contact form
    initializeContactForm();
    
    // Initialize skills chart
    initializeSkillsChart();
});

// ============================================
// PRELOADER
// ============================================

function initializePreloader() {
    // Simulate loading time
    setTimeout(() => {
        preloader.classList.add('fade-out');
        
        // Remove preloader from DOM after animation completes
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 800);
    }, 2500);
}

// ============================================
// TYPING ANIMATION
// ============================================

function initializeTypingAnimation() {
    const text = "Responsible for Technical Leadership";
    let index = 0;
    let isDeleting = false;
    let speed = 100;
    
    function type() {
        const currentText = text.substring(0, index);
        typingText.textContent = currentText;
        
        if (!isDeleting && index < text.length) {
            // Typing
            index++;
            speed = 100;
        } else if (isDeleting && index > 0) {
            // Deleting
            index--;
            speed = 50;
        }
        
        // Change direction
        if (index === text.length) {
            isDeleting = true;
            speed = 1500; // Pause at end
        } else if (index === 0 && isDeleting) {
            isDeleting = false;
            speed = 500; // Pause at start
        }
        
        setTimeout(type, speed);
    }
    
    // Start typing animation
    setTimeout(type, 1000);
}

// ============================================
// PARTICLES BACKGROUND
// ============================================

function initializeParticles() {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.5 + 0.1;
        
        // Random color from accent palette
        const colors = [
            'rgba(0, 247, 255, 0.8)',
            'rgba(0, 102, 255, 0.8)',
            'rgba(0, 255, 170, 0.8)',
            'rgba(170, 0, 255, 0.8)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            top: ${posY}%;
            left: ${posX}%;
            opacity: ${opacity};
            filter: blur(1px);
            animation: float ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    // Add CSS for float animation if not already defined
    if (!document.querySelector('#particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                }
                25% {
                    transform: translateY(-20px) translateX(10px);
                }
                50% {
                    transform: translateY(-10px) translateX(20px);
                }
                75% {
                    transform: translateY(10px) translateX(-10px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// INSTRUMENT CARDS
// ============================================

function initializeInstrumentCards() {
    instruments.forEach((instrument, index) => {
        const card = document.createElement('div');
        card.classList.add('instrument-card', 'glass-card');
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Determine color class
        let colorClass = '';
        switch(instrument.color) {
            case 'cyan':
                colorClass = 'color-cyan';
                break;
            case 'blue':
                colorClass = 'color-blue';
                break;
            case 'emerald':
                colorClass = 'color-emerald';
                break;
            case 'violet':
                colorClass = 'color-violet';
                break;
        }
        
        // Create models list HTML
        const modelsList = instrument.models.map(model => 
            `<li>${model}</li>`
        ).join('');
        
        card.innerHTML = `
            <div class="instrument-header">
                <div class="instrument-icon ${colorClass}">
                    <i class="${instrument.icon}"></i>
                </div>
                <h3 class="instrument-title">${instrument.name}</h3>
            </div>
            <div class="instrument-models">
                <ul class="model-list">
                    ${modelsList}
                </ul>
            </div>
            <p class="instrument-description">${instrument.description}</p>
            <div class="instrument-status">
                <div class="status-indicator"></div>
                <span class="status-text">Operational</span>
            </div>
        `;
        
        instrumentsGrid.appendChild(card);
    });
    
    // Add CSS for color classes if not already defined
    if (!document.querySelector('#instrument-colors')) {
        const style = document.createElement('style');
        style.id = 'instrument-colors';
        style.textContent = `
            .color-cyan {
                background: linear-gradient(135deg, var(--color-accent-cyan), var(--color-accent-blue)) !important;
            }
            .color-blue {
                background: linear-gradient(135deg, var(--color-accent-blue), var(--color-accent-violet)) !important;
            }
            .color-emerald {
                background: linear-gradient(135deg, var(--color-accent-emerald), var(--color-accent-cyan)) !important;
            }
            .color-violet {
                background: linear-gradient(135deg, var(--color-accent-violet), var(--color-accent-blue)) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// COPY TO CLIPBOARD
// ============================================

function initializeCopyButtons() {
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.getAttribute('data-clipboard');
            
            // Copy to clipboard
            navigator.clipboard.writeText(text).then(() => {
                // Visual feedback
                const originalIcon = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                this.style.color = 'var(--color-accent-emerald)';
                
                // Revert after 2 seconds
                setTimeout(() => {
                    this.innerHTML = originalIcon;
                    this.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
                alert('Failed to copy to clipboard. Please copy manually.');
            });
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    // Create Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all glass cards and section headers
    document.querySelectorAll('.glass-card, .section-header, .leadership-item, .timeline-item').forEach(el => {
        observer.observe(el);
    });
    
    // Add CSS for animation if not already defined
    if (!document.querySelector('#scroll-animations')) {
        const style = document.createElement('style');
        style.id = 'scroll-animations';
        style.textContent = `
            .glass-card,
            .section-header,
            .leadership-item,
            .timeline-item {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.8s ease, transform 0.8s ease;
            }
            
            .glass-card.animate-in,
            .section-header.animate-in,
            .leadership-item.animate-in,
            .timeline-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// BACK TO TOP
// ============================================

function initializeBackToTop() {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'flex'; // Always show in floating panel
        }
    });
}

// ============================================
// FLOATING PANEL
// ============================================

function initializeFloatingPanel() {
    contactPanelBtn.addEventListener('click', () => {
        floatingPanel.classList.toggle('active');
        
        // Change icon based on state
        const icon = contactPanelBtn.querySelector('i');
        if (floatingPanel.classList.contains('active')) {
            icon.classList.remove('fa-flask');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-flask');
        }
    });
    
    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!floatingPanel.contains(e.target) && !contactPanelBtn.contains(e.target)) {
            floatingPanel.classList.remove('active');
            const icon = contactPanelBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-flask');
        }
    });
}

// ============================================
// CONTACT FORM
// ============================================

function initializeContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show a success message
        
        // Simulate API call
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Message sent successfully! I will get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-md);
            background: ${type === 'success' ? 'rgba(0, 255, 170, 0.2)' : 'rgba(255, 50, 50, 0.2)'};
            border: 1px solid ${type === 'success' ? 'var(--color-accent-emerald)' : '#ff3232'};
            color: white;
            font-weight: 500;
            z-index: 1000;
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
}

// ============================================
// SKILLS CHART
// ============================================

function initializeSkillsChart() {
    if (!skillsChart) return;
    
    const ctx = skillsChart.getContext('2d');
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 247, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(0, 247, 255, 0.1)');
    
    // Chart data
    const data = {
        labels: ['ICP-MS', 'LC-MS/MS', 'GC-MS/MS', 'Ion Chromatography', 'XRF', 'Data Analysis', 'Method Development', 'Quality Control'],
        datasets: [{
            label: 'Proficiency Level',
            data: [95, 90, 92, 88, 85, 94, 90, 98],
            backgroundColor: gradient,
            borderColor: 'rgba(0, 247, 255, 1)',
            borderWidth: 2,
            borderRadius: 5,
            fill: true
        }]
    };
    
    // Chart configuration
    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(18, 24, 38, 0.9)',
                    titleColor: 'var(--color-accent-cyan)',
                    bodyColor: 'white',
                    borderColor: 'var(--color-accent-cyan)',
                    borderWidth: 1,
                    cornerRadius: 8
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'var(--color-text-secondary)',
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'var(--color-text-secondary)',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    };
    
    // Create chart
    new Chart(ctx, config);
}

// ============================================
// ADDITIONAL ENHANCEMENTS
// ============================================

// Initialize smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close floating panel if open
            floatingPanel.classList.remove('active');
            const icon = contactPanelBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-flask');
        }
    });
});

// Add mouse move effect for hero section
document.addEventListener('mousemove', (e) => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    hero.style.transform = `translateY(${yAxis}px) translateX(${xAxis}px)`;
});

// Add window resize handler
window.addEventListener('resize', () => {
    // Reinitialize particles on resize
    particlesContainer.innerHTML = '';
    initializeParticles();
});