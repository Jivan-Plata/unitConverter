let convertBtn = document.getElementById('convert-btn')
let lengthConversion = document.getElementById('length-conversion')
let volumeConversion = document.getElementById('volume-conversion')
let massConversion = document.getElementById("mass-conversion")

convertBtn.addEventListener('click', function() {
    let userInput = Number ( document.getElementById('input-box').value )

    lengthConversion.textContent = `${userInput} meters = ${convertLength()[0]} feet | ${userInput} feet = ${convertLength()[1]} meters`
    volumeConversion.textContent= `${userInput} liters = ${convertVolume()[0]} gallons | ${userInput} gallons = ${convertVolume()[1]} liters`
    massConversion.textContent = `${userInput} kilos = ${convertMass()[0]} pounds | ${userInput} pounds = ${convertMass()[1]} kilos`
    
})

function convertLength() {
    let userInput = Number ( document.getElementById('input-box').value )

    if (userInput) {

        let metersToFeet = userInput * 3.281
        let feetToMeters = userInput / 3.281
        
        return [Math.round(metersToFeet * 1000) / 1000, Math.round(feetToMeters * 1000) / 1000]

    }
}

function convertVolume(){
    let userInput = Number ( document.getElementById('input-box').value )

    let litersToGallons = userInput / 3.785
    let gallonsToLiters = userInput * 3.785

    return [Math.round(litersToGallons * 1000) / 1000, Math.round (gallonsToLiters * 1000) / 1000]

}

function convertMass() {
    let userInput = Number ( document.getElementById('input-box').value )

    let kilosToPounds = userInput * 2.205
    let poundsToKilos = userInput / 2.205

    return [Math.round (kilosToPounds * 1000) / 1000, Math.round(poundsToKilos * 1000) / 1000]
}