const icon = document.querySelector(".icon");
const productsDiv = document.querySelector(".products");
const dastebandi = document.querySelector("#dastebandi");
const count= document.querySelector(".count");

const name = document.querySelector("#name");
const onvan = document.querySelector("#onvan");
const adres = document.querySelector("#adres");
const tedad = document.querySelector("#tedad");
const pic = document.querySelector("#pic");
const submit = document.querySelector("#submit");


const products = [
    {id: 1 , title:"کیف کفش ست مردانه", pic:"ست مردانه.jpg" , price: 15000000, category: "men", cont:10 ,  quantity: 0},

    {id:2 , title:"کیف کفش ست زنانه", pic: "ست زنانه.jpg", price:14500000 , category: "woman", cont:8 ,  quantity: 0},

    {id:3 , title:"کیف زنانه", pic: "کیف زنانه  (1).jpg", price:1000000 , category: "woman", cont:5 ,  quantity: 0},

    {id:4 , title:" کفش زنانه", pic: "کفش زنانه  (2).jpg", price:8000000 , category: "woman", cont:7 , quantity: 0},

    {id:5 , title:"کیف مردانه", pic: "man  (2).jpg", price:5000000 , category: "men", cont:8, quantity: 0},

    {id:6 , title:"کفش مردانه ", pic: "کفش ونس مردانه (2).jpg" , price:8000000 , category: "men", cont:9 , quantity: 0},

];

submit.addEventListener('click', (e) => {
     e.preventDefault();

     const category =
        document.querySelector('input[name="category"]:checked').value;

        products.push({
        id: Number(name.value),
        title: onvan.value,
        pic: adres.value,
        price: Number(pic.value),
        category: category,
        cont: Number(tedad.value),
 });

    showProducts(products);
    clear();   

});

function clear (){
    name .value = "";
    onvan.value = "";
    pic.value = "";
    adres.value = "";
    tedad.value = "";
    document.querySelector('input[name="category"]:checked').checked = false;
}
showProducts(products);
 



const expensive = document.querySelector(".expensive");
const chepper = document.querySelector(".chepper");

const productsCopy = [...products];
const productsCopy2 = [...products];

productsCopy.push({id: 7 , title:"کیف کفش ست مردانه", pic:"ست مردانه.jpg" , price: 15000000, category: "men", cont:10 ,  quantity: 0});

const cheeperPruducts = productsCopy.sort((a , b) => a.price - b.price);
console.log(cheeperPruducts);
const expensiverPruducts = productsCopy2.sort((a , b) => b.price - a.price);
console.log(expensiverPruducts);

console.log(productsCopy);
expensive.addEventListener("click", () => {
    showProducts(expensiverPruducts);
});

chepper.addEventListener("click", () => {
    showProducts(cheeperPruducts);
});


function showProducts(list) {
  

    productsDiv.innerHTML = "";

    list.forEach((item) => {
        productsDiv.innerHTML += `
            <div class="card">
                <h3>${item.title}</h3>
                <img src="${item.pic}" width="180">
                <p>قیمت: ${item.price}</p>
                <p>موجودی: ${item.cont}</p>

                <button class="btn">افزودن به سبد خرید</button>
                <div class="counter">
                    <button class="minus">-</button>
                    <span class="quantity">0</span>
                    <button class="plus">+</button>
                </div>
            </div>
        
        `;
    });

}
  showProducts(products);

const btns = document.querySelectorAll(".btn");
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const quantity = document.querySelectorAll(".quantity");
const btnone = document.querySelector(".btnone");
const btntwo = document.querySelector(".btntwo");
const btnall = document.querySelector(".btnall");


let cartCount = 0;

btns.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        count.innerText = cartCount;
    });
});
plusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        quantity[index].innerText++;
    });
});

minusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (quantity[index].innerText > 0) {
            quantity[index].innerText--;
        }
    });
});

btnone.addEventListener("click", () => {
    showProducts(products.filter(item => item.category === "men"));
});
     
btntwo.addEventListener("click", () => {
    showProducts(products.filter(item => item.category === "woman"));

});

btnall.addEventListener("click", () => {
    showProducts(products);

});
