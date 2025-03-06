let date = new Date();

// setInterval(() => {
//     date = new Date();
//     // console.log(formatDate(date));

//     let hours = date.getHours();
//     let minutes = date.getMinutes();
//     let seconds = date.getSeconds();
//     let timeString = `${hours}:${minutes}:${seconds}`;
//     console.log(timeString);
// }, 1000);

function formatDate(date) {
    // date=new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1; // Months are zero-based
    let year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

console.log(formatDate(date));

let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();
let timeString = `${hours}:${minutes}:${seconds}`;
console.log(timeString);


setInterval(()=>{
    date=new Date()
    formatDate(date)
},100)