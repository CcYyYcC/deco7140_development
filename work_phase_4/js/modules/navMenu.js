

// 导出函数 setupMobileMenu，用于设置移动端菜单的展开与收起
export function setupMobileMenu(toggleButtonId, menuClass) {
    // 根据传入的类名选择菜单元素
    const menu = document.querySelector(`.${menuClass}`);
    // 根据传入的 ID 选择切换按钮
    const button = document.getElementById(toggleButtonId);

    if (button && menu) {

        button.addEventListener("click", () => {
            // 每次点击时切换菜单的 active 类，用于控制菜单显示与隐藏
            menu.classList.toggle("active");
        });
    } else {
        // 如果找不到按钮或菜单，输出警告信息到控制台，方便调试
        console.warn("Mobile menu setup failed: button or menu not found.");
    }
}