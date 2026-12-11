document.addEventListener('DOMContentLoaded', function() {
    const cartButton = document.getElementById('cart');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    let cartItemsCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartItemsCount++;
            cartButton.textContent = `Cart (${cartItemsCount})`;

            // For demonstration purposes, you can add more complex cart logic here
            // For a real application, you would likely store items in an array or localStorage
        });
    });
});
