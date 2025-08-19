// DEV NOTE: As a precaution, close premiere when editing this file
// to avoid caching bugs


/* CS INTERFACE */

const csInterface = new CSInterface();


/* AUTOTEXT BUTTONS */

const autoButton = document.getElementById("btn__effect__auto");
autoButton.addEventListener('click', () => {
    csInterface.evalScript('autoText()')
});

/* COLOR BUTTONS */

const redButton = document.getElementById("btn__red");
redButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(255, 0, 0)')
})

const rainbowButton = document.getElementById("btn__rainbow");
rainbowButton.addEventListener('click', () => {
    csInterface.evalScript('textRainbow()')
})

const greenButton = document.getElementById("btn__green");
greenButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(0, 255, 0)')
})

const yellowButton = document.getElementById("btn__yellow");
yellowButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(255, 255, 0)')
})

const blueButton = document.getElementById("btn__blue");
blueButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(0, 255, 255)')
})

const pinkButton = document.getElementById("btn__pink");
pinkButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(255, 0, 255)')
})

const whiteButton = document.getElementById("btn__white");
whiteButton.addEventListener('click', () => {
    csInterface.evalScript('textColor(255, 255, 255)')
})

/* NEW COLOR BUTTON */

const colorPicker = document.getElementById("colorPicker");

const colorPickerBtn = document.getElementById("colorPickerBtn");
colorPickerBtn.addEventListener('click', () => {
    colorPicker.click();
})

const newColorButton = document.getElementById("btn__newcolor");
newColorButton.addEventListener('click', () => {

    // HTML elements
    const selectedColor = colorPicker.value;
    const container = document.getElementById("color__button__container");
    const newDiv = document.createElement('button');
    const referenceDiv = document.getElementById("color__button__gap");

    // parse RGB info
    const r = parseInt(selectedColor.slice(1,3), 16);
    const g = parseInt(selectedColor.slice(3,5), 16);
    const b = parseInt(selectedColor.slice(5,7), 16);

    // Store RGB info
    newDiv.dataset.r = r;
    newDiv.dataset.g = g;
    newDiv.dataset.b = b;

    // Configure new div
    newDiv.classList.add('color__button');
    newDiv.style.backgroundColor = selectedColor;
    newDiv.addEventListener('click', () => {
        csInterface.evalScript(`textColor(${r}, ${g}, ${b})`);
    });
    newDiv.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        newDiv.remove();
    });


    container.insertBefore(newDiv, referenceDiv);

})


/* EFFECT BUTTONS */

const blurButton = document.getElementById("btn__effect__blur");
blurButton.addEventListener('click', () => {
    csInterface.evalScript('textBlur()');
})

const bounceButton = document.getElementById("btn__effect__bounce");
bounceButton.addEventListener('click', () => {
        csInterface.evalScript('textBounce()');
})

const zoomButton = document.getElementById("btn__effect__zoom");
zoomButton.addEventListener('click', () => {
        csInterface.evalScript('textZoom()');
})

const fadeButton = document.getElementById("btn__effect__fade");
fadeButton.addEventListener('click', () => {
        csInterface.evalScript('textFade()');
})

const blinkButton = document.getElementById("btn__effect__blink");
blinkButton.addEventListener('click', () => {
        csInterface.evalScript('textBlink()');
})


/* CANCEL BUTTONS */

const cancelButton = document.getElementById("btn__effect__cancel");
cancelButton.addEventListener('click', () => {
        csInterface.evalScript('textCancel()');
})