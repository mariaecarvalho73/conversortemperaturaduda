function converter(){
    let celsius=parseFloat(document.getElementById("celsius").value);
    let fahrenheit=(celsius*9/5)+32;
    resultado.innerHTML=fahrenheit;
}