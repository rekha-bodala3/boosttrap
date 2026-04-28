let product1 = {
  id: 1,
  title: "microsoft Xbox X/S Wireless Controller Robot White",
  imgURL: "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692255251854-xbox.jpg",
  price: 950,
  unitPrice: 950,
  brand: "Microsoft",
  category: "gaming",
  qty: 1
};

let product2 = {
  id: 2,
  title: "Sony WH-1000XM3 Bluetooth Wireless Over Ear Headphones with Mic (Silver)",
  imgURL: "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691056487173-headphon2.jpg",
  price: 773,
  unitPrice: 773,
  brand: "Sony",
  category: "audio",
  qty: 1
};

let product3 = {
  id: 3,
  title: "Logitech G733 Lightspeed Wireless Gaming Headset",
  imgURL: "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692257709689-logitech heaphone.jpg",
  price: 384,
  unitPrice: 384,
  brand: "logitech",
  category: "gaming",
  qty: 1
};

let product4 = {
  id: 4,
  title: "Urbanista Los Angeles Sand Gold - Solar Powered Headphones",
  imgURL: "https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691056487173-headphon2.jpg",
  price: 265,
  unitPrice: 265,
  brand: "urbanista",
  category: "audio",
  qty: 1
};

let products = [product1, product2, product3, product4];

function displayProducts(items) {
  if (items.length === 0) {
    alert("Please add the products");
    return;
  }

  let eachItem = "";
  for (let item of items) {
    eachItem += `<div class="col-md-3 mb-4 animate__animated animate__flipInx">
        <div class="card h-100">
          <div class="card-header p-0">
            <img src="${item.imgURL}" alt="" class="img-fluid">
          </div>
          <div class="card-body text-center">
            <h5 class="text-danger">${item.brand}</h5>
            <h4 class="text-success">&#8377; ${item.price}.00</h4>
            <div class="d-flex justify-content-center align-items-center">
              <button class="btn btn-danger" onclick="decQty(${item.id})">
                <i class="bi bi-dash-circle"></i>
              </button>
              <span class="h5 mx-3">${item.qty}</span>
              <button class="btn btn-success" onclick="incQty(${item.id})">
                <i class="bi bi-plus-circle"></i>
              </button>
              </div>
          </div>
        </div>
      </div>`;
  }

  document.getElementById('data-ele').innerHTML = eachItem;
}

function incQty(id) {
  for (let item of products) {
    if (item.id === id) {
      item.qty++;
      item.price = item.unitPrice * item.qty;
      break;
    }
  }
  displayProducts(products);
  calculateTotal(); 
}



function decQty(id) {
  for (let item of products) {
    if (item.id === id && item.qty > 1) {
      item.qty--;
      item.price = item.unitPrice * item.qty;
      break;
    }
  }
  displayProducts(products);
  calculateTotal();
}

function calculateTotal() {
  let total = 0;
  for (let item of products) {
    total += item.price;
  }
  document.getElementById('total-amount').innerText = `Total: ₹ ${total}.00`;
}


displayProducts(products);
calculateTotal();


function showAudioProducts() {
  let newArr = products.filter(item => item.category === 'audio');
  displayProducts(newArr);
}

function showGamingProducts() {
  let newArr = products.filter(item => item.category === 'gaming');
  displayProducts(newArr);
}


let audioBtn = document.getElementById('audio-btn');
let gamingBtn = document.getElementById('gaming-btn');

audioBtn.addEventListener('click', showAudioProducts);
gamingBtn.addEventListener('click', showGamingProducts);

let homeBtn=document.getElementById('home-btn');
homeBtn.addEventListener('click',()=>
{
  displayProducts(products);


});




let searchBox=document.getElementById('search-box');
searchBox.addEventListener('keyup',function()
{
  let enteredName=searchBox.Value;
  let updatedArr=searchHere(enteredName,products);
  displayProducts(updatedArr);
}
)



function searchHere(value,items)
{
  value=value.toLowerCase().trim();
  let filteredProducts=[];
  for(let item of items)
  {
    let oBrandname=item.brand.toLowerCase().trim();
    if(oBrandname.includes(value))
    {
      filteredProducts.push(item);
    }
  }
  return filteredProducts;
}