/**
* IMPORTS
* Keep track of external modules being used
* */
import { initAccordion } from './modules/accordion.js';

/**
* CONSTANTS
* Define values that don't change e.g. page titles, URLs, etc.
* */
const ACCORDION_SELECTOR = '.accordion'; // 手风琴容器选择器
const PAGE_NAME = 'Site Map';           // 当前页面名称


/**
 * VARIABLES
 * Define values that will change e.g. user inputs, counters, etc.
 * */

let isAccordionInitialized = false;    // 手风琴初始化状态
let activeAccordionItem = null;        // 当前激活的手风琴项

/**
 * FUNCTIONS
 * Group code into functions to make it reusable
 * */

/**
 * 初始化页面功能
 */
function initializePage() {
    try {
        // 初始化手风琴组件
        initAccordion(ACCORDION_SELECTOR);
        isAccordionInitialized = true;
        
        console.log(`${PAGE_NAME} 页面初始化完成`);
    } catch (error) {
        console.error(`初始化错误: ${error.message}`);
    }
}
/**
 * EVENT LISTENERS
 * The code that runs when a user interacts with the page
 * */

//when the page fully loads
window.addEventListener('DOMContentLoaded', () => {
    initializePage();
});
