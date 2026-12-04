const heading = document.querySelector("#boardName");
const theBoard = document.querySelector("#etchBoard");
const colorPallet = ['#d00', '#f5d', '#eb3','#4ed','#cad','#432acd',
     '#11e', '#71d','#5e2'];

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

