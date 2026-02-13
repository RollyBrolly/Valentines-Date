const yesBtn = document.getElementById("yesbtn");
const noBtn = document.getElementById("nobtn");
const question = document.getElementById("question");
const message = document.getElementById("test");
const letter = document.getElementById("letter");
const dateBtn = document.getElementById("dateBtn");
const popUp = document.getElementById("popUp");
const closebtn = document.querySelector(".close"); // fixed
const choiceButtons = document.querySelectorAll(".choiceBtn"); // all choice buttons
const response = document.getElementById("responseMessage");
const customInput = document.getElementById("customDateInput");
const submitCustom = document.getElementById("submitCustom");


let yesGrow = 1;

// YES button growth effect
yesBtn.style.position = "relative";
yesBtn.style.transformOrigin = "center center";
yesBtn.style.transition = "transform 0.3s ease";

// NO button makes YES grow
noBtn.addEventListener("click", () => {
    yesGrow += 0.2; // smaller increment so it doesn't explode
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesGrow})`;
});

// YES button click
yesBtn.addEventListener("click", () => {
    question.style.display = "none";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    letter.style.display = "flex";
    dateBtn.style.display = "flex";
});

// Show pop-up
dateBtn.onclick = () => {
    popUp.style.display = "block";
    letter.style.display = "none";
    dateBtn.style.display = "none";
};

// Close pop-up
closebtn.onclick = () => {
    popUp.style.display = "none";
    letter.style.display = "flex";
    dateBtn.style.display = "flex";
};

// Click outside popup to close
window.onclick = (event) => {
    if (event.target == popUp) {
        popUp.style.display = "none";
        letter.style.display = "flex";
        dateBtn.style.display = "flex";
    }
};

// Interactive choice buttons (dynamic)
choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const choice = button.textContent;
        response.textContent = `Nice I'll see you at ${choice} Can't wait love love ko!`;

    });
});
submitCustom.addEventListener("click", () => {
    const customDate = customInput.value.trim();
    if (customDate === "") {
        response.textContent = "Type something first love love";
        return;
    }

    response.textContent = `Okie we'll go to "${customDate}" I'll see you there!`;

    // Optional: clear input after submission
    customInput.value = "";
});