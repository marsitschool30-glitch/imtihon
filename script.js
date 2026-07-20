let is = prompt("ismingizni kiriting");
let  family = prompt("familyani kiriting");
let yos = prompt("yoshingizni kiriting");
let id = prompt("ID kartani kiritng");
let davlat = prompt(
  "Qaysi davlatga borishni xohlaysiz?\n\n1. Turkiya\n2. Koreya\n3. Vetnam\n4. Dubay"
);

let belet = document.querySelector('.belet')
let h1 = document.querySelector('.h1')
let malumot = document.querySelector('.malumot')
let ism = document.querySelector('.ism')
let familya = document.querySelector('.familya')
let yosh = document.querySelector('.yosh')
let idkarta =document.querySelector('.idkarta')
let img = document.querySelector('.img')


// ism.textContent = is;



belet.style.width = '700px';
belet.style.height ='900px';
belet.style.borderRadius = '10px';
// belet.style.backgroundColor = 'blue';
belet.style.margin ='auto'
belet.style.marginTop = '200px'
belet.style.display = 'flex'
belet.style.flexDirection = 'column'
belet.style.paddingTop = '100px'
belet.style.textAlign = 'center'
belet.style.boxSizing ='border-box'
belet.style.boxShadow = '5px 5px 5px 5px black'


h1.style.fontSize = '45px'

malumot.style.fontSize = '25px'
malumot.style.fontWeight = '700'
img.style.width = "400px";
img.style.height = "300px";
img.style.margin = 'auto'

ism.innerHTML = `Имя: <b>${is}</b>`;
familya.innerHTML = `Фамилия: <b>${family}</b>`;
yosh.innerHTML = `Возраст: <b>${yos}</b>`;
idkarta.innerHTML = `ID карта: <b>${id}</b>`;


if (davlat.toLowerCase() === "turkiya") {
    img.src = "image.png";
}
else if (davlat.toLowerCase() === "koreya") {
    img.src = "korea.webp"
    
}
else if (davlat.toLowerCase() === "vetnam") {
    img.src = "vetnam.webp"
}
else if (davlat.toLowerCase() === "dubay") {
    img.src = "dubay.webp"
}
else {
    alert("Bunday davlat mavjud emas!");
}
