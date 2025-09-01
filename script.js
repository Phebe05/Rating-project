const ButtonOne = document.getElementById('ButtonOne');
const ButtonTwo = document.getElementById('ButtonTwo');
const ButtonThree = document.getElementById('ButtonThree');
const ButtonFour = document.getElementById('ButtonFour');
const ButtonFive = document.getElementById('ButtonFive');
const myForm = document.getElementById('myForm');
const response = document.getElementById('response');
const containerId = document.getElementById('containerId');
const ButtonContainerId = document.getElementById('ButtonContainerId');
const countDisplay = document.getElementById('countDisplay');
let totalClicks = 0;
let isClickedOne = false;
let isClickedTwo = false;
let isClickedThree = false;
let isClickedFour = false;
let isClickedFive = false;


myForm.addEventListener('submit', function (event) {
    event.preventDefault();

    response.classList.remove('hidden');
    containerId.remove('container');

});
ButtonOne.addEventListener('click', function () {
    isClickedOne = !isClickedOne;
    if (isClickedOne === true) {
        totalClicks++;
        countDisplay.textContent = '1';
        this.style.backgroundColor = 'white';
    }
    else {
        totalClicks--;
        countDisplay.textContent = '0';
        this.style.backgroundColor = '';
    }

});
ButtonTwo.addEventListener('click', function () {
    isClickedTwo = !isClickedTwo;
    if (isClickedTwo === true) {
        totalClicks++;
        countDisplay.textContent = '2';
        this.style.backgroundColor = 'white';
    }
    else {
        totalClicks--;
        countDisplay.textContent = '0';
        this.style.backgroundColor = '';
    }

});
ButtonThree.addEventListener('click', function () {
    isClickedThree = !isClickedThree;
    if (isClickedThree == true) {
        totalClicks++;
        countDisplay.textContent = '3';
        this.style.backgroundColor = 'white';
    }
    else {
        totalClicks--;
        countDisplay.textContent = '0';
        this.style.backgroundColor = '';
    }

});
ButtonFour.addEventListener('click', function () {
    isClickedFour = !isClickedFour;
    if (isClickedFour == true) {
        totalClicks++;
        countDisplay.textContent = '4';
        this.style.backgroundColor = 'white';
    }
    else {
        totalClicks--;
        countDisplay.textContent = 0;
        this.style.backgroundColor = '';
    }

});
ButtonFive.addEventListener('click', function () {
    isClickedFive = !isClickedFive;
    if (isClickedFive == true) {
        totalClicks++;
        countDisplay.textContent = '5';
        this.style.backgroundColor = 'white';
    }
    else {
        totalClicks--;
        countDisplay.textContent = '0';
        this.style.backgroundColor = '';
    }

});

