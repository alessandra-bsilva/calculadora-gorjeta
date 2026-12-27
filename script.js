const inputValue = document.querySelector(".input-value")
const serviceSelect = document.querySelector(".service-select")
const calculateButton = document.querySelector(".calculate-button")

function formatInput() {
    let value = inputValue.value.replace(/\D/g, "")
    value = Number(value) / 100
    inputValue.value = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value)
}

function calculateTip() {
    const billValue = inputValue.value.replace(/\D/g, "") / 100
    const tipText = document.querySelector(".tip-value")
    const totalText = document.querySelector(".total-value")
    let tip = 0

    if (serviceSelect.value == "excelente") {
        tip = billValue * 0.20

    }

    if (serviceSelect.value == "bom") {
        tip = billValue * 0.10

    }

    if (serviceSelect.value == "ruim") {
        tip = 0

    }

    const total = billValue + tip

    tipText.innerHTML = new Intl.NumberFormat("pt-BR", { 
        style: "currency", 
        currency: "BRL" 
    }).format(tip)

        totalText.innerHTML = new Intl.NumberFormat("pt-BR", { 
        style: "currency", 
        currency: "BRL" 
    }).format(total)

}

function changeService(){
    const reactionImg = document.querySelector(".reaction-img")
    const serviceText = document.querySelector(".service-text")
    calculateTip()

if (serviceSelect.value == "excelente"){
    serviceText.innerHTML = "Atendimento Excelente"
    reactionImg.src = "assets/icone-excelente.png"
}

if (serviceSelect.value == "bom"){
    serviceText.innerHTML = "Atendimento Bom"
    reactionImg.src = "assets/icone-bom.png"
}

if (serviceSelect.value == "ruim"){
    serviceText.innerHTML = "Atendimento Ruim"
    reactionImg.src = "assets/icone-ruim.png"
}

}

inputValue.addEventListener("input", formatInput)
calculateButton.addEventListener("click", calculateTip)
serviceSelect.addEventListener("change", changeService)
