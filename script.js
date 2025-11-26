let basePrice=document.getElementById("basePrice");
let qty=document.getElementById("quantity");
let discount=document.getElementById("discount");
let tax=document.getElementById("tax");
let shipping=document.getElementById("shipping");
let calculateButton=document.getElementById("calculateButton");

let subTotalText=document.getElementById("subTotal");
let discountAmountText=document.getElementById("discountAmount");
let taxAmountText=document.getElementById("taxAmount");
let shippingAmountText=document.getElementById("shippingAmount");
let finalAmountText=document.getElementById("finalAmount");

calculateButton.addEventListener("click",function(){
    let price=Number(basePrice.value);
    let qty=Number(quantity.value);
    let dis=Number(discount.value);
    let taxRate=Number(tax.value);
    let ship=Number(shipping.value);

    let subTotal = price;
    subTotal *= qty;
    subTotalText.textContent=subTotal.toFixed(2);

    let discountAmount= (dis/100)*subTotal;
    subTotal -= discountAmount;
    discountAmount.textContent=discountAmount.toFixed(2);

    let taxAmount= (taxRate/100)*subTotal;
    subTotal += taxAmount;
    taxAmountText.textContent=taxAmount.toFixed(2);

    subTotal+=ship;
    shippingAmountText.textContent=ship.toFixed(2);

    finalAmountText.textContent=subTotal.toFixed(2);

})