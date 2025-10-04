document.addEventListener('DOMContentLoaded', function() {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorFollower.style.left = (e.clientX - 15) + 'px';
            cursorFollower.style.top = (e.clientY - 15) + 'px';
        });

        // Hover effects for cursor
        document.querySelectorAll('a, button, .feature, .benefit, .card, .testimonial').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursorFollower.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            });
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Animate testimonials on scroll
    const observerOptions = {
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.testimonial').forEach(el => {
        observer.observe(el);
    });

    // Existing functions
    function generateIdea() {
        const input = document.getElementById('ai-input').value;
        if (input) {
            document.getElementById('idea-text').textContent = `Based on "${input}", we suggest automating data entry with Zapier and custom APIs.`;
            document.getElementById('ai-output').style.display = 'block';
        }
    }

    function estimateValue() {
        const input = document.getElementById('estimate-input').value;
        if (input) {
            document.getElementById('value-text').textContent = `Estimated value: $50,000 in time savings per year.`;
            document.getElementById('estimate-output').style.display = 'block';
        }
    }

    function generateEmail() {
        document.getElementById('email-output').style.display = 'block';
    }

    function simulateSend() {
        alert('Inquiry sent! (Simulated)');
    }

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Attach functions to window for onclick
    window.generateIdea = generateIdea;
    window.estimateValue = estimateValue;
    window.generateEmail = generateEmail;
    window.simulateSend = simulateSend;
});// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for nav links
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

// Animate testimonials on scroll
function animateOnScroll() {
    const testimonials = document.querySelectorAll('.testimonial');
    const triggerBottom = window.innerHeight / 5 * 4;

    testimonials.forEach(testimonial => {
        const boxTop = testimonial.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            testimonial.classList.add('animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
animateOnScroll(); // Initial check

// AI Workflow Idea Generator
function generateIdea() {
    const input = document.getElementById('ai-input').value.trim();
    const output = document.getElementById('ai-output');

    if (!input) {
        alert('Please describe your challenge first!');
        return;
    }

    // Simulate AI response (in real app, this would call an API)
    const ideas = [
        `Based on "${input}", we suggest automating data entry with Zapier and custom APIs. This could save 20+ hours/week.`,
        `For "${input}", consider using Make.com to integrate your CRM with marketing tools, creating a seamless lead flow.`,
        `Addressing "${input}": A Python script with Selenium could automate repetitive web tasks, reducing manual work by 80%.`,
        `Regarding "${input}", we recommend HubSpot workflows with custom triggers for instant response automation.`
    ];

    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
    document.getElementById('idea-text').textContent = randomIdea;
    output.style.display = 'block';

    // Scroll to output
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// AI Value Estimator
function estimateValue() {
    const input = document.getElementById('estimate-input').value.trim();
    const output = document.getElementById('estimate-output');

    if (!input) {
        alert('Please describe your project first!');
        return;
    }

    // Simulate AI estimation (in real app, this would use ML models)
    const estimates = [
        `Estimated value: $75,000 in annual savings with 95% accuracy reduction.`,
        `Potential ROI: $120,000/year with complete process automation.`,
        `Projected benefits: 200+ hours saved monthly, $50K cost reduction.`,
        `AI Estimate: $90,000 annual value through efficiency gains.`
    ];

    const randomEstimate = estimates[Math.floor(Math.random() * estimates.length)];
    document.getElementById('value-text').textContent = randomEstimate;
    output.style.display = 'block';

    // Scroll to output
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Email Generator
function generateEmail() {
    const output = document.getElementById('email-output');
    const emailContent = `Subject: Follow-up on Your Automation Inquiry

Dear [Client Name],

Thank you for reaching out about your automation needs. We've reviewed your requirements and believe we can significantly streamline your processes.

Our team specializes in custom workflow automation that delivers measurable results. Would you be available for a 15-minute discovery call this week?

Best regards,
Harshavardhan Ramgiri
Founder & CEO
Autoflow Agency
r.harsha0541@gmail.com
+91 8555894143`;

    document.getElementById('email-text').textContent = emailContent;
    output.style.display = 'block';

    // Scroll to output
    output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Simulate Send Inquiry
function simulateSend() {
    alert('Thank you! Your inquiry has been sent successfully. We\'ll be in touch within 24 hours.');
}