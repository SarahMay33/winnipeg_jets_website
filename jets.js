const modeSelect = document.getElementById("modes");
const numberSelect = document.getElementById("numberSelect");
const lastNameInput = document.getElementById("lastNameInput");
const nicknameInput = document.getElementById("nicknameInput");
const searchBtn = document.getElementById("Search");

// Populate numbers 1–98
for (let i = 1; i <= 98; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    numberSelect.appendChild(option);
}

modeSelect.addEventListener("change", function () {
    const mode = modeSelect.value;

    // Hide everything first
    numberSelect.style.display = "none";
    lastNameInput.style.display = "none";
    nicknameInput.style.display = "none";
    searchBtn.style.display = "none";   // hide button by default

    // Show the correct input + show the button
    if (mode === "Numbers") {
        numberSelect.style.display = "block";
        searchBtn.style.display = "block";
    } 
    else if (mode === "Last Names") {
        lastNameInput.style.display = "block";
        searchBtn.style.display = "block";
    } 
    else if (mode === "Nicknames") {
        nicknameInput.style.display = "block";
        searchBtn.style.display = "block";
    }
});
