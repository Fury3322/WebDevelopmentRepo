async function renderCheckout() {
    const summary = document.getElementById('checkout-summary');
    const button = document.getElementById('place-order');

    const cart = getCart();

    if (cart.length === 0) {
        summary.textContent = 'Your cart is empty.';
        button.disabled = true;
        return;
    }

    try {
        const response = await fetch('/api/products');

        if (!response.ok) {
            throw new Error('Unable to load products');
        }

        const products = await response.json();

        let total = 0;
        let html = '';

        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);

            if (product) {
                const subtotal = product.price * item.qty;

                total += subtotal;

                html += `
                    <div class="checkout-row">
                        <span>${product.name} x ${item.qty}</span>
                        <strong>${euro(subtotal)}</strong>
                    </div>
                `;
            }
        });

        html += `
            <div class="checkout-total">
                <span>Total</span>
                <span>${euro(total)}</span>
            </div>
        `;

        summary.innerHTML = html;
        button.disabled = total <= 0;

    } catch (error) {
        summary.textContent = 'Unable to load your order.';
        button.disabled = true;
    }
}

document.getElementById('checkout-form')
    .addEventListener('submit', event => {

        event.preventDefault();

        if (document.getElementById('place-order').disabled) {
            return;
        }

        clearCart();

        document.getElementById('order-message').textContent =
            'Demo order completed successfully!';

        document.getElementById('checkout-summary').textContent =
            'Thank you for choosing BrewLife.';

        document.getElementById('place-order').disabled = true;

        event.target.reset();
    });

renderCheckout();