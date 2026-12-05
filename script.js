const screenWidth = window.innerWidth;

const menuIcon = document.querySelector("#menuIcon");
const menu = document.querySelector("#menu");
const header = document.querySelector("#header");
const heroImg = document.querySelector("#heroImg");
const logoCont = document.querySelector("#logoCont");

console.log(logoCont)

const headerStyles = getComputedStyle(header);
if (
    parseFloat(headerStyles.width) < parseFloat(headerStyles.height) &&
    screenWidth > 800
) {
    header.style.height = "auto";
    heroImg.style.aspectRatio = "16 / 9";
    logoCont.style.height = "72px";
}

const toggleMenu = () => {
    const menuPosition = getComputedStyle(menu);
    const isOpen = menuPosition.left === "0px";

    menu.style.left = isOpen ? "-80%" : "0%";
    document.body.style.overflow = isOpen ? "auto" : "hidden";

    menuIcon.src = isOpen
        ? "assets/menu.png"
        : "assets/cancel.png";
};

console.log(window.innerWidth);
console.log(document.documentElement.clientWidth);