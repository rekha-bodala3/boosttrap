let product1={id:1,title:"microsoft Xbox X/S Wireless Controller Robot White",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692255251854-xbox.jpg",
    price:950,brand:"Microsoft",category:"gaming",qty:1};

    let product2={id:2,title:"Sony WH-1000XM3 Bluetooth Wireless Over Ear Headphones with Mic (Silver)",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692947383286-714WUJlhbLS._SL1500_.jpg",
    price:773,brand:"Sony",category:"audio",qty:1};

    let product3={id:3,title:"Logitech G733 Lightspeed Wireless Gaming Headset with Suspension Headband, LIGHTSYNC RGB, Blue VO!CE mic Technology and PRO-G Audio Drivers - White",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692257709689-logitech heaphone.jpg",
    price:384,brand:"logitech",category:"gaming",qty:1};

    let product4={id:4,title:"Urbanista Los Angeles Sand Gold - World’s 1st Solar Powered Hybrid Active Noise Cancelling with Mic Premium Wireless Headphones, Unlimited Playtime",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691056487173-headphon2.jpg",
    price:265,brand:"urbanista",category:"audio",qty:1};



    let products=[product1,product2,product3,product4];


    function displayProducts(items)
    {
        if(items.length==0)
        {
            alert("please add the products");
            return;
        }
        let eachItem="";
        for(let item of items)
        {
            eachItem+=`<div class="col-md-3">
          <div class="card">
          <div class="card-header">
            <img src="${item.imgURL}" alt=""  class="img-fluid">
          </div>
                <div class="card-body text-center">
               <h4 class="text-danger ">${item.brand}</h4>
               <h2>&#8377; ${item.price}.00</h2>
               <button class="btn btn-danger "   id="dec-btn">
                  <i class="bi bi-dash-circle  "></i></button>
                <span  class="h2"  id="qty-ele">${item.qty}</span>
                
               <button class="btn btn-success"  id="inc-btn">
                 <i class="bi bi-plus-circle "></i>
               </button>
                </div>
            </div>
            </div>`;
        }
        document.getElementById('data-ele').innerHTML=eachItem;
    }
    displayProducts(products);