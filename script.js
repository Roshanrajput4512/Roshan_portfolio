// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
    });
});

// Hero Animation
const tl = gsap.timeline();

tl.from('.logo', {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
})
    .from('.links a', {
        y: -50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .from('h1', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    }, '-=0.5')
    .from('.subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.cta-group .btn', {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-visual .circle', {
        scale: 0,
        opacity: 0,
        stagger: 0.3,
        duration: 1.5,
        ease: 'elastic.out(1, 0.5)'
    }, '-=1');

// Scroll Animations
const sections = document.querySelectorAll('.reveal');

sections.forEach(section => {
    gsap.fromTo(section,
        {
            y: 100,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        }
    );
});

// Staggered List Animations (Skills, Projects)
gsap.fromTo('.tags span',
    { y: 30, opacity: 0 },
    {
        scrollTrigger: {
            trigger: '#skills',
            start: 'top 80%'
        },
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: 'back.out(1.7)'
    }
);

gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '#projects',
        start: 'top 70%'
    },
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power3.out'
});

// Glitch Effect for Name
const glitchText = document.querySelector('.glitch-text');
if (glitchText) {
    const originalText = glitchText.getAttribute('data-text');

    glitchText.addEventListener('mouseenter', () => {
        let iterations = 0;
        const interval = setInterval(() => {
            glitchText.innerText = originalText
                .split('')
                .map((letter, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return String.fromCharCode(65 + Math.floor(Math.random() * 26));
                })
                .join('');

            if (iterations >= originalText.length) {
                clearInterval(interval);
            }

            iterations += 1 / 3;
        }, 30);
    });
}
