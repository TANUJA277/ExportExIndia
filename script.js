// ExportEx India - Main JavaScript File

// ==========================================
// Navigation Bar - Sticky & Mobile Menu
// ==========================================

// Get navbar elements
const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.getElementById('navbarMenu');

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navbarToggle) {
    navbarToggle.addEventListener('click', () => {
        navbarToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    const navLinks = navbarMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
        }
    });
}

// ==========================================
// Product Modal Functions
// ==========================================

const productData = {
    potato: {
        title: 'Fresh Potatoes - Premium Quality',
        images: ['assets/images/potatoes.png'],
        description: `Our fresh potatoes are sourced from certified farms across India's prime agricultural regions. 
        Each potato is carefully selected, graded, and packed to meet international quality standards.`,
        specifications: {
            'Export Grade': 'Table Grade A',
            'Varieties Available': 'Multiple varieties based on season and demand',
            'Size Range': 'Medium to Large (50-80mm)',
            'Color': 'Natural brown/red skin',
            'Quality': 'Export Quality - Free from damage, disease, and foreign matter'
        },
        packaging: [
            {
                type: '10 KG Pack',
                description: 'Mesh bags or carton boxes, ideal for retail distribution'
            },
            {
                type: '25 KG Pack',
                description: 'Standard export packaging in ventilated bags or boxes'
            },
            {
                type: 'Custom Packaging',
                description: 'Available upon request for specific market requirements'
            }
        ],
        standards: [
            'APEDA certified export facility',
            'FSSAI approved processing',
            'Phytosanitary certificate provided',
            'Cold chain maintained throughout',
            'Regular quality testing and monitoring'
        ]
    }
};

function openProductModal(productId) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    const product = productData[productId];

    if (!product || !modal || !modalBody) return;

    // Build modal content
    let html = `
        <div style="text-align: center; margin-bottom: var(--spacing-md);">
            <img src="${product.images[0]}" alt="${product.title}" 
                 style="max-width: 100%; height: auto; border-radius: var(--radius-lg); margin-bottom: var(--spacing-sm);">
            <h2 class="text-primary">${product.title}</h2>
        </div>
        
        <div style="margin-bottom: var(--spacing-md);">
            <h3>Description</h3>
            <p>${product.description}</p>
        </div>
        
        <div style="margin-bottom: var(--spacing-md);">
            <h3>Specifications</h3>
            <table style="width: 100%; border-collapse: collapse;">
    `;

    for (const [key, value] of Object.entries(product.specifications)) {
        html += `
            <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: var(--spacing-xs); font-weight: 600;">${key}</td>
                <td style="padding: var(--spacing-xs);">${value}</td>
            </tr>
        `;
    }

    html += `
            </table>
        </div>
        
        <div style="margin-bottom: var(--spacing-md);">
            <h3>Packaging Options</h3>
            <div class="grid grid-3" style="gap: var(--spacing-sm);">
    `;

    product.packaging.forEach(pack => {
        html += `
            <div class="card">
                <div class="card-body">
                    <h4 style="color: var(--color-primary); margin-bottom: var(--spacing-xs);">${pack.type}</h4>
                    <p style="font-size: 0.9rem; margin: 0;">${pack.description}</p>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
        
        <div style="margin-bottom: var(--spacing-md);">
            <h3>Quality Standards</h3>
            <ul style="list-style: none; padding: 0;">
    `;

    product.standards.forEach(standard => {
        html += `<li style="padding: var(--spacing-xs) 0; display: flex; align-items: center;">
            <span style="color: var(--color-secondary); margin-right: var(--spacing-xs); font-size: 1.2rem;">✓</span>
            ${standard}
        </li>`;
    });

    html += `
            </ul>
        </div>
        
        <div style="text-align: center; padding-top: var(--spacing-md); border-top: 2px solid #e0e0e0;">
            <a href="contact.html" class="btn btn-primary">Request Quote</a>
        </div>
    `;

    modalBody.innerHTML = html;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('productModal');
    if (modal && e.target === modal) {
        closeProductModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// ==========================================
// Contact Form Handler
// ==========================================

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const product = document.getElementById('product').value;
    const message = document.getElementById('message').value;

    // Basic validation
    if (!name || !email || !phone || !message) {
        alert('Please fill in all required fields.');
        return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }

    // In a real application, this would send data to a server
    // For now, we'll just show a success message
    alert(`Thank you, ${name}! Your message has been received. We'll get back to you within 24 hours.`);
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    return false;
}

// ==========================================
// Smooth Scroll for Internal Links
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==========================================
// Fade-in Animation on Scroll (Optional)
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to cards and feature elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.card, .feature-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==========================================
// Initialize on Page Load
// ==========================================

console.log('ExportEx India - Website Loaded Successfully');
