// 导入模块：移动端菜单 + 社区卡片翻页功能
import { setupMobileMenu } from "./modules/navMenu.js";
import { initPagination } from "./modules/flipPages.js";

document.addEventListener("DOMContentLoaded", () => {
    setupMobileMenu("hamburger-menu", "nav-menu");

    initPagination({
        containerId: "forum-cards-page",
        cardSelector: ".forum-card, .rank-card",
        prevId: "prev-page",
        nextId: "next-page",
        infoId: "page-info",
        cardsPerPage: 9, // 固定为每页 9 张
    });

    // ✅ 强制重启 .logo-big 的动画
    const logo = document.querySelector(".logo-big");
    if (logo) {
        logo.style.animation = "none"; // 先移除动画
        void logo.offsetWidth; // 强制回流
        logo.style.animation =
            "neonVoltageUnstableSlow 15s ease-in-out infinite"; // 重新赋值
    }
});
