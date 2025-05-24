/**
 * IMPORTS
 * Keep track of external modules being used
 * */
import { postFormData } from "./modules/postFormData.js";

/**
 * EVENT LISTENERS
 * The code that runs when a user interacts with the page
 * */

//when the page fully loads

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("chat-form");
    const feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        feedback.textContent = "Submitting...";

        const { success, data } = await postFormData(
            form,
            "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/genericchat/",
            {
                student_number: "s4881021",
                uqcloud_zone_id: "81844110",
            }
        
        );

        if (success) {
            feedback.textContent = data.message || "Chat post submitted!";
            form.reset();
        } else {
            feedback.textContent = data.message || "Something went wrong.";
        }
    });
});
