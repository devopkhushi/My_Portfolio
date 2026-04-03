function startSlider(sliderId) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const images = slider.querySelectorAll("img");
    if (images.length === 0) return;

    let index = 0;

    images.forEach((img, i) => {
        img.classList.toggle("active", i === 0);
    });

    setInterval(() => {
        images[index].classList.remove("active");
        index = (index + 1) % images.length;
        images[index].classList.add("active");
    }, 2500);
}

document.addEventListener("DOMContentLoaded", () => {
    startSlider("slider1");
    startSlider("slider2");
    startSlider("slider3");
    revealOnScroll();
});

function revealOnScroll() {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {

                const parent = entry.target.parentElement;
                const children = parent.querySelectorAll(".reveal");

                children.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add("show");
                    }, index * 150); // delay (150ms)
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    elements.forEach(el => observer.observe(el));
}