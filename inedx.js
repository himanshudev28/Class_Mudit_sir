let str = "   Hello, World!   ";
let trimmedStr = str.trim();

console.log(trimmedStr);

let n="anshu"
console.log(n.charAt(0));
let index = str.indexOf("World");
console.log(index);

let upperStr = trimmedStr.toUpperCase();
console.log(upperStr);
console.log("aapke");

let y=null
console.log(y);

let message=Symbol("hello")
console.log(typeof(message));

let data=[12,13,14,"anshu",true]
data[2]=33
data.push("singh")
console.log(data);


let day=1;
let dayName ;
switch(day){
    case 1:
        dayName="Monday";
        break;
    case 2:
        dayName="Tuesday";
        break;
    case 3:
        dayName="Wednesday";
        break;
    case 4:
        dayName="Thursday";
        break;
    case 5:
        dayName="Friday";
        break;
    case 6:
        dayName="Saturday";
        break;
    case 7:
        dayName="Sunday";
        break;
    default:
        dayName="Invalid Day";
}

console.log(dayName);
 
 