const itemNames = [];
const itemPrices = [];

const itemNameInput = document.getElementById("itemName");
const itemPriceInput = document.getElementById("itemPrice");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const itemList = document.getElementById("itemList");
const totalDisplay = document.getElementById("totalDisplay");

function calculateTotal() {
    let total = 0;
    for (let i = 0; i < itemPrices.length; i++) {
        total += itemPrices[i];
    }
    return total;
}

addBtn.addEventListener("click", function () {
    const name = itemNameInput.value.trim();
    const price = parseFloat(itemPriceInput.value);

    if (name === "") {
        alert("please enter an item name");
        return;
    }

    if (isNaN(price) || price <= 0) {
        alert("please enter a valid price");
        return;
    }

    itemNames.push(name);
    itemPrices.push(price);

    const newItem = document.createElement("li");
    newItem.innerHTML = `<span>${name}</span> <span>${price}</span>`;
    itemList.appendChild(newItem);
});