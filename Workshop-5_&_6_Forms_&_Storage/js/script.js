// WS05 student starter / opiskelijan aloituspohja
// Complete the TODOs. This file is intentionally unfinished.
// Täydennä TODO-kohdat. Tämä tiedosto on tarkoituksella keskeneräinen.

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

// Exercises 1 and 3 / Harjoitukset 1 ja 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // TODO: Clear previous errors / Tyhjennä edelliset virheet.
    nameError.textContent = "";
    speciesError.textContent = "";
    noteError.textContent = "";
    // TODO: Read and trim values / Lue ja trimmaa kenttien arvot.
    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();
    // TODO: Validate and show errors / Validoi ja näytä virheet.
    // Ainoat virhe tällä hetkellä on vain puuttuvat kentät.
    let isValid = true;
    if (name === "") {
        nameError.textContent = "Eläin nimi vaadittu.";
        isValid = false;
    }
    if (species === "") {
        speciesError.textContent = "Eläin laji vaadittu.";
        isValid = false;
    }
    if (note === "") {
        noteError.textContent = "Hoitomustio vaadittu.";
        isValid = false;
    }
    // TODO: If valid, show the result / Näytä hyväksytty tulos.
    if (isValid) {
        if (formResult.classList.contains("invalid")) {
            formResult.classList.remove("invalid");
        }
        formResult.textContent = `Eläin: ${name}, Laji: ${species}, Muistio: ${note}`;
        // TODO: Create { name, species, note } and save it as JSON.
        // TODO: Luo { name, species, note } ja tallenna se JSON-tekstinä.
        // Ohitettu. Ei ole aikaa tehdä Workshop 6.
        //const animalData = { name, species, note };
        //localStorage.setItem("ws05Animal", JSON.stringify(animalData));
    } else {
        if (!formResult.classList.contains("invalid")) {
            formResult.classList.add("invalid");
        }
        formResult.textContent = "Virheellinen lähetys.";
    }
});

// Exercise 2 / Harjoitus 2
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // TODO: Convert input values with Number().
    // TODO: Muunna syötteet numeroiksi Number()-funktiolla.
    const animalCost = Number(animalType.value);
    const years = Number(yearsInput.value);
    // TODO: Calculate the price and apply discounts.
    var pricePerYear = animalCost * years;
    // TODO: Laske hinta ja alennukset.
    if (years >= 2) {
        var totalPrice = pricePerYear * 0.8;
        if (years >= 5) {
            var totalPrice = totalPrice - 5;
        }
    }  else {
        var totalPrice = pricePerYear;
    }
    // TODO: Show the result / Näytä tulos.
    cost.textContent = "Yhteensä: " + totalPrice + "€";
    discountMessage.textContent = "Alennus: " + (pricePerYear - totalPrice) + "€";
});


// Ohitettu. Ei ole aikaa tehdä Workshop 6.
/* Exercise 4 / Harjoitus 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    // TODO: Read ws05Animal. Handle null before using JSON.parse().
    // TODO: Lue ws05Animal. Tarkista null ennen JSON.parse()-muunnosta.
    // TODO: Display name, species and note with textContent.
    // TODO: Näytä nimi, laji ja muistio textContent-ominaisuudella.
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
    // TODO: Remove ws05Animal and update the displayed result.
    // TODO: Poista ws05Animal ja päivitä sivulla näkyvä tulos.
});

// TODO: Call loadAnimal() here to restore data when the page opens.
// TODO: Kutsu loadAnimal() tässä, jotta tiedot palautuvat sivun avautuessa.
*/