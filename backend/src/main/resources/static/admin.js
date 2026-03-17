const API = (path) => `/api${path}`;

function el(id){return document.getElementById(id)}

async function loadOrders(){
  const ordersList = el('ordersList');
  showLoadingSpinner(ordersList);
  const res = await fetch(API('/admin/orders'));
  removeLoadingSpinner(ordersList);
  if (!res.ok) {
    console.error('Failed to load orders:', res.status);
    el('ordersList').innerHTML = '<p>Failed to load orders</p>';
    return;
  }
  const list = await res.json();
  if (!Array.isArray(list)) {
    console.error('Orders response is not an array:', list);
    el('ordersList').innerHTML = '<p>Invalid orders data</p>';
    return;
  }
  const out = list.map(o=>`
    <div class="order-item">
      <div><strong>Order #${o.id}</strong> — ₹${o.totalPrice}</div>
      <div class="small">User: ${o.user?.email || o.user?.name || 'N/A'} • ${o.waterType?.name || 'N/A'} • ${o.deliveryDate} • ${o.slot}</div>
      <div style="margin-top:8px">
        <select data-id="${o.id}" class="status-select">
          ${['Placed','Confirmed','Out for Delivery','Delivered','Cancelled'].map(s=>`<option ${s===o.status? 'selected':''}>${s}</option>`).join('')}
        </select>
        <button data-id="${o.id}" class="update-btn">Update</button>
      </div>
    </div>`).join('');
  el('ordersList').innerHTML = out;
  document.querySelectorAll('.update-btn').forEach(b=>b.onclick = async ()=>{
    const id = b.getAttribute('data-id');
    const sel = document.querySelector(`select[data-id='${id}']`);
    const status = sel.value;
    showLoadingSpinner(b.parentElement);
    const r = await fetch(API(`/admin/orders/${id}/status`),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});
    removeLoadingSpinner(b.parentElement);
    if (r.ok) {
      showNotification('Order updated successfully');
      loadOrders();
    } else {
      showNotification('Failed to update order', 'error');
    }
  });
}

async function loadWaterTypes(){
  const waterTypesContainer = el('waterTypes');
  showLoadingSpinner(waterTypesContainer);
  const res = await fetch(API('/admin/water-types'));
  removeLoadingSpinner(waterTypesContainer);
  if (!res.ok) {
    console.error('Failed to load water types:', res.status);
    el('waterTypes').innerHTML = '<p>Failed to load water types</p>';
    return;
  }
  const types = await res.json();
  const html = types.map(t=>`
    <div style="margin-bottom:10px">
      <div><strong>${t.name}</strong> — ${t.liters} L — ${t.category}</div>
      <div class="small">Price per L: ₹ <input data-id="${t.id}" class="price-input" value="${t.pricePerLiter}" style="width:100px" /></div>
      <div style="margin-top:6px"><button data-id="${t.id}" class="save-price">Save</button></div>
    </div>
  `).join('');
  el('waterTypes').innerHTML = html;
  document.querySelectorAll('.save-price').forEach(b=>b.onclick = async ()=>{
    const id = b.getAttribute('data-id');
    const input = document.querySelector(`input[data-id='${id}']`);
    const value = Number(input.value);
    showLoadingSpinner(b.parentElement);
    const r = await fetch(API(`/admin/water-types/${id}`),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({pricePerLiter: value})});
    removeLoadingSpinner(b.parentElement);
    if (r.ok) {
      showNotification('Price updated successfully');
      loadWaterTypes();
    } else {
      showNotification('Failed to update price', 'error');
    }
  });
}

async function init(){
  await loadOrders();
  await loadWaterTypes();
}

window.addEventListener('load', init);

// Adding dynamic UI enhancements
function showLoadingSpinner(target) {
  const spinner = document.createElement('div');
  spinner.className = 'spinner';
  spinner.innerHTML = '<div class="loader"></div>';
  target.appendChild(spinner);
}

function removeLoadingSpinner(target) {
  const spinner = target.querySelector('.spinner');
  if (spinner) target.removeChild(spinner);
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Adding CSS for dynamic UI
const style = document.createElement('style');
style.textContent = `
  .spinner {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
  }
  .loader {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #4caf50;
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    z-index: 1000;
  }
  .notification.error {
    background-color: #f44336;
  }
`;
document.head.appendChild(style);

// Adding more dynamic UI enhancements
function addHoverEffects() {
  document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseover', () => {
      button.style.backgroundColor = '#0056b3';
      button.style.color = '#fff';
    });
    button.addEventListener('mouseout', () => {
      button.style.backgroundColor = '';
      button.style.color = '';
    });
  });

  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => {
      input.style.borderColor = '#3498db';
      input.style.boxShadow = '0 0 5px rgba(52, 152, 219, 0.5)';
    });
    input.addEventListener('blur', () => {
      input.style.borderColor = '';
      input.style.boxShadow = '';
    });
  });
}

function addResponsiveDesign() {
  const style = document.createElement('style');
  style.textContent += `
    @media (max-width: 768px) {
      .order-item {
        font-size: 14px;
        padding: 10px;
      }
      .status-select {
        width: 100%;
        margin-top: 5px;
      }
      .update-btn {
        width: 100%;
        margin-top: 5px;
      }
    }
  `;
  document.head.appendChild(style);
}

// Call these functions on page load
window.addEventListener('load', () => {
  addHoverEffects();
  addResponsiveDesign();
});

// Updating CSS for better layout and animations
style.textContent += `
  body {
    font-family: Arial, sans-serif;
    background-color: #f9f9f9;
    margin: 0;
    padding: 0;
  }
  .order-item {
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .order-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
  button {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s, transform 0.2s;
  }
  button:hover {
    background-color: #0056b3;
    transform: scale(1.05);
  }
  input {
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .small {
    color: #666;
    font-size: 12px;
  }
`;
