const display = document.getElementById("display");
const calcSection = document.getElementById("calcSection");
const historySection = document.getElementById("historySection");
const historyList = document.getElementById("historyList");
const toggleBtn = document.getElementById("toggleBtn");
const titleText = document.getElementById("titleText");
const pageTitle = document.getElementById("pageTitle");

let showingHistory = false;

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let expr = display.value;
        let result = eval(expr);
        display.value = result;

        const li = document.createElement("li");
        li.textContent = `${expr} = ${result}`;
        historyList.prepend(li);
    } catch {
        display.value = "Error";
    }
}

function toggleView() {
    showingHistory = !showingHistory;

    if (showingHistory) {
        calcSection.style.display = "none";
        historySection.style.display = "block";
        toggleBtn.textContent = "Calculator";
        titleText.textContent = "History";
        pageTitle.textContent = "History";
    } else {
        calcSection.style.display = "block";
        historySection.style.display = "none";
        toggleBtn.textContent = "History";
        titleText.textContent = "Calculator";
        pageTitle.textContent = "Calculator";
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calculate();
});
