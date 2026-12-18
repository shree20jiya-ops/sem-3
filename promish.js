const promise1 = new Promise((resolve, reject) => {
    let success = false;
    if(success){
        resolve({
           username: "Aadhya",
           location: "India",
              interest: ["coding", "reading", "traveling"]
        });
    } else {
        reject(new Error("user not fetched"));
    }
}); 
console.log(promise1)

promise1.then((error) => {
    console.log(error.message);
});