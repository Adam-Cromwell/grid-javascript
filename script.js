const box = document.createElement("div"); //create a new element

box.classList.add("box"); //assigned a class to that element

const squareSize = 16; // PIXEL 16px

// use  Math.floor to round the number

const cols = Math.floor(window.innerWidth / squareSize); //columns
const row = Math.floor(window.innerHeight / squareSize); //horizontal lines

const totalSquares = cols * row;

// create a random color, the with hue = math.floor .... = 359 colors

function getRandomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 100%, 70%)`; // this line eg: hue 120, saturation 100%, lightness= 70%
} // the angel in the wheel determinate what color will be

// create a full grid in the screen
for (let i = 0; i < totalSquares; i++) {
  const pixel = document.createElement("div");
  pixel.style.width = `${squareSize}px`; // added
  pixel.style.height = `${squareSize}px`; // added
  pixel.style.backgroundColor = "beige"; // added
  pixel.style.border = "1px solid #ddd"; // optional, for better visibility

  box.appendChild(pixel);

  pixel.addEventListener("mouseover", function () {
    //add and eventListener, random color if the mouse is over the square
    pixel.style.backgroundColor = getRandomColor();
  });

  pixel.addEventListener("mouseout", function () {
    // add and eventListener, return to the original color if the mouse is out the square
    pixel.style.backgroundColor = "beige";
  });
}

document.body.appendChild(box); //add the box element to the body in html

// set grid layout style on the box
box.style.display = "grid"; // added
box.style.gridTemplateColumns = `repeat(${cols}, ${squareSize}px)`; // added
box.style.gridTemplateRows = `repeat(${row}, ${squareSize}px)`; // added

// function for the onclick event in the html, asking two numbers

function newGrid() {
  const columns = prompt("Enter the numbers of columns:");
  const rows = prompt("Enter the numbers of rows:");

  const a = parseFloat(columns);
  const b = parseFloat(rows);

  if (isNaN(a) || isNaN(b)) {
    alert("Please enter a valid numbers: ");
    return;
  } else if (a <= 0 && b <= 0) {
    alert("Please enter positive numbers only");
    return;
  } else if (!Number.isInteger(a) || !Number.isInteger(b)) {
    alert("Please enter whole numbers only (no decimals)");
    return;
  }

  box.innerHTML = ""; //clean the html

  box.style.gridTemplateColumns = `repeat(${a}, ${squareSize}px)`;
  box.style.gridTemplateRows = `repeat(${b}, ${squareSize}px)`;

  const total = a * b;

  for (let i = 0; i < total; i++) {
    const pixel = document.createElement("div"); // create a div that will contain the variable pixel
    pixel.style.width = `${squareSize}px`; // 16px
    pixel.style.height = `${squareSize}px`;
    pixel.style.backgroundColor = "beige";
    pixel.style.border = "1px solid #ddd";

    box.appendChild(pixel);

    pixel.addEventListener("mouseover", function () {
      pixel.style.backgroundColor = getRandomColor();
    });

    pixel.addEventListener("mouseout", function () {
      pixel.style.backgroundColor = "beige";
    });
  }
}
