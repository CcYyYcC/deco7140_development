

// 导入模块：移动端菜单 + 社区卡片翻页功能
import { setupMobileMenu } from "./modules/navMenu.js";
import { initPagination } from "./modules/flipPages.js";

document.addEventListener("DOMContentLoaded", () => {
    setupMobileMenu("hamburger-menu", "nav-menu");

    initPagination({
        containerId: "forum-cards-page",
        cardSelector: ".forum-card",
        prevId: "prev-page",
        nextId: "next-page",
        infoId: "page-info",
        cardsPerPage: 9 // 固定为每页 9 张
    });
});