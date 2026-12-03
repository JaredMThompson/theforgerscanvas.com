// custom urls provided for this page
const params = new URLSearchParams(window.location.search);

// different parameters in the url
const imageId = params.get("image");
const difficulty = params.get("difficulty");

// reference image
const refImage = document.getElementById("ref-image");
const imageInfo = presetImages.find((item) => item.id === imageId);
refImage.src = imageInfo.src;
refImage.alt = imageInfo.title;

// canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });

// canvas clearing
function clearCanvas() {
    ctx.fillStyle = "#F8FAE3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
clearCanvas();

// drawing
let drawing = false;
let color = "black";
const penSize = document.getElementById("pen-size");
const currentColor = document.getElementById("current-color")
const clearYes = document.getElementById("clear-yes");

function getCanvasScaledCoords(event){
    const canvasBox = canvas.getBoundingClientRect();
    const scaledX = canvas.width / (canvasBox.width - 10);
    const scaledY = canvas.height / (canvasBox.height - 10);
    return[event.offsetX * scaledX, event.offsetY * scaledY]
}

canvas.addEventListener("pointerdown", function(event){
    drawing = true;
    ctx.beginPath();
    const scaledLocation = getCanvasScaledCoords(event);
    ctx.moveTo(scaledLocation[0], scaledLocation[1]);
});

canvas.addEventListener('pointermove', function(event){
    if (drawing) {
        const scaledLocation = getCanvasScaledCoords(event);
        ctx.lineTo(scaledLocation[0], scaledLocation[1]);
        ctx.strokeStyle = color;
        ctx.lineWidth = penSize.value;
        ctx.lineCap = 'round';
        ctx.stroke();
    }
});

canvas.addEventListener('pointerup', function(){
    drawing = false;
});

canvas.addEventListener('pointerleave', function(){
    drawing = false;
});

// controls
const controls = document.getElementById("controls");

controls.addEventListener("click", function(event){
    const swatch = event.target.closest(".swatch");
    if (swatch){
        color = swatch.dataset.color;
        currentColor.style.backgroundColor = color;
    }
});

// modals
const clearCanvasModal = document.getElementById("clear-canvas-modal");
const clearCanvasConfirmation = document.getElementById("clear-canvas-confirmation");
const clearNo = document.getElementById("clear-no")
const exitClear = document.getElementById("exit-clear");

const submitModal = document.getElementById("submit-modal");
const submissionConfirmation = document.getElementById("submission-confirmation");
const submitNo = document.getElementById("submit-no")
const exitSubmission = document.getElementById("exit-submission");


clearCanvasModal.addEventListener("click", function(){
    clearCanvasConfirmation.showModal();
});
clearNo.addEventListener("click", function(){
    clearCanvasConfirmation.close();
});
exitClear.addEventListener("click", function(){
    clearCanvasConfirmation.close();
});
clearYes.addEventListener("click", function(){
    clearCanvas();
    clearCanvasConfirmation.close();
});


submitModal.addEventListener("click", function(){
    submissionConfirmation.showModal();
});
submitNo.addEventListener("click", function(){
    submissionConfirmation.close();
});
exitSubmission.addEventListener("click", function(){
    submissionConfirmation.close();
});
