
// JavaScript Start

const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const heartLoader = document.querySelector(".cssload-main");

const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// Make the No button run away
noBtn.addEventListener("mouseover", () => {
  const maxX = questionContainer.offsetWidth - noBtn.offsetWidth;
  const maxY = questionContainer.offsetHeight - noBtn.offsetHeight;

  const newX = Math.floor(Math.random() * Math.max(maxX, 1));
  const newY = Math.floor(Math.random() * Math.max(maxY, 1));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

// Yes button
yesBtn.addEventListener("click", () => {

  questionContainer.style.display = "none";

  heartLoader.style.display = "block";

  setTimeout(() => {

    heartLoader.style.display = "none";

    resultContainer.style.display = "flex";

  }, 3000);

});

// JavaScript End
