// toggle
const toggleFunction = (id) => {
  const boxes = document.getElementsByClassName("msg-box");

  for (let box of boxes) {
    box.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
};

document.getElementById("btn-1").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-1')
});
document.getElementById("btn-2").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-2')
});
document.getElementById("btn-3").addEventListener("click", () => {
  toggleFunction("leason3");
  activateButton('btn-3')
});
document.getElementById("btn-4").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-4')
});
document.getElementById("btn-5").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-5')
});
document.getElementById("btn-6").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-6')
});
document.getElementById("btn-7").addEventListener("click", () => {
  toggleFunction("no-lesson");
  activateButton('btn-7')
});

// sound
const pronounceWord = (id) => {
  const card = document.getElementById(id);
  const word = card.querySelector("h2").innerText;

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
};

document.getElementById("sound1").addEventListener("click", () => {
  pronounceWord("card1");
});
document.getElementById("sound2").addEventListener("click", () => {
  pronounceWord("card2");
});
document.getElementById("sound3").addEventListener("click", () => {
  pronounceWord("card3");
});
document.getElementById("sound4").addEventListener("click", () => {
  pronounceWord("card4");
});
document.getElementById("sound5").addEventListener("click", () => {
  pronounceWord("card5");
});
document.getElementById("sound6").addEventListener("click", () => {
  pronounceWord("card6");
});


// active button
function activateButton(id) {
    const buttons = document.getElementsByClassName("btn");

    for (const btn of buttons) {
        btn.classList.add("bg-white"); 
    }

    const activeBtn = document.getElementById(id);
    activeBtn.classList.remove("bg-white");
    activeBtn.classList.add("bg-blue-100"); 
}
