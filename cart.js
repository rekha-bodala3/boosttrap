let product={id:1,title:"microsoft Xbox X/S Wireless Controller Robot White",
    imgURL:"https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692255251854-xbox.jpg",
    price:2000,brand:"Microsoft",category:"gaming",qty:1};
    let htmlcode=`<div class="col-md-3">
          <div class="card">
          <div class="card-header">
            <img src="${product.imgURL}" alt=""  class="img-fluid">
          </div>
                <div class="card-body text-center">
               <h4 class="text-danger ">${product.brand}</h4>
               <h2>&#8377; ${product.price}.00</h2>
               <button class="btn btn-danger "   id="dec-btn">
                  <i class="bi bi-dash-circle  "></i></button>
                <span  class="h2"  id="qty-ele">${product.qty}</span>
                
               <button class="btn btn-success"  id="inc-btn">
                 <i class="bi bi-plus-circle "></i>
               </button>
               <h4 class="text-danger mt-3"> TPrice:-&#8377;
               <span id="tprice">${product.qty*product.price}
               </span>.00
               </h4>
                </div>
            </div>
            </div>`;
  document.getElementById('data-ele').innerHTML=htmlcode;
  let incBtn=document.getElementById('inc-btn');
  let decBtn=document.getElementById('dec-btn');
  let qtyEle=document.querySelector('#qty-ele');
  let tPriceEle=document.querySelector('#tprice');
  
     incBtn.addEventListener('click' ,function()
    {
     qtyEle.textContent=++product.qty;
     tPriceEle.textContent=product.qty*product.price;
    });

         decBtn.addEventListener('click' ,function()
    {
        if(product.qty>1){
         qtyEle.textContent=--product.qty;
         tPriceEle.textContent=product.qty*product.price;
        }
        else{
            product.qty=1;
            tPriceEle.textContent=product.qty*product.price;

        }
    })