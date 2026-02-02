// callback version
function fetchDataWithCallback(callback) {
    setTimeout(() => {
        callback("Data from callback");
    }, 2000);
}

// promise version
function fetchDataWithPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data from promise");
        }, 2000);
    });
}

// เรียกแบบ callback
fetchDataWithCallback((result) => {
    console.log("Callback:", result);
});

// เรียกแบบ promise
fetchDataWithPromise()
    .then((data) => console.log("Promise:", data))
    .catch((err) => console.log(err));
