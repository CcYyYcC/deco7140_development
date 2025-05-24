// flip.js 模块：封装分页逻辑

export function initPagination({
    containerId = "forum-cards-page",
    cardSelector = ".forum-card, .rank-card",
    prevId = "prev-page",
    nextId = "next-page",
    infoId = "page-info",
    cardsPerPage = 3
}) {
    // 获取所有分页所需元素
    const container = document.getElementById(containerId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const pageInfo = document.getElementById(infoId);

    // 克隆所有卡片，避免被 innerHTML 清空后失效
    const originalCards = Array.from(document.querySelectorAll(cardSelector));
    const cards = originalCards.map(card => card.cloneNode(true)); // ✅克隆卡片保留

    if (!container || !prevBtn || !nextBtn || !pageInfo || cards.length === 0) {
        console.warn("分页初始化失败：缺少 DOM 元素或卡片为空");
        return;
    }

    let currentPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    // 更新当前分页内容
    function updatePage() {
        container.innerHTML = "";

        const start = (currentPage - 1) * cardsPerPage;
        const end = start + cardsPerPage;
        const visibleCards = cards.slice(start, end);

        visibleCards.forEach(card => container.appendChild(card));

        // 更新按钮状态
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;

        // 更新页码显示
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }

    // 翻页事件绑定
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            updatePage();
        }
    });

    nextBtn.addEventListener("click", () => {
        if (currentPage < totalPages) {
            currentPage++;
            updatePage();
        }
    });

    // 初始显示第一页
    updatePage();
}
