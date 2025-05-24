const postFormData = async (formEl, endpointUrl, customHeaders = {}) => {
    const formData = new FormData(formEl);

    // 🔍 打印调试信息
    for (let [key, value] of formData.entries()) {
        console.log(`Submitting ${key}: ${value}`);
    }

    try {
        const response = await fetch(endpointUrl, {
            method: 'POST',
            headers: customHeaders,
            body: formData
        });

        const data = await response.json();

        // 🔍 打印响应内容
        console.log("Server response:", data);

        return {
            success: response.ok,
            data,
        };
    } catch (error) {
        console.error("Network/server error:", error);
        return {
            success: false,
            data: { message: 'Network or server error.', error },
        };
    }
};


export { postFormData };