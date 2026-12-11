 
document.addEventListener('DOMContentLoaded', function() {
    const cartButton = document.getElementById('cart');
    const addToCartButtons = document.querySelectorAll('.addCart');
    let cartItemsCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartItemsCount++;
            cartButton.textContent = `Cart(${cartItemsCount})`;

            // For demonstration purposes, you can add more complex cart logic here
            // For a real application, you would likely store items in an array or localStorage
        });
    });
});

let cart = [];

function addToCart(item) {
    cart.push(item);
    alert('Item added to cart!');
}

function showCart() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
    } else {
        alert("  Items in your cart: \n" + cart.join(", \n"));
    }
}