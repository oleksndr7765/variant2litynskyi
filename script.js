// Розробив: Олександр Літинський, ФЕМП 3-13

// ======= Продукти =======
const DB_PRODUCTS = [
    { id:1, name:"Еспресо", desc:"Класичний міцний кавовий напій.", price:60, img:"https://saba.kiev.ua/wp-content/uploads/2021/10/latteart.jpg" },
    { id:2, name:"Американо", desc:"Еспресо з гарячою водою.", price:70, img:"https://instalacarte.com/media/cache/mobile_image/product/8885/567313/0d99f6976469bc6ff817d8d3a10047b4.jpeg" },
    { id:3, name:"Лате", desc:"Кавовий напій з підігрітим молоком.", price:90, img:"https://smachnonews.24tv.ua/resources/photos/news/202105/1640547.jpg?v=1661262529000&w=1300&h=730&fit=cover&output=webp&q=90" },
    { id:4, name:"Капучино", desc:"Еспресо з молоком і пінкою.", price:85, img:"https://cdn.prod.website-files.com/5f92b98ef775e43402afe27f/632845fd4a30f55ce6011c1d_Polyakovfoto_Simple%20Coffee17803.jpg" },
    { id:5, name:"Мокачино", desc:"Лате з шоколадом.", price:100, img:"https://coffe-mashina.ru/image/catalog/blog/chto_takoe_mokachino.jpg" },
    { id:6, name:"Холодна кава", desc:"Освіжаючий холодний напій зі льодом.", price:95, img:"https://blog.coffeeok.com.ua/wp-content/uploads/2023/12/holodnyj_kofe_s_soboj_iced_coffee_to_go-1.webp" }
];

let cart = JSON.parse(localStorage.getItem("aura_cart")) || [];

// ======= Функції каталогу =======
function renderCatalog(){
    const grid = document.getElementById("catalog");
    if(!grid) return;

    grid.innerHTML = DB_PRODUCTS.map(p => `
        <div class="item-card">
            <div class="item-img" style="background-image:url('${p.img}')"></div>
            <div class="item-body">
                <h4>${p.name}</h4>
                <p style="color:#888; font-size:0.9rem;">${p.desc}</p>
                <div class="item-price">${p.price} грн</div>
                <button class="btn-add-to-cart" onclick="cartLogic.add(${p.id})">Додати до кошика</button>
            </div>
        </div>
    `).join('');
}

// ======= Логіка кошика =======
const cartLogic = {
    add(id){
        const product = DB_PRODUCTS.find(p=>p.id===id);
        cart.push({...product, cartId: Date.now()});
        this.sync();
    },
    remove(cartId){
        cart = cart.filter(i=>i.cartId!==cartId);
        this.sync();
    },
    clear(){
        if(confirm("Очистити кошик?")){
            cart=[];
            this.sync();
        }
    },
    submit(){
        if(cart.length===0){ alert("Кошик порожній!"); return; }
        const total = document.getElementById("total-price").innerText;
        alert(`Дякуємо! Замовлення на суму ${total} грн прийнято Олександром Літинським.`);
        cart=[];
        this.sync();
    },
    sync(){
        localStorage.setItem("aura_cart", JSON.stringify(cart));
        this.updateUI();
    },
    updateUI(){
        const list = document.getElementById("cart-list");
        const total = document.getElementById("total-price");
        if(!list || !total) return;

        if(cart.length===0){
            list.innerHTML=`<p style="text-align:center; opacity:0.3;">Кошик порожній...</p>`;
            total.innerText="0";
            return;
        }

        list.innerHTML = cart.map(i=>`
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; border-bottom:1px solid #222; padding-bottom:5px;">
                <span>${i.name}</span>
                <span><b>${i.price} грн</b>
                <button onclick="cartLogic.remove(${i.cartId})" style="background:none;border:none;color:red;font-size:18px;cursor:pointer;">&times;</button></span>
            </div>
        `).join('');

        total.innerText = cart.reduce((acc,i)=>acc+i.price,0);
    }
};

// ======= Функції відгуків =======
function renderReviews(){
    const container = document.querySelector('.review-cards');
    if(!container) return;

    const visibleCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >=768 ? 2 : 1;

    const visibleReviews = [];
    for(let i=0;i<visibleCount;i++){
        const idx = (currentReviewIndex+i)%REVIEWS.length;
        visibleReviews.push(REVIEWS[idx]);
    }

    container.innerHTML = visibleReviews.map(r=>`
        <div class="review-card">
            <h4>${r.name}</h4>
            <p>${r.text}</p>
        </div>
    `).join('');
}

function nextReview(){
    currentReviewIndex = (currentReviewIndex + 1)%REVIEWS.length;
    renderReviews();
}

function prevReview(){
    currentReviewIndex = (currentReviewIndex - 1 + REVIEWS.length)%REVIEWS.length;
    renderReviews();
}

// ======= Ініціалізація =======
window.addEventListener('load',()=>{
    renderCatalog();
    cartLogic.updateUI();
    renderReviews();

    const nextBtn = document.querySelector('.review-next');
    const prevBtn = document.querySelector('.review-prev');
    if(nextBtn) nextBtn.addEventListener('click',nextReview);
    if(prevBtn) prevBtn.addEventListener('click',prevReview);
});

window.addEventListener('resize', renderReviews);

