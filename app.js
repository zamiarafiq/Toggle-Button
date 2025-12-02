// select the toggle button
let toggleButton = document.getElementById('toggleButton');

// track current mode (default is light mode)
let isDarkMode = false;

// add event listener to the toggle button
toggleButton.addEventListener('click', () => {
    if (!isDarkMode) {
        // switch to dark mode
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
        toggleButton.textContent = 'Switch to Light Mode';
    }
    else {
        // switch to light mode
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        toggleButton.textContent = 'Switch to Dark Mode';
    }

    isDarkMode = !isDarkMode; // toggle mode
});
