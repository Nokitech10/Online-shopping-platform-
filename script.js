let products = JSON.parse(localStorage.getItem('products')) || [
  { id:1,name:'Classic White T-Shirt',category:'Clothing',size:'M',type:'T-Shirt',color:'White',price:'$12.99',image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80' },
  { id:2,name:'Blue Denim Jeans',category:'Clothing',size:'L',type:'Jeans',color:'Blue',price:'$29.99',image:'https://images.unsplash.com/photo-1535401212122-877c49e4d4b0?auto=format&fit=crop&w=600&q=80' },
  { id:3,name:'Running Sneakers',category:'Shoes',size:'42',type:'Sneakers',color:'Black',price:'$49.99',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
  { id:4,name:'Leather Wallet',category:'Accessories',size:'One Size',type:'Wallet',color:'Brown',price:'$19.50',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80' },
  { id:5,name:'Casual Hoodie',category:'Clothing',size:'XL',type:'Hoodie',color:'Gray',price:'$34.00',image:'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80' },
  { id:6,name:'Sports Watch',category:'Accessories',size:'One Size',type:'Watch',color:'Black',price:'$89.99',image:'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=600&q=80' },
  { id:7,name:'Sunglasses',category:'Accessories',size:'One Size',type:'Sunglasses',color:'Black',price:'$24.99',image:'https://images.unsplash.com/photo-1503104834685-7205e86027ec?auto=format&fit=crop&w=600&q=80' },
  { id:8,name:'Leather Boots',category:'Shoes',size:'43',type:'Boots',color:'Brown',price:'$65.00',image:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=600&q=80' },
  { id:9,name:'Smartphone',category:'Electronics',size:'6.5 inch',type:'Mobile',color:'Black',price:'$199.00',image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80' },
  { id:10,name:'Wireless Headphones',category:'Electronics',size:'One Size',type:'Headphones',color:'White',price:'$89.00',image:'https://images.unsplash.com/photo-1515104560281-3e2eea8d07a4?auto=format&fit=crop&w=600&q=80' }
];

let categories = JSON.parse(localStorage.getItem('categories')) || ['All', 'Clothing', 'Shoes', 'Accessories', 'Electronics'];
let admins = JSON.parse(localStorage.getItem('admins')) || [{ username: 'admin', password: 'admin' }];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let shopName = localStorage.getItem('shopName') || 'NS.Shoppin';
let shopLogo = localStorage.getItem('shopLogo') || '';

const categoryList = document.getElementById('category-list');
const menuToggle = document.getElementById('menu-toggle');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const productsGrid = document.getElementById('products-grid');
const logo = document.getElementById('logo');
const shopLogoImg = document.getElementById('shop-logo');
const shopTitle = document.getElementById('shop-title');

let selectedCategory = 'All';
let currentProduct = null;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function renderProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <div class="price">${product.price}</div>
    <button class="buy-btn" data-product-id="${product.id}">Order / Buy</button>
  `;
  return card;
}

function renderProducts(list) {
  productsGrid.innerHTML = '';
  if (!list.length) {
    productsGrid.innerHTML = '<div class="no-results">No products found for this search/category.</div>';
    return;
  }
  const randomProducts = shuffle(list);
  randomProducts.forEach(product => productsGrid.appendChild(renderProductCard(product)));
}

function setActiveCategory(cat) {
  selectedCategory = cat;
  const allItems = categoryList.querySelectorAll('li');
  allItems.forEach(li => li.classList.toggle('active', li.dataset.category === cat));
  applyFilters();
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const normalized = `${p.name} ${p.size} ${p.type} ${p.color} ${p.category} ${p.price}`.toLowerCase();
    const matchesSearch = !query || normalized.includes(query);
    return matchesCategory && matchesSearch;
  });
  renderProducts(filtered);
}

function renderCategories() {
  categoryList.innerHTML = categories.map(cat => `<li data-category="${cat}">${cat}</li>`).join('');
  categoryList.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      setActiveCategory(li.dataset.category);
      categoryList.classList.remove('show');
    });
  });
  categoryList.firstElementChild.classList.add('active');
}

function updateShopName() {
  logo.textContent = shopName;
  shopTitle.textContent = shopName;
  shopLogoImg.src = shopLogo || 'https://via.placeholder.com/80?text=NS';
}

// Admin functions
function showAdminLogin() {
  document.getElementById('admin-login-modal').style.display = 'block';
}

function hideAdminLogin() {
  document.getElementById('admin-login-modal').style.display = 'none';
}

function loginAdmin(username, password) {
  const admin = admins.find(a => a.username === username && a.password === password);
  if (admin) {
    localStorage.setItem('loggedInAdmin', username);
    hideAdminLogin();
    showAdminDashboard();
  } else {
    alert('Invalid credentials');
  }
}

function showAdminDashboard() {
  document.getElementById('main-content').style.display = 'none';
  document.getElementById('admin-dashboard').style.display = 'block';
  renderAdminTabs();
}

function hideAdminDashboard() {
  document.getElementById('admin-dashboard').style.display = 'none';
  document.getElementById('main-content').style.display = 'block';
  localStorage.removeItem('loggedInAdmin');
}

function renderAdminTabs() {
  renderCategoriesAdmin();
  renderProductsAdmin();
  renderOrdersAdmin();
  renderAdminsAdmin();
}

function renderCategoriesAdmin() {
  const list = document.getElementById('categories-list');
  list.innerHTML = categories.filter(c => c !== 'All').map(cat => `<li>${cat} <button onclick="deleteCategory('${cat}')">Delete</button></li>`).join('');
}

function renderProductsAdmin() {
  const select = document.getElementById('product-category-select');
  select.innerHTML = categories.filter(c => c !== 'All').map(cat => `<option value="${cat}">${cat}</option>`).join('');
  const list = document.getElementById('products-list');
  list.innerHTML = products.map(p => `
    <div class="product-admin-card">
      <img src="${p.image}" alt="${p.name}" style="width:100%; height:100px; object-fit:cover;" />
      <h4>${p.name}</h4>
      <button onclick="deleteProduct(${p.id})">Delete</button>
    </div>
  `).join('');
}

function renderOrdersAdmin() {
  const list = document.getElementById('orders-list');
  list.innerHTML = orders.map((order, index) => `
    <div class="order-card" onclick="toggleOrderDetails(${index})">
      <p>${order.productName} - ${new Date(order.time).toLocaleString()}</p>
      <div class="order-details" style="display:none;">
        <p>Name: ${order.name}</p>
        <p>Email: ${order.email}</p>
        <p>Contact: ${order.contact}</p>
        <p>Address: ${order.address}</p>
        <p>Product: ${order.productName}</p>
        <p>Price: ${order.price}</p>
      </div>
    </div>
  `).join('');
}

function renderAdminsAdmin() {
  const list = document.getElementById('admins-list');
  list.innerHTML = admins.map(admin => `<li>${admin.username} <button onclick="deleteAdmin('${admin.username}')">Delete</button></li>`).join('');
}

function deleteCategory(cat) {
  categories = categories.filter(c => c !== cat);
  products = products.filter(p => p.category !== cat);
  saveData();
  renderCategories();
  renderCategoriesAdmin();
  renderProductsAdmin();
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveData();
  renderProductsAdmin();
  applyFilters();
}

function deleteAdmin(username) {
  if (admins.length > 1) {
    admins = admins.filter(a => a.username !== username);
    saveData();
    renderAdminsAdmin();
  } else {
    alert('Cannot delete the last admin');
  }
}

function toggleOrderDetails(index) {
  const details = document.querySelectorAll('.order-details')[index];
  details.style.display = details.style.display === 'none' ? 'block' : 'none';
}

function saveData() {
  localStorage.setItem('products', JSON.stringify(products));
  localStorage.setItem('categories', JSON.stringify(categories));
  localStorage.setItem('admins', JSON.stringify(admins));
  localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.setItem('shopName', shopName);
  localStorage.setItem('shopLogo', shopLogo);
}

// Customer order functions
function showOrderModal(product) {
  currentProduct = product;
  document.getElementById('order-modal').style.display = 'block';
  document.getElementById('order-summary').innerHTML = `<p>Product: ${product.name}</p><p>Price: ${product.price}</p>`;
}

function hideOrderModal() {
  document.getElementById('order-modal').style.display = 'none';
  document.getElementById('confirm-section').style.display = 'none';
  document.getElementById('order-form').style.display = 'block';
}

function processOrder() {
  const name = document.getElementById('customer-name').value;
  const email = document.getElementById('customer-email').value;
  const contact = document.getElementById('customer-contact').value;
  const address = document.getElementById('customer-address').value;
  document.getElementById('final-summary').innerHTML = `
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>
    <p>Contact: ${contact}</p>
    <p>Address: ${address}</p>
    <p>Product: ${currentProduct.name}</p>
    <p>Price: ${currentProduct.price}</p>
  `;
  document.getElementById('order-form').style.display = 'none';
  document.getElementById('confirm-section').style.display = 'block';
}

function confirmOrder() {
  const order = {
    name: document.getElementById('customer-name').value,
    email: document.getElementById('customer-email').value,
    contact: document.getElementById('customer-contact').value,
    address: document.getElementById('customer-address').value,
    productName: currentProduct.name,
    price: currentProduct.price,
    time: new Date().toISOString()
  };
  orders.push(order);
  saveData();
  hideOrderModal();
  alert('Order confirmed!');
}

function declineOrder() {
  hideOrderModal();
}

// Event listeners
menuToggle.addEventListener('click', () => {
  categoryList.classList.toggle('show');
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.menu')) {
    categoryList.classList.remove('show');
  }
});

searchBtn.addEventListener('click', applyFilters);
searchInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') applyFilters();
});

logo.addEventListener('click', (e) => {
  if (e.target.textContent.includes('N')) {
    showAdminLogin();
  }
});

document.getElementById('close-login').addEventListener('click', hideAdminLogin);
document.getElementById('admin-login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('admin-username').value;
  const password = document.getElementById('admin-password').value;
  loginAdmin(username, password);
});

document.getElementById('logout-btn').addEventListener('click', hideAdminDashboard);

document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
  });
});

document.getElementById('add-category-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const newCat = document.getElementById('new-category').value.trim();
  if (newCat && !categories.includes(newCat)) {
    categories.push(newCat);
    saveData();
    renderCategories();
    renderCategoriesAdmin();
    document.getElementById('new-category').value = '';
  }
});

document.getElementById('add-product-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('product-name').value;
  const size = document.getElementById('product-size').value;
  const type = document.getElementById('product-type').value;
  const color = document.getElementById('product-color').value;
  const price = document.getElementById('product-price').value;
  const category = document.getElementById('product-category-select').value;
  const file = document.getElementById('product-image').files[0];
  let image = '';
  if (file) {
    image = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(file);
    });
  }
  const product = { id: Date.now(), name, size, type, color, price: price ? '$' + price : '', category, image };
  products.push(product);
  saveData();
  renderProductsAdmin();
  applyFilters();
  document.getElementById('add-product-form').reset();
});

document.getElementById('add-admin-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('new-admin-username').value;
  const password = document.getElementById('new-admin-password').value;
  if (!admins.find(a => a.username === username)) {
    admins.push({ username, password });
    saveData();
    renderAdminsAdmin();
    document.getElementById('new-admin-username').value = '';
    document.getElementById('new-admin-password').value = '';
  } else {
    alert('Username already exists');
  }
});

document.getElementById('change-credentials-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const currentPass = document.getElementById('current-password').value;
  const newPass = document.getElementById('new-password').value;
  const loggedIn = localStorage.getItem('loggedInAdmin');
  const admin = admins.find(a => a.username === loggedIn);
  if (admin.password === currentPass) {
    admin.password = newPass;
    saveData();
    alert('Password changed');
    document.getElementById('change-credentials-form').reset();
  } else {
    alert('Current password incorrect');
  }
});

document.getElementById('change-shop-name-form').addEventListener('submit', (e) => {
  e.preventDefault();
  shopName = document.getElementById('new-shop-name').value;
  saveData();
  updateShopName();
  document.getElementById('new-shop-name').value = '';
});

document.getElementById('change-shop-logo-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = document.getElementById('new-shop-logo').files[0];
  if (file) {
    const imageData = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = (event) => resolve(event.target.result);
      reader.readAsDataURL(file);
    });
    shopLogo = imageData;
    saveData();
    updateShopName();
    document.getElementById('new-shop-logo').value = '';
  } else {
    alert('Please select an image');
  }
});

productsGrid.addEventListener('click', (e) => {
  if (e.target.classList.contains('buy-btn')) {
    const productId = parseInt(e.target.dataset.productId);
    const product = products.find(p => p.id === productId);
    showOrderModal(product);
  }
});

document.getElementById('close-order').addEventListener('click', hideOrderModal);
document.getElementById('order-done').addEventListener('click', processOrder);
document.getElementById('confirm-order').addEventListener('click', confirmOrder);
document.getElementById('decline-order').addEventListener('click', declineOrder);

// Initialize
updateShopName();
renderCategories();
renderProducts(shuffle(products));
