// Wait for the entire webpage to load before running the script
document.addEventListener('DOMContentLoaded', (event) => {

    // Find the button with the id 'loveButton' in our HTML
    const loveButton = document.getElementById('loveButton');

    // Add an 'event listener' that waits for a click on the button
    loveButton.addEventListener('click', () => {
        // When the button is clicked, show a sweet alert message
        alert('I Love You, Rimjhim! ❤️ You are the best thing that ever happened to me.');
    });

});