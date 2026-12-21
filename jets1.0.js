
const modeSelect = document.getElementById("modes");
const numberSelect = document.getElementById("numberSelect");
const lastNameInput = document.getElementById("lastNameInput");
const nicknameInput = document.getElementById("nicknameInput");
const positionSelect = document.getElementById("positionSelect");
const searchBtn = document.getElementById("Search");
const resultDiv = document.getElementById("result");

// Populate numbers 1–99
for (let i = 1; i <= 99; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    numberSelect.appendChild(option);
}

// Change search mode
modeSelect.addEventListener("change", function () {
    const mode = modeSelect.value;

    // Reset values when mode changes
    numberSelect.selectedIndex = 0;
    lastNameInput.value = "";
    nicknameInput.value = "";
    positionSelect.selectedIndex = 0;
    resultDiv.innerHTML = "";

    // Hide everything first
    numberSelect.style.display = "none";
    lastNameInput.style.display = "none";
    nicknameInput.style.display = "none";
    positionSelect.style.display = "none";
    searchBtn.style.display = "none";

    // Show the correct input and Search button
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
    else if (mode === "Positions") {
        positionSelect.style.display = "block";
        searchBtn.style.display = "block";
    }
});

// Search button
searchBtn.addEventListener("click", searchPlayer);


function searchPlayer() {
    const mode = modeSelect.value;
    let foundPlayers = [];

    //handles if there is more than one player under the same number 
    if (mode === "Numbers") {
        const selectedNumber = parseInt(numberSelect.value);
    
        foundPlayers = players.filter(
            p => p.number === selectedNumber
        );
    }
    else if (mode === "Last Names") {
        const lastName = lastNameInput.value.trim().toLowerCase();

        const player = players.find(
            p => p.lastName.toLowerCase() === lastName
        );

        if (player) {
            foundPlayers.push(player);
        }
    }
    else if (mode === "Nicknames") {
        const nickname = nicknameInput.value.trim().toLowerCase();

        const player = players.find(
            p => p.nickname.toLowerCase() === nickname
        );

        if (player) {
            foundPlayers.push(player);
        }
    }
    else if (mode === "Positions") {
        const selectedPosition = positionSelect.value;

        foundPlayers = players.filter(
            p => p.position === selectedPosition
        );
    }

    displayResult(foundPlayers);
}


// Display player cards
function displayResult(foundPlayers) {
    if (foundPlayers.length === 0) {
        resultDiv.innerHTML = "<p>No players found.</p>";
        return;
    }

    resultDiv.innerHTML = foundPlayers.map(player => `
        <div class="player-card">

            ${player.image ? `
                <img src="${player.image}"
                     alt="${player.firstName} ${player.lastName}">
            ` : ""}

            <div class="player-info">
                <h3>${player.firstName} ${player.lastName}</h3>

                <p>Number: ${player.number}</p>
                <p>Position: ${player.position}</p>
                <p>Nickname: ${player.nickname}</p>

                <p>
                    <a href="${player.nhlProfile}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Learn More
                    </a>
                </p>
            </div>

        </div>
    `).join("");
}


//toggle
const themeToggle = document.getElementById("themeToggle");
const themeStylesheet = document.getElementById("themeStylesheet");

themeToggle.addEventListener("change", function () {

    if (themeToggle.checked) {
        themeStylesheet.href = "jets1.0LIGHTMODE.css";
        localStorage.setItem("jetsTheme", "light");
    } else {
        themeStylesheet.href = "jets1.0.css";
        localStorage.setItem("jetsTheme", "dark");
    }

});