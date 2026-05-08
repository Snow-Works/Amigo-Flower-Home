const cartItemsContainer = document.getElementById("cart-items");
const grandTotalEl = document.getElementById("grand-total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItemsContainer.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item, index) => {
    const total = item.price * item.quantity;
    grandTotal += total;

    cartItemsContainer.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}"
                        onchange="updateQuantity(${index}, this.value)">
                </td>
                <td>$${total}</td>
                <td>
                    <button onclick="removeItem(${index})">❌</button>
                </td>
            </tr>
        `;
  });

  grandTotalEl.textContent = `$${grandTotal}`;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateQuantity(index, qty) {
  cart[index].quantity = parseInt(qty);
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

renderCart();
