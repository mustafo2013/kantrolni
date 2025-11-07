// const name = prompt("Ismingizni kiriting:");
// const age = prompt("Yoshingizni kiriting:");

// const user = { name: name, age: Number(age) };

// alert(`Salom, ${user.name}! Siz ${user.age} yoshdasiz.`);

// if (user.age >= 18) {
//  alert("Siz kattasiz (balog‘at yoshidasiz).");
// } else {
//  alert("Siz hali kichiksiz (balog‘at yoshiga yetmagansiz).");
// }

// console.log(user);

// const isim = prompt("Ismingizni kiriting:");
// const yosh = prompt("Yoshingizni kiriting:");

// let tablitsa = prompt(`ismingiz ${isim} yoshingiz ${yosh}`)
// if (yosh > 18){
//     alert(`${isim} siz voyaga yetgansiz`)
// }

let name = prompt("ismingizni kiriting");
let yosh = prompt("yoshingizni kiriting");
let manzil = prompt("manzil kiriting");
let id = Math.floor(Math.random() * 1000)


const isim = {
    name: name,
    yosh: yosh,
    manzil: manzil,
    id:id,
}

console.log(isim);
