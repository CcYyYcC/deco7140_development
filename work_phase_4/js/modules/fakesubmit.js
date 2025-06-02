export function initContactForm() {
    const form = document.getElementById("feedback-form");
    const message = document.getElementById("feedback-msg");

    if (!form || !message) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // 阻止页面刷新

        //  清空所有输入字段
        form.reset();

        //  显示提示信息
        message.textContent = "Thank you for your feedback.";
    });
}

