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

const clearYes = document.getElementById("clear-yes");
clearYes.addEventListener("click", clearCanvas);

// drawing
let drawing = false;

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
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 10;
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