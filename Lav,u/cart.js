function displayCart() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    let container = document.getElementById('cart-items-container');
    let totalElement = document.getElementById('total-price');
    let total = 0;

    // مسح محتوى الحاوية أولاً
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>سلتك فارغة حالياً..</p>";
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            // إنشاء عنصر HTML لكل لعبة في السلة
            container.innerHTML += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px dashed #444; padding: 5px;">
                    <span>${item.name}</span>
                    <span>${item.price}$</span>
                    <button onclick="removeItem(${index})" style="color: red; background: none; border: none; cursor: pointer;">حذف</button>
                </div>
            `;
        });
    }
    totalElement.innerText = total;
}

// دالة لحذف لعبة واحدة
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    cart.splice(index, 1); // حذف العنصر من المصفوفة
    localStorage.setItem('myCart', JSON.stringify(cart));
    displayCart(); // إعادة عرض السلة
}

// دالة لمسح السلة بالكامل
function clearCart() {
    localStorage.removeItem('myCart');
    displayCart();
}

// تشغيل الدالة عند فتح الصفحة
window.onload = displayCart;