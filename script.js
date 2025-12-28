const paragraphs = [
    "typing is a skill that improves with daily practice every word you type trains your fingers and your mind to work together at first your speed may feel slow but accuracy is what truly matters when accuracy improves speed follows naturally with time focus on keeping your hands relaxed and your eyes on the screen instead of the keyboard this habit will strengthen your muscle memory and help you type without thinking about each key",

    "hard work is not always loud or visible most of the real progress happens quietly in daily routines and small efforts that no one sees at the beginning success is built one step at a time through patience and consistency people often quit too early because they expect fast results but those who stay disciplined long enough always see the rewards of their dedication",

    "technology is now a part of almost every aspect of human life from communication to education and entertainment it connects people across the world in ways never possible before but with this power comes responsibility how we use technology today will shape the future of society in positive or negative ways depending on our choices",

    "learning something new always feels uncomfortable in the beginning your brain struggles to adjust and mistakes feel frequent but this struggle is actually a sign of growth every mistake teaches you something valuable those who continue despite failure develop true skill while those who fear mistakes remain stuck at the starting point",

    "focus is becoming one of the rarest skills in the modern world where distractions are everywhere the ability to sit quietly and work on one task without checking messages or social media is a powerful advantage those who master focus can learn faster think deeper and achieve more than those who allow distractions to control their time",

    "confidence is not something you are born with it is something you build through action every time you try something hard and survive the failure your confidence grows slowly real confidence does not come from showing off but from knowing that you can handle problems when they appear",

    "success is not created in one day it is the result of thousands of small choices made consistently over time waking up on time practicing even when tired choosing learning over comfort these small decisions shape your future more than any single big moment ever could",

    "patience is difficult in a world where everything feels instant but real skill real strength and real success all require time those who understand this truth stop rushing the process and start respecting the journey which makes their growth steady and long lasting"
];


// Mode Buttons & Selected Option UI
const second30Btn = document.querySelector(".second30");
const second60Btn = document.querySelector(".second60");
const paraModeBtn = document.querySelector(".paraMode");
const selectedMode = document.querySelector(".modeSelected");
const modeWarningMessage = document.querySelector(".warningMessage");

// Test Contents & UI
const testDisplay = document.querySelector(".testContent");
const timerDisplay = document.querySelector(".timerDisplay");
const testTextArea = document.querySelector(".testText");
const userTextArea = document.querySelector(".userText");
// const startTestBtn = document.querySelector(".startBtn");
const resetTestBtn = document.querySelector(".resetBtn");

// Result Content & UI
const resultDisplay = document.querySelector(".resultDisplay");
const accuracyDisplay = document.querySelector(".accuracy");
const wpmDisplay = document.querySelector(".wpm");
const errorDisplay = document.querySelector(".mistakes");
const restartTestBtn = document.querySelector(".restartBtn");

// Testtext Render Function
function renderTestText() {
    let randomTextIndex = Math.floor(Math.random() * paragraphs.length);
    testTextArea.value = paragraphs[randomTextIndex];
};

renderTestText();

// Prevent copying from userinput
userTextArea.addEventListener("copy", (evnt) => {
    evnt.preventDefault();
});

// Prevent cutting from userinput
userTextArea.addEventListener("cut", (evnt) => {
    evnt.preventDefault();
});

// Prevent pasting from userinput
userTextArea.addEventListener("paste", (evnt) => {
    evnt.preventDefault();
});

// Prevent selecting text from userinput
userTextArea.addEventListener("selectstart", (evnt) => {
    evnt.preventDefault();
});

// Important Variables
let timer;
let second = 0;
let error = 0;
let accuracy;
let wpm;
let totalTestWords = Math.round(testTextArea.value.length / 5);
let totalUserWords = 0;
let start = false;

// Test Start Function
function startTest() {
    let userFirstInput = userTextArea.value.charAt(0);
    let testFirstInput = testTextArea.value.charAt(0);
    if (userFirstInput === testFirstInput &&
        selectedMode.textContent !== " " &&
        selectedMode.textContent !== paraModeBtn.textContent &&
        start === false
    ) {
        timer = setInterval(() => {
            second--;
            timerDisplay.textContent = second;
            if (second === 0) {
                clearInterval(timer);
                testUserInput();
                renderResult();
            };
        }, 1000);

        userTextArea.removeEventListener("input", startTest);
        modeWarningMessage.textContent = " ";
        start = true;
        checkStart();
    } else if (selectedMode.textContent === " ") {
        modeWarningMessage.textContent = "Please a select a mode first";
    };
};

