function findBestOffer() {
    let priceElements = document.getElementsByClassName('price');
    if (priceElements.length === 0) return;

    let minPrice = parseFloat(priceElements[0].innerText);
    let bestGameName = "";
    let bestGameImg = "";

    for (let i = 0; i < priceElements.length; i++) {
        let currentPrice = parseFloat(priceElements[i].innerText);
        
        if (currentPrice <= minPrice) {
            minPrice = currentPrice;
            
            // 1. جلب اسم اللعبة
            let cardContent = priceElements[i].parentElement;
            bestGameName = cardContent.querySelector('h2').innerText;
            
            // 2. جلب الصورة (بما أنها خلفية CSS في الكارد الأب)
            let mainCard = cardContent.parentElement; // هذا هو الـ div الذي يحمل كلاس bf1, bf2 الخ
            
            // سحب رابط الصورة من الـ Background-image في الـ CSS
            let bgImage = window.getComputedStyle(mainCard).backgroundImage;
            
            // تنظيف الرابط (لأن المتصفح يعطيه بصيغة "url('path')")
            bestGameImg = bgImage.replace('url("', '').replace('")', '').replace("url('", "").replace("')", "");
        }
    }

    // 3. عرض النتيجة والصورة
    document.getElementById('best-offer-text').innerText = " Best offer for now" + bestGameName + " just " + minPrice + "$ !";
    
    let imgElement = document.getElementById('best-offer-img');
    if (bestGameImg && bestGameImg !== "none") {
        imgElement.src = bestGameImg;
        imgElement.style.display = "block"; // إظهار الصورة بعدما كانت مخفية
    }
}

window.onload = findBestOffer;
// مصفوفة السلة
let cart = JSON.parse(localStorage.getItem('myCart')) || [];

function addToCart(name, price) {
    let game = { name: name, price: price };
    cart.push(game); // إضافة اللعبة للمصفوفة
    localStorage.setItem('myCart', JSON.stringify(cart)); // خزنها في المتصفح
    alert("تمت إضافة " + name + " إلى السلة!");
}

// ربط الأزرار بالدالة (يفضل عمل ذلك في الـ HTML مباشرة لكل زر)
// مثال: <a href="javascript:void(0)" onclick="addToCart('Minecraft', 10)">اضف للسلة</a>