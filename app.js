const products = [
 {id:1,name:"Lave-linge frontal",category:"Lavage",price:299,icon:"🧺"},
 {id:2,name:"Réfrigérateur combiné",category:"Froid",price:499,icon:"🧊"},
 {id:3,name:"Lave-vaisselle 60 cm",category:"Cuisine",price:349,icon:"🍽️"},
 {id:4,name:"Four multifonction",category:"Cuisine",price:279,icon:"♨️"},
 {id:5,name:"Sèche-linge",category:"Lavage",price:389,icon:"👕"},
 {id:6,name:"Congélateur armoire",category:"Froid",price:329,icon:"❄️"},
 {id:7,name:"Micro-ondes",category:"Cuisine",price:89,icon:"🍲"},
 {id:8,name:"Aspirateur",category:"Cuisine",price:119,icon:"🧹"}
];
let cart = [];
const euro = n => n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
const productsEl = document.getElementById("products");
function renderProducts(filter="Tous"){
 productsEl.innerHTML = products.filter(p=>filter==="Tous"||p.category===filter).map(p=>`
 <article class="product"><div class="product-art">${p.icon}</div><div class="product-info">
 <small>${p.category}</small><h3>${p.name}</h3><div class="price">${euro(p.price)}</div>
 <button data-add="${p.id}">Ajouter au panier</button></div></article>`).join("");
}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.getElementById("cartTotal").textContent=euro(cart.reduce((s,p)=>s+p.price*p.qty,0));
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><span>${p.name}<br>${p.qty} × ${euro(p.price)}</span><button data-remove="${p.id}">Retirer</button></div>`).join(""):"<p>Votre panier est vide.</p>";
}
productsEl.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id);const existing=cart.find(x=>x.id===id);existing?existing.qty++:cart.push({...p,qty:1});renderCart();});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.remove);if(!id)return;cart=cart.filter(p=>p.id!==id);renderCart();});
document.getElementById("filters").addEventListener("click",e=>{if(!e.target.dataset.filter)return;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===e.target));renderProducts(e.target.dataset.filter);});
const panel=document.getElementById("cartPanel"),scrim=document.getElementById("scrim");
function toggleCart(open){panel.classList.toggle("open",open);scrim.classList.toggle("show",open);panel.setAttribute("aria-hidden",String(!open));}
document.getElementById("cartToggle").onclick=()=>toggleCart(true);
document.getElementById("cartClose").onclick=()=>toggleCart(false);
scrim.onclick=()=>toggleCart(false);
document.getElementById("checkoutInfo").onclick=()=>alert("La commande réelle est désactivée. Les fournisseurs, les frais de livraison, les conditions légales et le paiement doivent être configurés avant toute vente.");
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
