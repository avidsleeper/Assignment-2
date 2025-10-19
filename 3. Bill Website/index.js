let subtotal = parseFloat(prompt("Enter your subtotal of the bill: "));
let tipPercent = parseFloat(prompt("How much would you like to tip? (ex: 15 for 15%) "));

function bill(sub, tip){
    let billCost = sub * (1 +(tip/100))
    return billCost.toFixed(2);
}

let totalBill = bill(subtotal, tipPercent);

document.getElementById("subtotal").innerHTML = subtotal.toFixed(2);
document.getElementById("tipPercent").innerHTML = tipPercent;
document.getElementById("totalBill").innerHTML = totalBill;
