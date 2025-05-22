


export function setupMobileMenu(toggleButtonId, menuClass) {
    const menu = document.querySelector(`.${menuClass}`);
    const button = document.getElementById(toggleButtonId);

    if (button && menu) {
        button.addEventListener("click", () => {
            menu.classList.toggle("active");
        });
    } else {
        console.warn("Mobile menu setup failed: button or menu not found.");
    }
}
