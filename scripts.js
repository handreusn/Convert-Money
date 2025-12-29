const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencySelect1 = document.querySelector(".currency-select1")
const inputCurrency = document.querySelector(".input-currency")
const currencyValue1 = document.querySelector(".currency-value1")
const currencyValue = document.querySelector(".currency-value")

const dolarToday = 5.
const euroToday = 6.2
const realToday = 6.30

function convertValue() {
    const inputCurrencyValue = inputCurrency.value

    currencyValue1.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(inputCurrencyValue)

   if(currencyValue1.value === "dolar"){
    currencyValue1.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(inputCurrencyValue)
   }

   if(currencyValue1.value === "euro"){
    currencyValue1.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
    }).format(inputCurrencyValue)
   }

    if (currencySelect.value === "dolar") {
        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value === "euro") {
        currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(inputCurrencyValue / euroToday)
    }

    if (currencySelect.value === "real") {
        currencyValue.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(inputCurrencyValue / realToday)
    }
}

const currencyName = document.querySelector(".currency1")
const currencyImg = document.querySelector(".currency-img")

function changeCurrency() {

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./Img/usa.png"
        currencyValue.innerHTML = "US$ 0.00"
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./Img/euro.png"
        currencyValue.innerHTML = " € 0.00"
    }

    if (currencySelect.value === "real") {
        currencyName.innerHTML = "Real"
        currencyImg.src = "./Img/br.png"
        currencyValue.innerHTML = " R$ 0,00"
    }
}

function changeCurrency1() {

    if (currencySelect1.value === "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./Img/usa.png"
        currencyValue.innerHTML = "US$ 0.00"
    }

    if (currencySelect1.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./Img/euro.png"
        currencyValue.innerHTML = " € 0.00"
    }

    if (currencySelect1.value === "real") {
        currencyName.innerHTML = "Real"
        currencyImg.src = "./Img/br.png"
        currencyValue.innerHTML = " R$ 0,00"
    }
}


currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValue)