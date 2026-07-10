const targets = document.querySelectorAll(
    ".fade-up, .fade-left, .fade-right"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

targets.forEach((target) => {
    observer.observe(target);
});