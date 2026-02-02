function simulateAsyncOperation(timeout) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (timeout >= 1000) {
                resolve("Success after " + timeout + " ms");
            } else {
                reject("Error: timeout too short (" + timeout + " ms)");
            }
        }, timeout);
    });
}

async function performAsyncTask(timeout) {
    try {
        const result = await simulateAsyncOperation(timeout);
        console.log("Result:", result);
    } catch (error) {
        console.log("Caught error:", error);
    }
}

// เรียกใช้งาน
performAsyncTask(1500);
performAsyncTask(500);
