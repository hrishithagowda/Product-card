const addToCartButton=document.querySelector(".add-to-cart");
addToCartButton.addEventListener("click",function(){
   addToCartButton.textContent="Added";
   addToCartButton.disabled=true;
   setTimeout(()=>{
    addToCartButton.textContent="Add To Cart";
   addToCartButton.disabled=false;
    },2000) 
})