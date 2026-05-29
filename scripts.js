function convertValue(){
    
    const button = document.querySelector(".convert-button")
    const currencyValue = document.querySelector(".currency-value")
    const currencySelect = document.querySelector(".currency-select")
    const currencyName = document.querySelector(".currency")
    const currencyImg = document.querySelector(".currency-img")
    const input = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")

    const dolarToday = 5.6
    const euroToday = 4.2
    const libraToday = 10.7
    const realToday = 4.0

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "dolar americano"
        currencyImg.src = "./usa.png"
        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD"
        }).format(input/dolarToday)
    }

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "dolar americano"
        currencyImg.src = "./usa.png"
        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD"
        }).format(input/euroToday)
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "euro"
        currencyImg.src = "./euro.png"
        currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency", currency: "EUR"
        }).format(input/euroToday)
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "euro"
        currencyImg.src = "./euro.png"
        currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency", currency: "EUR"
        }).format(input/libraToday)
    }

    if (currencySelect.value === "libra") {
        currencyName.innerHTML = "libra esterlina"
        currencyImg.src = "./libra 1.png"
        currencyValue.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency", currency: "GBP"
        }).format(input/libraToday)
    }

    if (currencySelect.value === "libra") {
        currencyName.innerHTML = "libra esterlina"
        currencyImg.src = "./libra 1.png"
        currencyValue.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency", currency: "GBP"
        }).format(input/dolarToday)
    }
   
currencySelect.addEventListener("change", convertValue)

}

function converted(){

const currencySelectConvert = document.querySelector(".currency-select-to-convert")
const currencyNameToConvert = document.querySelector(".currency1")
const currencyImgToConvert = document.querySelector(".currency-img-to-convert")
const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
const input = document.querySelector(".input-currency").value
const currencySelect = document.querySelector(".currency-select")
const button = document.querySelector(".convert-button")

    
    if(currencySelectConvert.value == "BRL"){
        currencyNameToConvert.innerHTML = "real brasileiro"
        currencyImgToConvert.src = "./br.png"
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
        style: "currency", currency: "BRL"
        }).format(input)
    }

    if(currencySelectConvert.value == "USD"){
        currencyNameToConvert.innerHTML = "dolar americano"
        currencyImgToConvert.src = "./usa.png"
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD"
        }).format(input)
    }

    if(currencySelectConvert.value == "EUR"){
        currencyNameToConvert.innerHTML = "euro"
        currencyImgToConvert.src = "./euro.png"
       currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency", currency: "EUR"
        }).format(input)
        
    }

    if(currencySelectConvert.value == "GBP"){
        currencyNameToConvert.innerHTML = "libra esterlina"
        currencyImgToConvert.src = "./libra 1.png"
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency", currency: "GBP"
        }).format(input)
    }

currencySelectConvert.addEventListener("change", converted)
button.addEventListener("onclick", convertValue)

}
