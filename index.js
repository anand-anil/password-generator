const characters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];
let randPasswordOne = "";
let randIndexdOne = 0;
let randPasswordTwo = "";
let randIndexdTwo = 0;
let firstPasswordEl = document.getElementById("first-password");
let secondPasswordEl = document.getElementById("second-password");
function randPasswordGenerator() {
  if (
    (firstPasswordEl.textContent === "") &
    (secondPasswordEl.textContent === "")
  ) {
    for (let i = 0; i <= 16; i++) {
      randIndexdOne = Math.floor(Math.random() * characters.length);
      randPasswordOne = characters[randIndexdOne] + randPasswordOne;
      randIndexdTwo = Math.floor(Math.random() * characters.length);
      randPasswordTwo = characters[randIndexdTwo] + randPasswordTwo;
    }
    firstPasswordEl.textContent = randPasswordOne;
    secondPasswordEl.textContent = randPasswordTwo;
  }
}

function reset() {
  firstPasswordEl.textContent = "";
  secondPasswordEl.textContent = "";
  randPasswordOne = "";
  randPasswordTwo = "";
}
