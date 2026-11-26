
const links = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

function showPage(name) {
    pages.forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(name).style.display = "block";
}

links.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

showPage("home");
