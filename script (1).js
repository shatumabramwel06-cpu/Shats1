
const products = [
  {name:"Samsung 43\" Smart TV", category:"tvs", price:44999, img:"https://source.unsplash.com/200x150/?tv,samsung"},
  {name:"Hisense 55\" 4K UHD", category:"tvs", price:64499, img:"https://source.unsplash.com/200x150/?tv,hisense"},
  {name:"LG 32\" Digital TV", category:"tvs", price:24999, img:"https://source.unsplash.com/200x150/?tv,lg"},
  {name:"Infinix Zero 30", category:"phones", price:38499, img:"https://source.unsplash.com/200x150/?phone,infinix"},
  {name:"Samsung A15", category:"phones", price:24999, img:"https://source.unsplash.com/200x150/?phone,samsung"},
  {name:"Tecno Camon 30", category:"phones", price:29499, img:"https://source.unsplash.com/200x150/?phone,tecno"},
  {name:"HP Pavilion 15", category:"laptops", price:78999, img:"https://source.unsplash.com/200x150/?laptop,hp"},
  {name:"Lenovo ThinkPad E14", category:"laptops", price:83499, img:"https://source.unsplash.com/200x150/?laptop,lenovo"},
  {name:"Ramtons Microwave", category:"kitchen", price:13999, img:"https://source.unsplash.com/200x150/?microwave"},
  {name:"Bruhm Double Door Fridge", category:"kitchen", price:47999, img:"https://source.unsplash.com/200x150/?fridge"},
  {name:"Solarmax 300W Panel", category:"lighting", price:21499, img:"https://source.unsplash.com/200x150/?solar,panel"},
  {name:"Oraimo Power Bank 20,000mAh", category:"accessories", price:5499, img:"https://source.unsplash.com/200x150/?powerbank"},
  // Additional products for 20+ total
  {name:"Samsung Galaxy Tab A8", category:"phones", price:21999, img:"https://source.unsplash.com/200x150/?tablet,samsung"},
  {name:"LG Soundbar 300W", category:"tvs", price:12999, img:"https://source.unsplash.com/200x150/?soundbar"},
  {name:"Dell Inspiron 15", category:"laptops", price:69999, img:"https://source.unsplash.com/200x150/?laptop,dell"},
  {name:"Midea Toaster Oven", category:"kitchen", price:5999, img:"https://source.unsplash.com/200x150/?toaster,oven"},
  {name:"Philips LED Bulb Pack", category:"lighting", price:1499, img:"https://source.unsplash.com/200x150/?led,bulb"},
  {name:"Logitech Mouse", category:"accessories", price:1999, img:"https://source.unsplash.com/200x150/?mouse,logitech"},
  {name:"Sony Headphones", category:"accessories", price:7999, img:"https://source.unsplash.com/200x150/?headphones,sony"},
  {name:"TCL 50\" Smart TV", category:"tvs", price:55999, img:"https://source.unsplash.com/200x150/?tv,tcl"},
  {name:"Infinix Note 12", category:"phones", price:22499, img:"https://source.unsplash.com/200x150/?phone,infinix,note"}
];

const productsDiv = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

function displayProducts(items){
  productsDiv.innerHTML="";
  items.forEach(product=>{
    const card = document.createElement("div");
    card.className="product-card";
    card.innerHTML=`
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>KES ${product.price.toLocaleString()}</p>
      <button onclick="checkout('${product.name}',${product.price})">Order via WhatsApp</button>
    `;
    productsDiv.appendChild(card);
  });
}

function checkout(name, price){
  const whatsappNumber="+254708895688";
  const msg=`Hi Shatuma Electronics! I would like to order: ${name} - KES ${price.toLocaleString()}`;
  const url=`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url,"_blank");
}

searchInput.addEventListener("input",()=>{
  const query=searchInput.value.toLowerCase();
  const category=categorySelect.value;
  let filtered=products.filter(p=>p.name.toLowerCase().includes(query));
  if(category!=="all"){filtered=filtered.filter(p=>p.category===category);}
  displayProducts(filtered);
});

categorySelect.addEventListener("change",()=>{
  const query=searchInput.value.toLowerCase();
  const category=categorySelect.value;
  let filtered=products.filter(p=>p.name.toLowerCase().includes(query));
  if(category!=="all"){filtered=filtered.filter(p=>p.category===category);}
  displayProducts(filtered);
});

displayProducts(products);
