// The animal button tbale show and hide.
const animalButton = document.querySelector("#animalButton");
const animalTable = document.querySelector("#animalTable");

animalButton.addEventListener("click", function () {
    animalTable.hidden = !animalTable.hidden;
    console.log("nappia painettu!");
});

// Tehtävä 1: Vaihtavat Napit
const taskOneHeading = document.querySelector("#taskOneHeading");
const taskOneAnimalText = document.querySelector("#animalText");
const changeHeadingButton = document.querySelector("#changeHeadingButton");
const changeStyleButton = document.querySelector("#changeStyleButton");
const changeTextButton = document.querySelector("#changeTextButton");

changeHeadingButton.addEventListener("click", function () {
    taskOneHeading.textContent = "Muokattu otsikko!";
});
changeStyleButton.addEventListener("click", function () {
    taskOneHeading.classList.toggle("highlight");
});
changeTextButton.addEventListener("click", function () {
    taskOneAnimalText.textContent = "Kaniskat voivat nähdän ympäri itseäänsä.";
});

// Tehtävä 2: Elementin luominen Javascriptillä
// Complaint ommited.
const taskTwoAnimalInformation = document.getElementById("animalContent");
const taskTwoH3 = document.createElement("h3");
const taskTwoP1 = document.createElement("p");
const taskTwoP2 = document.createElement("p"); 
const taskTwoP3 = document.createElement("p");
const taskTwoP3A = document.createElement("a");
const taskTwoImg = document.createElement("img");
taskTwoH3.textContent = "Päivän eläin: Kettu";
taskTwoH3.classList.add("animal-heading");
taskTwoP1.textContent = "Punakettu on kettujen suvun (Vulpes) kookkain laji, tosin kettujen koon alueellinen vaihtelu on todella suurta. Täysikasvuisen ketun pituus ilman häntää vaihtelee välillä 45–90 senttimetriä; tuuhea häntä on 30–55 senttimetriä pitkä.";
taskTwoP2.textContent = "Ketun paino vaihtelee viidestä kilosta kymmeneen kiloon. Urokset ovat kookkaampia ja syksyisin ketut painavat enemmän, koska niille on kertynyt rasvaa talven varalle. Suomessa ketun keskipaino on 5–8 kilogrammaa.";
taskTwoP3A.textContent = "Kettu";
taskTwoP3A.href = 'https://fi.wikipedia.org/wiki/Kettu';
taskTwoP3.append("Wikipediasta: ", taskTwoP3A);
taskTwoImg.src = 'images/fox.png';
taskTwoImg.alt = "Kuva punaketusta";
taskTwoAnimalInformation.append(taskTwoH3, taskTwoImg, taskTwoP1, taskTwoP2, taskTwoP3);

const taskTwoHideAnimalButton = document.querySelector("#hideAnimalButton");
const taskTwoShowAnimalButton = document.querySelector("#showAnimalButton");
taskTwoHideAnimalButton.addEventListener("click", function () {
taskTwoAnimalInformation.hidden = true;
});
taskTwoShowAnimalButton.addEventListener("click", function () {
taskTwoAnimalInformation.hidden = false;
});

// Tehtävä 3: Eläimen valitseminen
const taskThreeAnimalSelect = document.querySelector("#animalSelect");
const taskThreeAnimalName = document.querySelector("#animalName");
const taskThreeAnimalImage = document.querySelector("#animalImage");
const taskThreeAnimalDescription = document.querySelector("#animalDescription");

taskThreeAnimalSelect.addEventListener("change", function () {
    var selectedAnimal = taskThreeAnimalSelect.value; 
    /* 
    Note to whoever made the above value be const: 
    DO NOT USER const FOR THESE TYPES OF FUNCTIONS. IT WILL BREAK THEM. 
    INSTEAD, USE var/let FOR THESE TYPES OF THINGS TO FUNCTION!
    const TYPE IS UNCHANGABLE VALUE, var/let ARE.
    DO BETTER!
    */
    console.log("Selected animal: ", selectedAnimal);
    if (selectedAnimal === "elephant") {
        taskThreeAnimalName.textContent = "Elefantti";
        taskThreeAnimalImage.src = "images/elephant.png";
        taskThreeAnimalImage.alt = "Tämä on elefantti";
        taskThreeAnimalDescription.textContent = "Elefantit ovat maailman suurimpia maaeläimiä";
    }
    else if (selectedAnimal === "tiger") {
        taskThreeAnimalName.textContent = "Tiikeri";
        taskThreeAnimalImage.src = "images/tiger.png";
        taskThreeAnimalImage.alt = "Tämä on tiikeri";
        taskThreeAnimalDescription.textContent = "Tiikerit ovat raidallisia ja melko rauhallisia eläimiä";
    }
    else if (selectedAnimal === "penguin") {
        taskThreeAnimalName.textContent = "Pingviini";
        taskThreeAnimalImage.src = "images/penguin.png";
        taskThreeAnimalImage.alt = "Tämä on pingviini";
        taskThreeAnimalDescription.textContent = "Pingviinit ovat lintuja jotka eivät lennä mutta uivat.";
    }
    else if (selectedAnimal === "panda") {
        taskThreeAnimalName.textContent = "Panda";
        taskThreeAnimalImage.src = "images/panda.png";
        taskThreeAnimalImage.alt = "Tämä on panda";
        taskThreeAnimalDescription.textContent = "Pandat ovat yleensä tunnettu Yin & Yang symbooleiksi.";
    }
});
taskThreeAnimalImage.addEventListener("mouseenter", function () {
    taskThreeAnimalImage.classList.add("image-highlight")
});
taskThreeAnimalImage.addEventListener("mouseleave", function () {
    taskThreeAnimalImage.classList.remove("image-highlight")
});
// Tehtävä 4: Eläin havaintojen lisääminen.
const taskFour_ObvAnimalForm = document.querySelector("#animalForm")
const taskFour_ObvAnimalSpecies = document.querySelector("#observationAnimal")
const taskFour_ObvAnimalLocation = document.querySelector("#observationLocation")
const taskFour_ObvAnimalDate = document.querySelector("#observationDate")
const taskFour_ObvAnimalTableBody = document.querySelector("#observationTableBody")

taskFour_ObvAnimalForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (taskFour_ObvAnimalSpecies.value != "" && taskFour_ObvAnimalLocation.value != "" && taskFour_ObvAnimalDate.value != "") {
        console.log("Running...")
        var table_tr_Element = document.createElement("tr");
        var table_td_ElementSpecies = document.createElement("td")
        var table_td_ElementLocation = document.createElement("td");
        var table_td_ElementDate = document.createElement("td");
        console.log("Variables Made")
        table_td_ElementSpecies.textContent = taskFour_ObvAnimalSpecies.value;
        table_td_ElementLocation.textContent = taskFour_ObvAnimalLocation.value;
        table_td_ElementDate.textContent = taskFour_ObvAnimalDate.value;
        console.log("Variables Assigned Values")
        taskFour_ObvAnimalSpecies.value = "";
        taskFour_ObvAnimalLocation.value = "";
        taskFour_ObvAnimalDate.value = "";
        console.log("Form Values cleared.")
        console.log("Appending...")
        taskFour_ObvAnimalTableBody.append(table_tr_Element)
        console.log("Appended tr element to table")
        table_tr_Element.append(table_td_ElementSpecies, table_td_ElementLocation, table_td_ElementDate)
        console.log("Appended td elements to the previous tr")
    } else {
        console.log("One input missing or more.")
    }
});

// Bonus tehtävä (Jos haluan / jaksan)







