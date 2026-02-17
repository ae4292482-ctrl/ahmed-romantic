// Fade-in لكل الأقسام عند التمرير
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            section.classList.add('visible');
        }
    });
});

// Parallax للفيديو الخلفية
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const bg = document.getElementById('bgVideo');
    if(bg){
        bg.style.transform = `translateY(${scrollPos * 0.3}px)`;
    }
});
