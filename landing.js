
    // 1. Find the form
    const myForm = document.getElementById('regForm');
    const successBox = document.getElementById('success-message');

    // 2. Listen for the "Get Started" click
    myForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop the page from reloading
        successBox.style.display = 'flex'; // Show the Thank You box
    });

    // 3. Close the box when "Close" is clicked
    function closeSuccess() {
        successBox.style.display = 'none';
    }
