import { fetchGetData } from "./modules/getData.js";
import { postFormData } from "./modules/postFormData.js";

document.addEventListener("DOMContentLoaded", () => {
    // 选择展示所有帖子卡片的容器
    const container = document.getElementById("chat-list");

    // 从服务器获取帖子数据
    fetchGetData(
        "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/genericchat/",
        {
            student_number: "s4881021",
            uqcloud_zone_id: "81844110",
        }
    ).then((data) => {
        // 如果数据获取失败，显示错误信息
        if (!data) {
            container.innerHTML =
                '<p class="text-danger">Unable to load chat posts.</p>';
            return;
        }

        // 遍历每一条帖子数据，构建对应卡片
        data.forEach((post, index) => {
            const card = document.createElement("div");
            card.className = "chat-card";

            // 提取帖子字段，处理缺失情况
            const title = post.chat_post_title || "Untitled";
            const content = post.chat_post_content || "No content.";
            const author = post.person_name || "Anonymous";

            // 构建帖子 HTML：标题、内容、回复列表、评论框
            card.innerHTML = `
                <div class="post-wrapper">
                    <!-- 左侧：发帖人 -->
                    <div class="post-left">${author}</div>

                    <!-- 右侧：帖子内容和评论区域 -->
                    <div class="post-right">
                        <div class="post-message">
                            <!-- 帖子标题（加大加粗） -->
                            <div class="post-title">${title}</div>

                            <!-- 帖子正文内容 -->
                            <div class="post-body">${content}</div>

                            <!-- 回复显示区：成功后会动态插入回复内容 -->
                            <div class="reply-list" id="reply-list-${index}"></div>
                        </div>

                        <!-- 评论输入表单（模拟回复） -->
                        <form class="comment-form" id="comment-form-${index}" aria-label="Reply form for post ${index + 1}">

                            <input
                                type="text"
                                name="comment"
                                placeholder="Write a reply..."
                                required
                                aria-label="reply"
                            />
                            <button type="submit">Reply</button>
                            <div class="comment-feedback" id="comment-feedback-${index}"></div>
                        </form>
                    </div>
                </div>
            `;

            // 获取评论表单和反馈提示区域
            const commentForm = card.querySelector(`#comment-form-${index}`);
            const feedback = card.querySelector(`#comment-feedback-${index}`);

            // 添加事件监听器：用户点击“Reply”时触发
            commentForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                const input = commentForm.querySelector('input[name="comment"]');
                const formData = new FormData();

                // 虽然是“回复”，但实际上仍提交为一条新帖子
                formData.append("person_name", `Reply to ${author}`);
                formData.append("chat_post_title", `[Reply] ${title}`);
                formData.append("chat_post_content", input.value);

                // 向服务器提交数据
                const response = await fetch(
                    "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/genericchat/",
                    {
                        method: "POST",
                        headers: {
                            student_number: "s4881021",
                            uqcloud_zone_id: "81844110",
                        },
                        body: formData,
                    }
                );

                const result = await response.json();

                // 成功后将“回复”内容插入当前帖子下方（前端视觉嵌套）
                if (response.ok) {
                    feedback.textContent = "Reply posted!";
                    const replyList = card.querySelector(`#reply-list-${index}`);
                    const replyItem = document.createElement("div");
                    replyItem.className = "reply-item";
                    replyItem.textContent = `↳ ${input.value}`;
                    replyList.appendChild(replyItem);
                    input.value = "";
                } else {
                    feedback.textContent = "Failed to post reply.";
                }
            });

            // 最后将生成的帖子卡片插入页面
            container.appendChild(card);
        });
    });
});
