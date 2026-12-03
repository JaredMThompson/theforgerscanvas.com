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

canvas.addEventListener("mousedown", function(event){
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
});

canvas.addEventListener('mousemove', function(event){
    if (drawing) {
        ctx.lineTo(event.offsetX, event.offsetY);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.stroke();
    }
});

canvas.addEventListener('mouseup', function(){
    drawing = false;
});

canvas.addEventListener('mouseleave', function(){
    drawing = false;
});