// Prevent all buttons from bug
function checkStart() {
    if (start === true) {
        second30Btn.disabled = true;
        second60Btn.disabled = true;
        paraModeBtn.disabled = true;
        startTestBtn.disabled = true;
    };
};

// Start Button Function (OFF FOR NOW)
// startTestBtn.addEventListener("click", () => {
//     if (selectedMode.textContent === " ") {
//         modeWarningMessage.textContent = "Please select a mode first";
//     } else if (selectedMode.textContent !== " ") {
//         start = true;
//         modeWarningMessage.textContent = " ";
//         timer = setInterval(() => {
//             second--;
//             timerDisplay.textContent = second;
//             if (second === 0) {
//                 clearInterval(timer);
//                 renderResult();
//             };
//         }, 1000);
//         startTestBtn.disabled = true;
//         checkStart();
//     };
// });


// Userinput test function
function testUserInput() {
    let userInput = userTextArea.value;
    let totalTyped = userInput.length;
    let words = Math.round(totalTyped / 5);
    let timeInMinutes = 0;
    if (selectedMode.textContent === second30Btn.textContent) {
        timeInMinutes = 30 / 60;
    };
    if (selectedMode.textContent === second60Btn.textContent) {
        timeInMinutes = 60 / 60;
    };
    wpm = Math.round(words / timeInMinutes);
    let testInput = testTextArea.value;
    for (let i = 0; i < userInput.length; i++) {
        if (userInput[i] !== testInput[i]) {
            error++;
        };
    };
    accuracy = Math.round(((totalTyped - error) / totalTyped) * 100);
};


// Para Mode Display Function
function paraDisplayRender() {
    totalUserWords = Math.round(userTextArea.value.length / 5);
    timerDisplay.textContent = `${totalUserWords} / ${totalTestWords}`;
};

// Mode Functions
paraModeBtn.addEventListener("click", () => {
    modeWarningMessage.textContent = " ";
    selectedMode.textContent = paraModeBtn.textContent;
    paraDisplayRender();
    second30Btn.disabled = false;
    second60Btn.disabled = false;
    paraModeBtn.disabled = true;
});

second30Btn.addEventListener("click", () => {
    modeWarningMessage.textContent = " ";
    selectedMode.textContent = second30Btn.textContent;
    second = 30;
    timerDisplay.textContent = second;
    second30Btn.disabled = true;
    second60Btn.disabled = false;
    paraModeBtn.disabled = false;
});

second60Btn.addEventListener("click", () => {
    modeWarningMessage.textContent = " ";
    selectedMode.textContent = second60Btn.textContent;
    second = 60;
    timerDisplay.textContent = second;
    second30Btn.disabled = false;
    second60Btn.disabled = true;
    paraModeBtn.disabled = false;
});

// Render Result Function
function renderResult() {
    testDisplay.style.display = "none";
    resultDisplay.style.display = "block";
    accuracyDisplay.textContent = `Accuracy : ${accuracy}%`;
    wpmDisplay.textContent = `WPM(Speed) : ${wpm}`;
    errorDisplay.textContent = `Mistakes : ${error}`;
};

// Restart Button Function
restartTestBtn.addEventListener("click", () => {
    clearInterval(timer);
    start = false;
    selectedMode.textContent = "";
    timerDisplay.textContent = "";
    // startTestBtn.disabled = false;
    paraModeBtn.disabled = false;
    second30Btn.disabled = false;
    second60Btn.disabled = false;
    testDisplay.style.display = "flex";
    resultDisplay.style.display = "none";
    userTextArea.value = "";
    renderTestText();
    error = 0;
});

// Reset Button Function
let rotatedeg = 0;
resetTestBtn.addEventListener("click", () => {
    userTextArea.value = "";
    renderTestText();
    start = false;
    // startTestBtn.disabled = false;
    paraModeBtn.disabled = false;
    second30Btn.disabled = false;
    second60Btn.disabled = false;
    clearInterval(timer);
    second = 0;
    error = 0;
    selectedMode.textContent = " ";
    timerDisplay.textContent = " ";
    rotatedeg += 360;
    let resetBtnIcon = resetTestBtn.querySelector("i");
    resetBtnIcon.style.transition = "0.4s ease";
    resetBtnIcon.style.transform = `rotate(${rotatedeg}deg)`;
});

// On type start function
userTextArea.addEventListener("input", startTest);
