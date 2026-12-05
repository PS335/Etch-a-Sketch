const container = document.querySelector("#container");
const heading = document.querySelector("#boardName");
const theBoard = document.querySelector("#etchBoard");
const resizeButton = document.querySelector("#resizeBtn");
const colorPallet = ['#d00', '#f5d', '#eb3','#4ed','#cad','#832acd',
     '#16e', '#b1d','#5e2'];

     function randomColor(){
        return colorPallet[Math.floor(Math.random() * colorPallet.length)];
     }

function createGrid(enteredValue){
    theBoard.replaceChildren();
for(let i = 0; i < enteredValue * enteredValue; i++){
    let pixelSize = (100 / enteredValue) -0.3;
    let pixel = document.createElement("div");
    pixel.classList.add("aPixel");
    pixel.style.flexBasis = `${pixelSize}%`;
    pixel.style.height = `${pixelSize}%`;
    theBoard.appendChild(pixel);
}
}
theBoard.addEventListener("mouseover", (event) => {
    const pixel = event.target;
    if (!pixel.classList.contains("aPixel")) return;

    const color = randomColor();
    pixel.style.backgroundColor = color;
    pixel.style.boxShadow = `0 0 10px ${color}`;
    pixel.style.opacity = 1;
});
createGrid(25);


const popUp = document.querySelector(".popup");
popUp.hidden = true;
const inputSize= document.querySelector("#gridSize");
const closeBtn = document.querySelector(".cancelBtn");
const createBtn = document.querySelector(".createBtn");
resizeButton.addEventListener("click",()=>{
    popUp.hidden = false;
    inputSize.value = "";
    resizeButton.disabled = false;
});
createBtn.addEventListener("click", ()=>{
let newGridSize = inputSize.value;
if(newGridSize >= 1 && newGridSize <= 100) {
    createGrid(newGridSize)
     popUp.hidden = true;
    }
else alert("Enter number between 0 and 100");
});

closeBtn.addEventListener("click", () => popUp.hidden = true);
