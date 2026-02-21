const name = document.querySelector("#name");
const price = document.querySelector("#price");
const img = document.querySelector("#img");
const btn = document.querySelector("#btn");
const container = document.querySelector(".container");
// const h2 = document.querySelector("h2");

// btn.addEventListener("click", () => {
//   h2.innerText = "";
// });

//! CRUD

//! CREATE

btn.addEventListener("click", () => {
  const obj = {
    name: name.value,
    price: price.value,
    img: img.value,
    id: Date.now(),
  };
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.push(obj);
  localStorage.setItem("contact", JSON.stringify(data));
  name.value = "";
  price.value = "";
  img.value = "";
  readProduct();
});

//! READ

function readProduct() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.forEach((el) => {
    console.log(el.name);

    let name1 = document.createElement("name");
    let price1 = document.createElement("price");
    let img1 = document.createElement("img");
    let deleit = document.createElement("button");
    let editBtn = document.createElement("button");
    let div = document.createElement("div");
    name1.textContent = el.name;
    price1.textContent = el.price;
    img1.src = el.img;
    editBtn.textContent = "edit";
    deleit.textContent = "delete";

    container.style.display = "flex";
    container.style.gap = "30px";
    img1.style.width = "200px";

    div.style.width = "300px";
    div.style.height = "300px";
    div.style.background = "pink";
    div.style.borderRadius = "10px";
    div.style.textAlign = "center";
    div.style.paddingTop = "30px";
    div.style.boxShadow = "0 0 30px red";
    div.style.display = "flex";
    div.style.flexDirection = "column";

    deleit.style.width = "100px";

    div.append(name1, price1, img1, deleit, editBtn);
    container.append(div);

    deleit.addEventListener("click", () => {
      deleteProduct(el.id);
    });
    editBtn.addEventListener("click", () => {
      editProduct(el.id);
    });
  });
}

function editProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  const el = data.find((item) => item.id === id);
  name.value = el.name;
  img.value = el.img;
  price.value = el.price;
  deleteProduct(el.id);
}

function deleteProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("contact", JSON.stringify(data));
  readProduct();
}
readProduct();

// function deleteProduct(id) {
//   let data = JSON.parse(localStorage.getItem("contact")) || [];
//   data = data.filter((el) => el.id !== id);
//   localStorage.setItem("contact", JSON.stringify(data));
//   readProduct();
// }
