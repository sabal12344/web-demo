
const footer = document.querySelector("footer");

footer.innerHTML = `© ${new Date().getFullYear()} हरियो तरकारी पसल | सबै अधिकार सुरक्षित`;



document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e) {

        const href = this.getAttribute("href");

        if (href.startsWith("#")) {

            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }

    });

});


const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 2px 12px rgba(0,0,0,.08)";

    }

});