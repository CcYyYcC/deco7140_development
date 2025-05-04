/**
 * IMPORTS
 * Keep track of external modules being used
 * */
import { fetchGetData } from "./modules/getData.js";

/**
 * CONSTANTS
 * Define values that don't change e.g. page titles, URLs, etc.
 * */

/**
 * VARIABLES
 * Define values that will change e.g. user inputs, counters, etc.
 * */

/**
 * FUNCTIONS
 * Group code into functions to make it reusable
 * */

/**
 * EVENT LISTENERS
 * The code that runs when a user interacts with the page
 * */

// when the page fully loads
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("community-list");

    fetchGetData(
        "https://damp-castle-86239-1b70ee448fbd.herokuapp.com/decoapi/community/",
        {
            student_number: "s4881021",
            uqcloud_zone_id: "81844110",
        }
    ).then((data) => {
        if (!data) {
            container.innerHTML =
                '<p class="text-danger">Unable to load community members.</p>';
            return;
        }

        data.forEach((member) => {
            const card = document.createElement("div");
            card.className = "community-card";
            card.innerHTML = `
                <div class="community-name-box">
                    <p class="community-name">${member.name}</p>
                </div>
                <div class="community-message-box">
                    <p class="community-message">${
                        member.message || "No message provided."
                    }</p>
                </div>
            `;
            container.appendChild(card);
        });
    });
});
