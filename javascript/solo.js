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
  // fetch/display leaderboard scores here later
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