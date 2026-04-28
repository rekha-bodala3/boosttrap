let product1={id:1,title:"microsoft Xbox X/S Wireless Controller Robot White",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692255251854-xbox.jpg",
    price:950,brand:"Microsoft",category:"gaming",qty:1};

    let product2={id:2,title:"Sony WH-1000XM3 Bluetooth Wireless Over Ear Headphones with Mic (Silver)",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692947383286-714WUJlhbLS._SL1500_.jpg",
    price:773,brand:"Sony",category:"audio",qty:1};

    let product3={id:3,title:"Logitech G733 Lightspeed Wireless Gaming Headset with Suspension Headband, LIGHTSYNC RGB, Blue VO!CE mic Technology and PRO-G Audio Drivers - White",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692257709689-logitech heaphone.jpg",
    price:384,brand:"logitech",category:"gaming",qty:1};

    let product4={id:4,title:"Urbanista Los Angeles Sand Gold - World's 1st Solar Powered Hybrid Active Noise Cancelling with Mic Premium Wireless Headphones, Unlimited Playtime",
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

            eachItem+=`<div class="col-md-3 animate__animated animate__flipInX">
          <div class="card">
          <div class="card-header">
            <img src="${item.imgURL}" alt=""  class="img-fluid">
          </div>
                <div class="card-body text-center">
               <h4 class="text-danger ">${item.brand}</h4>
               <h2>&#8377; ${item.price}.00</h2>
               <button class="btn btn-danger "  onclick="decQty (${item.id})">
               <i class="bi bi-dash-circle"></i>
               </button>
                <span  class="h2"  id="qty-ele">${item.qty}</span>
                
               <button class="btn btn-success" onclick="incQty (${item.id})">
                 <i class="bi bi-plus-circle "></i>
               </button>

               <h4 class="text-danger mt-3"> TPrice:-&#8377;
               <span id="tprice">${item.qty*item.price}
               </span>.00
               </h4>

                </div>
            </div>
            </div>`;
        }
        document.getElementById('data-ele').innerHTML=eachItem;
    }
    displayProducts(products);


    function incQty(id)
    {
        let newArr=[];
        for(let item of products)
        {
            if(item.id==id)
            {
                let newObj={...item,qty:++item.qty};
                newArr.push(newObj);
            }
            else{
                newArr.push(item);
            }
        }
        displayProducts(newArr);
        
        
    }


    


    
    function decQty(id)
    {
        let newArr=products.map(function(item)
        {
            if(item.id==id)
                return{...item,qty:(item.qty>1)?--item.qty:1};
            else
            return item;
        })
        displayProducts(newArr);
        
        
    }





    function audioProducts()
    {
        let newArr=products.filter(item=>item.category=='audio');
        displayProducts(newArr);

    }
    function gamingProducts()
    {
        let newArr=products.filter(item=>item.category=='gaming');
        displayProducts(newArr);

    }
    let audioBtn=document.getElementById('audio-btn');
    let gamingBtn=document.getElementById('gaming-btn');
    audioBtn.addEventListener('click',audioProducts);
    gamingBtn.addEventListener('click',gamingProducts);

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
);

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