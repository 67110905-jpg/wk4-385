function fetchFromServer1() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Server1: OK"), 2000);
    });
}

function fetchFromServer2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject("Server2: ERROR"), 1000);
    });
}

function fetchFromServer3() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Server3: OK"), 3000);
    });
}

// กรณีที่ 1: ใช้ผลลัพธ์จาก server1 ถ้า success
fetchFromServer1()
    .then(res => console.log("Case 1:", res))
    .catch(err => console.log("Case 1 Error:", err));

// กรณีที่ 2: รวมผลลัพธ์ server1, 2, 3 (ถ้าบางอัน error ก็แสดง error)
Promise.allSettled([
    fetchFromServer1(),
    fetchFromServer2(),
    fetchFromServer3()
]).then(results => {
    console.log("\nCase 2 Results:");
    console.log(results);
});
