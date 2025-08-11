function diceRoll() {
  const trophySVG = `
<svg xmlns="http://www.w3.org/2000/svg" class="trophy-icon" width="40" height="40" fill="gold" viewBox="0 0 24 24">
  <path d="M20 4h-3V2H7v2H4v4c0 2.66 2.34 4.8 5 4.98V16H8v2h8v-2h-1v-3.02c2.66-.18 5-2.32 5-4.98V4zm-2 4c0 1.65-1.35 3-3 3s-3-1.35-3-3V6h6v2zM6 8V6h6v2c0 1.65-1.35 3-3 3S6 9.65 6 8z"/>
</svg>
`;
  const dice1 = Math.ceil(Math.random() * 6);
  const dice2 = Math.ceil(Math.random() * 6);
  let winner;
  if (dice1 > dice2) {
    document.querySelector("h2").innerHTML = `${trophySVG} Winner : 1 `;
  } else if (dice1 < dice2) {
    document.querySelector("h2").innerHTML = `Winner : 2 ${trophySVG}  `;
  } else {
    document.querySelector("h2").textContent = "Draw";
  }
  document
    .querySelector(".dice")
    .lastElementChild.setAttribute("src", diceSelectorInLoop(dice1));
  document
    .querySelector(".dice")
    .nextElementSibling.lastElementChild.setAttribute(
      "src",
      diceSelectorInLoop(dice2)
    );
}
///for dice img selection - loop
function diceSelectorInLoop(a) {
  for (var i = 1; i < 7; i++) {
    if (i == a) {
      var diceImg = "./images/dice" + i + ".png";
    }
  }
  return diceImg;
}
diceRoll();
const audio = new Audio("dice-142528.mp3");
document.addEventListener("keydown", function (event) {
  if (event.key == "Enter" || event.key == " ") {
    audio.currentTime = 0;
    audio.play();
    setTimeout(() => location.reload(), 1000);
  }
});

document.querySelector("button").addEventListener("click", function () {
  audio.currentTime = 0;
  audio.play();
  setTimeout(() => location.reload(), 1000);
});
