let d = document.querySelector(".display");

let btn1 = document.querySelector(".btn1");
btn1.addEventListener("click", () => {
    d.value += btn1.innerText;
});

let btn2 = document.querySelector(".btn2");
btn2.addEventListener("click", () => {
    d.value += btn2.innerText;
});

let btn3 = document.querySelector(".btn3");
btn3.addEventListener("click", () => {
    d.value += btn3.innerText;
});

let btn4 = document.querySelector(".btn4");
btn4.addEventListener("click", () => {
    d.value += btn4.innerText;
});

let btn5 = document.querySelector(".btn5");
btn5.addEventListener("click", () => {
    d.value += btn5.innerText;
});

let btn6 = document.querySelector(".btn6");
btn6.addEventListener("click", () => {
    d.value += btn6.innerText;
});

let btn7 = document.querySelector(".btn7");
btn7.addEventListener("click", () => {
    d.value += btn7.innerText;
});

let btn8 = document.querySelector(".btn8");
btn8.addEventListener("click", () => {
    d.value += btn8.innerText;
});

let btn9 = document.querySelector(".btn9");
btn9.addEventListener("click", () => {
    d.value += btn9.innerText;
});

let btn0 = document.querySelector(".btn0");
btn0.addEventListener("click", () => {
    d.value += btn0.innerText;
});

let btnA = document.querySelector(".btnA");
btnA.addEventListener("click", () => {
    d.value += btnA.innerText;
});

let btnN = document.querySelector(".btnN");
btnN.addEventListener("click", () => {
    d.value += btnN.innerText;
});

let btnm = document.querySelector(".btnm");
btnm.addEventListener("click", () => {
    d.value += btnm.innerText;
});

let btnd = document.querySelector(".btnd");
btnd.addEventListener("click", () => {
    d.value += btnd.innerText;
});

// Change .btn+ to some valid class like .btnPlus in HTML too
let btnPlus = document.querySelector(".btnPlus");
btnPlus.addEventListener("click", () => {
    d.value += btnPlus.innerText;
});

let btnC = document.querySelector(".clear");
btnC.addEventListener("click", () => {
    d.value = "";
});

let btne = document.querySelector(".equal");
btne.addEventListener("click", () => {
    d.value = eval(d.value);
});