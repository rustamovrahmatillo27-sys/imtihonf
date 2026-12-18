// masala-100

// function teglar(str) {
//     let parts = str.split("*");
//     let result = "";
//     for (let i = 0; i < Number(parts[1]); i++) {
//         result += "<" + parts[0] + "></" + parts[0] + ">";
//     }
//     return result;
// }


// console.log(teglar("li*3"));

// --------------------------------------------------------------------

// masala-101

// function toNum(son){
//     let sum = 0;
//     for (let i = 0; i <= son; i++){
//         sum += i;
//     }
//     return sum;
// }

// console.log(toNum(7));


// ------------------------------------------------------------------------------

// masala-102

// function toNum(son, obj){
//     return son <= obj.max && son >= obj.min;
// }

// let obj = { min: 0, max: 5 }

// console.log(toNum(4, obj));


// -------------------------------------------------------------------------------

// masala-103

// function  toNum(son){
//     let = kvd = son * son;
//     kvd = String(kvd);
//     return kvd.endsWith(son)
// }

// console.log(toNum(6));


// ---------------------------------------------------------------------------------

// masala-104

// function toArr(arr){
//     let arr1 = [];
//     for (let i = 0; i < arr.length; i++){
//         arr1[i] = arr[i] += i
//     }
//     return arr1
// }

// console.log(toArr([0, 0, 0, 0, 0]));


// ----------------------------------------------------------------------------------

// masala-105

// function ichimliklar(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] !== "cola" && arr[i] !== "fanta") {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(ichimliklar(["fanta", "cola", "water"]));


// -----------------------------------------------------------------------------------

// masala-106

// function toNum(son){
//     return String(son).length;
// }

// console.log(toNum(1234));


// -----------------------------------------------------------------------------------------

// masala-107

// function toNum(son) {
//     return Number(String(son).split("").sort().reverse().join(""));
// }

// console.log(toNum("001"));   
// console.log(toNum(784));   

// -------------------------------------------------------------------------

// masala-108

// function toNum(son1, son2) {
//     return Math.floor(Math.random() * (son2 - son1 + 1)) + son1;
// }

// console.log(toNum(5, 9)); 

// ----------------------------------------------------------------------------------

// masala-109

// function toNum(son) {
//     let s = String(son);
//     let yigindi = 0;

//     for (let i = 0; i < s.length; i++) {
//         yigindi += Number(s[i]) ** s.length;
//     }

//     return yigindi === son;
// }

// console.log(toNum(153));


// -------------------------------------------------------------------------------------------

// masala-110

function toNum(son) {
    let soni = 0;

    for (let i = 0; i < son.length; i++) {
        if (son[i] >= "A" && son[i] <= "Z") {
            soni++;
        }
    }
    return soni;
}

console.log(toNum("fvLzpxmgXSDrobbgMVrc"));
