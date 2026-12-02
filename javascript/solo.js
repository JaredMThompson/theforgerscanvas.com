const content = document.getElementById("content");
const modal = document.getElementById("selection-modal");
const exit = document.getElementById("exit");

console.log(content);
let cardsHTML = "";
for (const item of presetImages){
    cardsHTML += `<div class="card" id="${item.id}"><img src="${item.src}"><h2>${item.title}</h2></div>`
}

content.innerHTML = cardsHTML;
content.style.height = 'auto';
console.log(content);

content.addEventListener("click", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;
    const selected = presetImages.find((item) => item.id === card.id);
    if (!selected) return;
    modal.showModal();
})

exit.addEventListener("click", function(){
    modal.close();
});