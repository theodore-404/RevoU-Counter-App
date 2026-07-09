const minusButton = document.getElementById('minusButton');
const plusButton = document.getElementById('plusButton');
const counter = document.getElementById('counter');
const resetButton = document.getElementById('resetButton');

let count = 0;

function updateCounter() {
    counter.textContent = count;
}

updateCounter();

minusButton.addEventListener('click', function () {
    count = count - 1;
    updateCounter();
});

plusButton.addEventListener('click', function () {
    count = count +1;
    updateCounter();
});

resetButton.addEventListener('click', function() {
    count = 0;
    updateCounter();
});