const API = (path) => `/api${path}`;

function el(id){
  return document.getElementById(id);
}

function renderAuthArea(){
  const a = el('authArea');
  const token = localStorage.getItem('token');

  a.innerHTML = token 
  ? `<button id="logout">Logout</button>`
  : `
    <button id="showLogin">Login</button>
    <button id="showRegister">Register</button>
  `;

  if(token){
    el('logout').onclick = ()=>{
      localStorage.removeItem('token');
      location.reload();
    }
  }else{
    if(el('showLogin')) el('showLogin').onclick = showLogin;
    if(el('showRegister')) el('showRegister').onclick = showRegister;
  }
}


function showLogin(){

  const profile = el('profile');
  profile.classList.remove('hidden');

  profile.innerHTML = `
    <h3>Login</h3>

    <label>Email
      <input id="li-email" type="email">
    </label>

    <label>Password
      <input id="li-pass" type="password">
    </label>

    <button id="li-do">Login</button>
  `;

  el('li-do').onclick = async ()=>{

    const email = el('li-email').value;
    const password = el('li-pass').value;

    if(!email || !password){
      showMsg("Enter email and password","error");
      return;
    }

    const res = await fetch(API('/auth/login'),{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({email,password})
    });

    const j = await res.json();

    if(res.ok){
      localStorage.setItem('token', j.token);
      location.reload();
    }else{
      showMsg(j.error || "Login Failed","error");
    }
  }
}



function showRegister(){

  const profile = el('profile');
  profile.classList.remove('hidden');

  profile.innerHTML = `
    <h3>Register</h3>

    <label>Name
      <input id="r-name" required>
    </label>

    <label>Email
      <input id="r-email" type="email" required>
    </label>

    <label>Phone
      <input id="r-phone" maxlength="10" required>
    </label>

    <label>Address
      <input id="r-address" required>
    </label>

    <label>Password
      <input id="r-pass" type="password" required>
    </label>

    <button id="r-do">Register</button>
  `;


  el('r-do').onclick = async ()=>{

    const name = el('r-name').value;
    const email = el('r-email').value;
    const phone = el('r-phone').value;
    const address = el('r-address').value;
    const password = el('r-pass').value;

    // email validation
    if(!/^\S+@\S+\.\S+$/.test(email)){
      showMsg("Invalid Email Format","error");
      el('r-email').focus();
      return;
    }

    // phone validation
    if(!/^\d{10}$/.test(phone)){
      showMsg("Mobile number must be 10 digits","error");
      el('r-phone').focus();
      return;
    }

    const body = {name,email,phone,address,password};

    const res = await fetch(API('/auth/register'),{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(body)
    });

    const j = await res.json();

    if(res.ok){
      localStorage.setItem('token', j.token);
      location.reload();
    }else{
      showMsg(j.error || "Registration Failed","error");
    }
  }
}



async function loadOrderUI(){

  const token = localStorage.getItem('token');
  if(!token) return;

  const of = el('orderForm');
  of.classList.remove('hidden');

  const typesRes = await fetch(API('/orders/types'));
  const types = await typesRes.json();

  let options = types.map(t => 
    `<option value="${t.id}" data-lit="${t.liters}" data-price="${t.pricePerLiter}" data-cat="${t.category}">
      ${t.name} — ${t.category} — ₹${t.pricePerLiter}/L
    </option>`
  ).join('');

  of.innerHTML = `
    <h3>Place Order</h3>

    <label>Water Type
      <select id="wt">${options}</select>
    </label>

    <label>Liters
      <input id="liters" type="number" value="20">
    </label>

    <label>Delivery Date
      <input id="d-date" type="date">
    </label>

    <label>Slot
      <select id="slot">
        <option>Morning</option>
        <option>Afternoon</option>
        <option>Evening</option>
        <option>Night</option>
      </select>
    </label>

    <div>
      Total ₹ <span id="total">0</span>
    </div>

    <button id="place">Place Order</button>
  `;

  const litersInput = el('liters');
  const totalEl = el('total');
  const wtSelect = el('wt');

  function recalc(){

    const idx = wtSelect.selectedIndex;
    const opt = wtSelect.options[idx];

    let price = Number(opt?.getAttribute('data-price') || 20);
    const liters = Number(litersInput.value || 20);

    totalEl.innerText = (price * liters).toFixed(2);
  }

  wtSelect.onchange = recalc;
  litersInput.oninput = recalc;

  recalc();

  el('place').onclick = async ()=>{

    const waterTypeId = wtSelect.value;
    const liters = litersInput.value;
    const deliveryDate = el('d-date').value;

    if(!deliveryDate){
      showMsg("Select delivery date","error");
      return;
    }

    const body = {
      waterTypeId,
      liters,
      deliveryDate,
      slot:el('slot').value
    };

    const res = await fetch(API('/orders/place'),{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'X-Auth-Token':token
      },
      body:JSON.stringify(body)
    });

    const j = await res.json();

    if(res.ok){
      showMsg("Order placed successfully","success");
      loadMyOrders();
    }else{
      showMsg(j.error || "Order failed","error");
    }

  }

}



async function loadMyOrders(){

  const token = localStorage.getItem('token');
  if(!token) return;

  const res = await fetch(API('/orders/my'),{
    headers:{'X-Auth-Token':token}
  });

  const list = await res.json();

  const container = el('orders');
  container.classList.remove('hidden');

  container.innerHTML = `
    <h3>My Orders</h3>

    <div class="orders-list">

    ${list.map(o=>`
      <div class="order-item">

        <div>
          <strong>Order #${o.id}</strong> — ₹${o.totalPrice}
        </div>

        <div class="muted">
          ${o.waterType?.name || 'N/A'} • ${o.deliveryDate} • ${o.slot} • ${o.status}
        </div>

      </div>
    `).join('')}

    </div>
  `;
}



function showMsg(msg,type="info"){

  let area = document.getElementById("msgArea");

  if(!area){
    area = document.createElement("div");
    area.id="msgArea";
    area.style.position="fixed";
    area.style.top="24px";
    area.style.right="24px";
    area.style.zIndex="9999";
    document.body.appendChild(area);
  }

  area.innerHTML = `<div class="msg ${type}">${msg}</div>`;

  setTimeout(()=>{
    area.innerHTML="";
  },3000);
}



function init(){

  renderAuthArea();
  loadOrderUI();
  loadMyOrders();

}

window.addEventListener("load",init);