const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const prices={
 diamonds:[["110 алмазов",8.80,"💎"],["341 алмаз",25.85,"💎"],["572 алмаза",42.55,"💎"],["1166 алмазов",84.50,"💎"],["2398 алмазов",168,"💎"],["6160 алмазов",428,"💎"]],
 vouchers:[["Недельный ваучер Lite",4.70,"🎟️"],["Недельный ваучер",16.80,"🎟️"],["Месячный ваучер + Lite в подарок",61.38,"🎁"]],
 levels:[["Уровень 6",3.90,"📦"],["Уровень 10",5.85,"📦"],["Уровень 15",5.85,"📦"],["Уровень 20",5.85,"📦"],["Уровень 25",5.85,"📦"],["Уровень 30",8.80,"🚀"]]
};
let cart=[],activeBank="",verified=null,orderCount=0;
const $=id=>document.getElementById(id),money=n=>n.toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2})+" с.";
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function renderProducts(tab="diamonds"){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 $("products").innerHTML=prices[tab].map(([name,price,emoji],i)=>`<article class="product"><div class="emoji">${emoji}</div><h3>${name}</h3><div class="price">${money(price)}</div><button class="add" data-tab="${tab}" data-index="${i}">＋ Добавить</button></article>`).join("");
}
function renderCart(){
 $("cartCount").textContent=cart.length;$("orderCount").textContent=orderCount;
 $("cartItems").innerHTML=cart.length?cart.map((x,i)=>`<div class="cartline"><span>${x.name}</span><b>${money(x.price)}</b><button class="remove" data-remove="${i}">×</button></div>`).join(""):'<div class="empty">Пока ничего не добавлено</div>';
 $("total").textContent=money(cart.reduce((s,x)=>s+x.price,0));
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>renderProducts(b.dataset.tab));
$("products").onclick=e=>{let b=e.target.closest("[data-index]");if(!b)return;let p=prices[b.dataset.tab][+b.dataset.index];cart.push({name:p[0],price:p[1]});renderCart();b.classList.add("added");b.textContent="✓ Добавлено";toast("Добавлено в корзину")};
$("cartItems").onclick=e=>{let b=e.target.closest("[data-remove]");if(b){cart.splice(+b.dataset.remove,1);renderCart()}};
$("clearCart").onclick=()=>{cart=[];renderCart()};
$("checkUid").onclick=async()=>{
 const uid=$("uid").value.trim();verified=null;$("nickResult").className="hint";$("nickResult").textContent="Проверяем UID…";
 try{let r=await fetch("/api/check-uid",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({uid})});let d=await r.json();if(!r.ok)throw Error(d.error||"Ошибка проверки");verified=d;$("nickResult").className="hint good";$("nickResult").textContent="✓ Игрок: "+d.nickname+" • UID: "+uid;toast("Игрок найден")}
 catch(e){$("nickResult").className="hint bad";$("nickResult").textContent=e.message}
};
$("checkout").onclick=()=>{
 if(!cart.length)return toast("Сначала добавьте товар в корзину");
 if(!verified||verified.uid!==$("uid").value.trim())return toast("Сначала проверьте игровой UID");
 document.getElementById("payment").scrollIntoView({behavior:"smooth"});
};
document.querySelectorAll(".bank").forEach(b=>b.onclick=()=>{
 activeBank=b.dataset.bank;document.querySelectorAll(".bank").forEach(x=>x.classList.toggle("selected",x===b));
 $("bankDetails").classList.remove("hidden");$("bankName").textContent=activeBank;
 // Use official landing pages; configure a bank-provided payment deep link only when supplied by the bank.
 $("bankLink").href=activeBank==="Alif"?"https://alif.tj/":"https://dushanbecity.tj/";
});
$("copyNumber").onclick=async()=>{try{await navigator.clipboard.writeText("+992053640808");toast("Номер скопирован")}catch{toast("Скопируйте номер вручную")}};
$("submitOrder").onclick=async()=>{
 if(!cart.length)return toast("Корзина пуста");
 if(!verified||verified.uid!==$("uid").value.trim())return toast("Проверьте UID");
 if(!activeBank)return toast("Выберите банк");
 const file=$("receipt").files[0];if(!file)return toast("Прикрепите чек");
 if(file.size>5*1024*1024)return toast("Файл больше 5 МБ");
 const fd=new FormData();fd.append("uid",verified.uid);fd.append("nickname",verified.nickname);fd.append("items",JSON.stringify(cart));fd.append("total",cart.reduce((s,x)=>s+x.price,0));fd.append("bank",activeBank);fd.append("telegramUser",tg?.initDataUnsafe?.user?.username||tg?.initDataUnsafe?.user?.id||"web");
 fd.append("receipt",file);
 $("submitOrder").disabled=true;$("submitOrder").textContent="Отправляем…";
 try{const r=await fetch("/api/orders",{method:"POST",body:fd});const d=await r.json();if(!r.ok)throw Error(d.error||"Ошибка");
 $("orderStatus").className="hint good";$("orderStatus").textContent=`Заявка #${d.orderId} отправлена. Статус: ${d.status}. Дождитесь проверки поступления денег.`;
 cart=[];orderCount++;renderCart();$("receipt").value="";toast("Заказ отправлен администратору");
 }catch(e){$("orderStatus").className="hint bad";$("orderStatus").textContent=e.message}
 finally{$("submitOrder").disabled=false;$("submitOrder").textContent="Отправить чек и заказ"}
};
document.querySelectorAll("[data-scroll]").forEach(b=>b.onclick=()=>document.querySelector("."+b.dataset.scroll)?.scrollIntoView({behavior:"smooth"}));
$("profileTop").onclick=()=>document.querySelector(".wallet").scrollIntoView({behavior:"smooth"});
const u=tg?.initDataUnsafe?.user;$("tgName").textContent=u?(u.first_name||u.username||"Пользователь"):"Гость";
renderProducts();renderCart();