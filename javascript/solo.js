// cards
const content = document.getElementById("content");

// modal
const modal = document.getElementById("selection-modal");
const exit = document.getElementById("exit");
const modalMain = document.getElementById("modal-main");
const modalPlay = document.getElementById("modal-play");
const modalLeaderboard = document.getElementById("modal-leaderboard");

// modal view buttons
const playButton = document.getElementById("play-button");
const leaderboardButton = document.getElementById("leaderboard-button");
const backFromPlayButton = document.getElementById("back-from-play");
const backFromLeaderboardButton = document.getElementById("back-from-leaderboard");

// modal titles
let modalTitles;

// modal image
const modalImage = document.getElementById("modal-image");
const imageDescription = document.getElementById("description");
const formImageId = document.getElementById("selected-image")

// leaderboard
const API_URL = "https://researchandtest.onrender.com";
const leaderboardStatus = document.getElementById("leaderboard-status");
const leaderboardBody = document.getElementById("leaderboard-body");

// make cards
let cardsHTML = "";
for (const item of presetImages){
    cardsHTML += `<div class="card" id="${item.id}"><img src="${item.src}"><h2>${item.title}</h2></div>`
}
content.innerHTML = cardsHTML;
content.style.height = 'auto';


// card event listenter
content.addEventListener("click", function(event){
    const card = event.target.closest(".card");
    if (!card) return;
    const selected = presetImages.find((item) => item.id === card.id);
    if (!selected) return;
    modalTitles = document.getElementsByClassName('modal-title');
    modalTitles[0].textContent = `${selected.title}`;
    modalTitles[1].textContent = `${selected.title} - Leaderboard`;
    modalTitles[2].textContent = `${selected.title} - Settings`;
    modalImage.src = selected.src;
    modalImage.alt = selected.title;
    imageDescription.textContent = selected.description;
    formImageId.value = selected.id;
    modal.showModal();
});

// exit modal
exit.addEventListener("click", function(){
    modal.close();
    modalMain.hidden = false;
    modalPlay.hidden = true;
    modalLeaderboard.hidden = true;
});

// modal navigationo/views
playButton.addEventListener("click", function(){
  modalMain.hidden = true;
  modalPlay.hidden = false;
  modalLeaderboard.hidden = true;
});

leaderboardButton.addEventListener("click", function(){
  modalMain.hidden = true;
  modalPlay.hidden = true;
  modalLeaderboard.hidden = false;
  loadLeaderboard();
});

backFromPlayButton.addEventListener("click", function(){
  modalMain.hidden = false;
  modalPlay.hidden = true;
  modalLeaderboard.hidden = true;
});

backFromLeaderboardButton.addEventListener("click",function(){
  modalMain.hidden = false;
  modalPlay.hidden = true;
  modalLeaderboard.hidden = true;
});

function renderLeaderboard(entries) {
    leaderboardBody.innerHTML = "";

    if (!entries || entries.length === 0) {
        leaderboardBody.innerHTML = `<tr><td colspan="3">No scores yet.</td></tr>`;
        return;
    }

    entries.forEach((entry, index) => {
        const row = document.createElement("tr");

        const rankCell = document.createElement("td");
        rankCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = entry.name; // textContent prevents XSS

        const scoreCell = document.createElement("td");
        scoreCell.textContent = entry.score;

        row.append(rankCell, nameCell, scoreCell);
        leaderboardBody.appendChild(row);
    });
}

async function loadLeaderboard() {
    leaderboardStatus.textContent = "Loading scores...";
    leaderboardBody.innerHTML = "";

    try {
        const res = await fetch(`${API_URL}/api/leaderboard`);
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        renderLeaderboard(data.leaderboard);
        leaderboardStatus.textContent = "";
    } catch (err) {
        console.error("Leaderboard fetch failed:", err);
        leaderboardStatus.textContent =
            "Could not load leaderboard (Render may be waking up—try again in a moment).";
    }
}