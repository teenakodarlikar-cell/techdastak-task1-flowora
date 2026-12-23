                                 
// Flowora website interactions

document.addEventListener("DOMContentLoaded", () => {
    // Smooth navigation for internal links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (targetId.length > 1) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    console.log("Flowora website loaded successfully!");
});