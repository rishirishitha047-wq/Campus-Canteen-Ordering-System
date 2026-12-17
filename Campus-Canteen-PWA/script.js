const foods=[
 {id:1,name:"Veg Sandwich",description:"Fresh vegetables with creamy spread",price:45,emoji:"🥪"},
 {id:2,name:"Masala Dosa",description:"Crispy dosa with potato masala",price:60,emoji:"🥞"},
 {id:3,name:"Veg Burger",description:"Tasty burger with fresh toppings",price:55,emoji:"🍔"},
 {id:4,name:"Paneer Roll",description:"Soft roll filled with spicy paneer",price:70,emoji:"🌯"},
 {id:5,name:"Samosa",description:"Crispy snack with potato filling",price:20,emoji:"🥟"},
 {id:6,name:"Fresh Juice",description:"Refreshing seasonal fruit juice",price:35,emoji:"🧃"},
 {id:7,name:"Coffee",description:"Hot and refreshing coffee",price:25,emoji:"☕"},
 {id:8,name:"Veg Fried Rice",description:"Delicious rice with mixed vegetables",price:80,emoji:"🍚"}
];
let cart=JSON.parse(localStorage.getItem("canteenCart")||"[]");
let orders=JSON.parse(localStorage.getItem("canteenOrders")||"[]");
const menu=document.getElementById("menu"),cartItems=document.getElementById("cartItems");
function renderMenu(){menu.innerHTML=foods.map(f=>`<article class="food-card"><div class="food-emoji">${f.emoji}</div><h3>${f.name}</h3><p>${f.description}</p><div class="food-bottom"><span class="price">₹${f.price}</span><button class="add-btn" onclick="addToCart(${f.id})">+ Add</button></div></article>`).join("")}
function saveCart(){localStorage.setItem("canteenCart",JSON.stringify(cart));renderCart()}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Item added to cart")}
function changeQty(id,amount){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=amount;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){if(!cart.length)cartItems.innerHTML='<p class="empty">Your cart is empty. Add something tasty!</p>';else cartItems.innerHTML=cart.map(c=>{const f=foods.find(x=>x.id===c.id);return `<div class="cart-line"><div><span class="cart-line-name">${f.name}</span><small>₹${f.price} × ${c.qty} = ₹${f.price*c.qty}</small></div><div class="qty-controls"><button aria-label="Decrease ${f.name}" onclick="changeQty(${f.id},-1)">−</button><b>${c.qty}</b><button aria-label="Increase ${f.name}" onclick="changeQty(${f.id},1)">+</button></div></div>`}).join("");const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+foods.find(f=>f.id===x.id).price*x.qty,0);document.getElementById("cartCount").textContent=count+" item"+(count===1?"":"s");document.getElementById("total").textContent="₹"+total;document.getElementById("placeOrder").disabled=!cart.length}
function renderOrders(){const el=document.getElementById("orderHistory");if(!orders.length){el.innerHTML='<p class="empty">Your placed orders will appear here.</p>';return}el.innerHTML=orders.slice().reverse().map(o=>`<div class="history-item"><span><b>Order #${o.id}</b><br>${o.items}</span><strong>₹${o.total} · ${o.status}</strong></div>`).join("")}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
document.getElementById("placeOrder").addEventListener("click",()=>{if(!cart.length)return;const total=cart.reduce((s,x)=>s+foods.find(f=>f.id===x.id).price*x.qty,0);const names=cart.map(x=>foods.find(f=>f.id===x.id).name+" × "+x.qty).join(", ");orders.push({id:Date.now().toString().slice(-6),items:names,total,status:"Placed"});localStorage.setItem("canteenOrders",JSON.stringify(orders));cart=[];saveCart();renderOrders();showToast("Order placed successfully!")});
renderMenu();renderCart();renderOrders();
const network=document.getElementById("networkStatus");function updateNetwork(){network.textContent=navigator.onLine?"● You are online":"● Offline mode – cached app is available";network.style.color=navigator.onLine?"#176b45":"#a66b17"}window.addEventListener("online",updateNetwork);window.addEventListener("offline",updateNetwork);updateNetwork();
let installPrompt;const installBtn=document.getElementById("installBtn");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false});installBtn.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.error("Service worker registration failed:",err)))}
