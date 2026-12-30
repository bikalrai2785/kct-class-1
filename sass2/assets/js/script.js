const header = document.querySelector("header");

header.addEventListener("click", (e) => {
  console.log(e.target);

  const navlinks = document.querySelector(".nav-links");
  const hamburgerMenu = document.querySelector(".hamburger-menu");

  if (e.target.classList.contains("fa-bars")) {
    navlinks.style.display = "flex";
    hamburgerMenu.style.display = "none";
  }

  if (e.target.classList.contains("fa-x")) {
    navlinks.style.display = "none";
    hamburgerMenu.style.display = "block";
  }
});
