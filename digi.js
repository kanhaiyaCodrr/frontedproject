const icon = document.getElementById("icon");
const cross = document.getElementById("cross");
const navLinks = document.querySelector(".nav-links");

icon.addEventListener("click", () => {
    navLinks.classList.add("active");

    icon.style.display = "none";
    cross.style.display = "block";
});

cross.addEventListener("click", () => {
    navLinks.classList.remove("active");

    cross.style.display = "none";
    icon.style.display = "block";
});
// muje img auto show krana h
const hideimg = document.getElementById("hideimg");
setInterval(() => {
    hideimg.style.display = "block";
}, 4000);
setInterval(() => {
    hideimg.style.display = "none";
}, 8000);

// muje search icon pr koi click ho to smoth tarike se input show ho jaye or dubara click kre to hide ho jaay

const searchIcon = document.getElementById("find-icon");
const searchInput = document.querySelector(".find");

searchIcon.addEventListener("click", () => {
    searchInput.classList.toggle("active");

    if (searchInput.classList.contains("active")) {
        searchInput.focus();
    }
});

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);
        let count = 0;

        const speed = target / 80;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerText =
                    Math.floor(count).toLocaleString();

                requestAnimationFrame(update);

            } else {

                counter.innerText =
                    target.toLocaleString() + "+";
            }
        };

        update();
    });
};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();
            observer.disconnect();

        }
    });

}, { threshold: 0.4 });

observer.observe(document.querySelector(".stats-banner"));


