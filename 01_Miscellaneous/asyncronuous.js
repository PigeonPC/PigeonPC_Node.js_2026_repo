/* 

Javascript is a single-threaded, everything runs on a main thread

    potentially blocking operations
    fetch, database calls, network, filesystem, hardware, user input


Solution 1: Callback function
Problem: 
    Callback hell, deeply nested callback functions / pyramid of doom


Solution 2: Promises
States:
    Pending
    Fulfilled (can be rejected or resolved)
Problems: Nesting / pyramid of doom again

Solution 3: Async / Await
    Async await are syntatic sugar and uses promises under the hood

 */

new Promise((resolve, reject) => {
    setTimeout(() => {
        try {
            throw "Oops";
            resolve("Everything went well");
        } catch {
            reject("Something went wrong");
        }
    }, 4000);
})
    .then((data) => console.log(data))
    .catch((errorMessage) => console.log(errorMessage));



function myPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                throw new Error("Something Bad");
                resolve("Something Good")
            } catch (error) {
                reject(error)
            }
        })
    });
}

myPromise()
.then((successMessage) => console.log(successMessage))
.catch((errorMessage) => console.log(errorMessage));
