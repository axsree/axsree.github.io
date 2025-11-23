let cart = [];

function addToCart(product) {
    cart.push(product);
    alert(product + " added to cart!");
}

document.getElementById('cartBtn').addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Cart items:\n" + cart.join("\n"));
    }
});