document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;

    // 1. Theme Toggle (Light <-> Dark Monochrome)
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const applyTheme = (theme) => {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio_theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
    };

    applyTheme(localStorage.getItem('portfolio_theme') || 'light');

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next);
        });
    }

    // 2. Slide-Out Right Menu Drawer
    const slideMenu = document.getElementById('slide-menu');
    const menuOpenBtn = document.getElementById('menu-toggle-btn');
    const menuCloseBtn = document.getElementById('close-menu-btn');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');

    const setMenuOpen = (open) => {
        if (!slideMenu) return;
        slideMenu.classList.toggle('open', open);
        slideMenu.setAttribute('aria-hidden', String(!open));
        if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };

    if (menuOpenBtn) menuOpenBtn.addEventListener('click', () => setMenuOpen(true));
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => setMenuOpen(false));
    if (menuBackdrop) menuBackdrop.addEventListener('click', () => setMenuOpen(false));
    drawerLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

    // 3. Cycling Giant Hero Word (STUDIO -> PARTNERS -> BUILDERS -> ENGINEERS)
    const roleEl = document.getElementById('cycling-role');
    const roles = ['STUDIO', 'PARTNERS', 'BUILDERS', 'ENGINEERS'];
    let roleIdx = 0;

    if (roleEl) {
        setInterval(() => {
            roleEl.classList.add('fading');
            setTimeout(() => {
                roleIdx = (roleIdx + 1) % roles.length;
                roleEl.textContent = roles[roleIdx];
                roleEl.classList.remove('fading');
            }, 280);
        }, 2600);
    }

    // 4. Featured Projects: One-at-a-Time Scroll + Button Showcase (4 Projects)
    const projSection = document.getElementById('projects');
    const projSlides = document.querySelectorAll('.project-slide');
    const projDots = document.querySelectorAll('.proj-dot');
    const projPrev = document.getElementById('proj-prev');
    const projNext = document.getElementById('proj-next');
    let currentProj = 0;

    const setActiveProject = (idx) => {
        if (!projSlides.length) return;
        const clamped = (idx + projSlides.length) % projSlides.length;
        if (clamped === currentProj && projSlides[clamped].classList.contains('active')) return;
        currentProj = clamped;
        projSlides.forEach((s, i) => s.classList.toggle('active', i === currentProj));
        projDots.forEach((d, i) => d.classList.toggle('active', i === currentProj));
    };

    const scrollToProjectStep = (idx) => {
        if (!projSection || window.innerWidth <= 920) {
            setActiveProject(idx);
            return;
        }
        const totalScrollable = projSection.offsetHeight - window.innerHeight;
        if (totalScrollable <= 0) {
            setActiveProject(idx);
            return;
        }
        const targetY = projSection.offsetTop + (idx / projSlides.length) * totalScrollable + 20;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    };

    if (projPrev) {
        projPrev.addEventListener('click', () => scrollToProjectStep((currentProj - 1 + projSlides.length) % projSlides.length));
    }
    if (projNext) {
        projNext.addEventListener('click', () => scrollToProjectStep((currentProj + 1) % projSlides.length));
    }
    projDots.forEach((dot) => {
        dot.addEventListener('click', () => scrollToProjectStep(Number(dot.dataset.index || 0)));
    });

    window.addEventListener('scroll', () => {
        if (!projSection || window.innerWidth <= 920) return;
        const rect = projSection.getBoundingClientRect();
        const totalScrollable = projSection.offsetHeight - window.innerHeight;
        if (rect.top <= 0 && rect.bottom >= window.innerHeight && totalScrollable > 0) {
            const progress = Math.min(0.999, Math.max(0, -rect.top / totalScrollable));
            const step = Math.floor(progress * projSlides.length);
            setActiveProject(step);
        }
    }, { passive: true });

    // 5. Journey Switcher (OUR PROCESS <-> TRACK RECORD)
    const switchTabs = document.querySelectorAll('.switch-tab');
    const journeyPanels = document.querySelectorAll('.journey-panel');

    switchTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.target;
            switchTabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            journeyPanels.forEach((p) => p.classList.remove('active'));

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // 5. Copy Email in Bento Grid with Toast
    const copyBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    const email = 'laxmangaidhankar44@gmail.com';

    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2400);
    };

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(email);
                showToast('Email copied to clipboard');
            } catch {
                showToast(email);
            }
        });
    }

    // 6. Dynamic Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
// Project Inquiry Form

const inquiryForm = document.getElementById('projectInquiry');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const button = inquiryForm.querySelector('.inquiry-submit');
        const buttonText = button.querySelector('span');
        const status = document.getElementById('formStatus');
        const emailInput = inquiryForm.querySelector('[name="email"]');

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            status.textContent = 'Please enter a valid email address.';
            status.className = 'form-status error';
            emailInput.focus();
            return;
        }

        // Prevent duplicate submissions
        if (button.disabled) return;

        const formData = new FormData(inquiryForm);

        // Immediately show success message
        status.textContent = '✓ Your form is submitted. Thank you!';
        status.className = 'form-status success';

        // Reset form immediately
        inquiryForm.reset();

        button.disabled = true;
        buttonText.textContent = 'SENDING...';

        // Send email in the background
        try {
            const response = await fetch(inquiryForm.action, {
                method: 'POST',
                body: JSON.stringify(
                    Object.fromEntries(formData.entries())
                ),
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });

            const result = await response.json();

            if (!response.ok ||
                (result.success !== true && result.success !== 'true')) {
                throw new Error('Email submission failed');
            }

            // Email submission confirmed
            buttonText.textContent = 'SENT ✓';

        } catch (error) {
            console.error('Form submission error:', error);

            // Correct the optimistic message if sending fails
            status.textContent =
                '⚠ Your message could not be sent. Please try again.';
            status.className = 'form-status error';

            buttonText.textContent = 'SEND INQUIRY';

        } finally {
            button.disabled = false;

            if (buttonText.textContent === 'SENDING...') {
                buttonText.textContent = 'SEND INQUIRY';
            }
        }
    });
}
