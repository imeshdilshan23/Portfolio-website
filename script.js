/* 
   1. MOBILE NAVIGATION TOGGLE
   ========================================================
*/
// We first grab the elements from the DOM (Document Object Model)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

// We listen for a click event on the hamburger icon
hamburger.addEventListener('click', () => {
    // When clicked, toggle the 'active' class on the navigation box
    // This allows the nav menu to slide in from the right 
    navLinks.classList.toggle('active');

    // Toggle a class to make the hamburger turn into an 'X' (Optional animation via CSS)
    hamburger.classList.toggle('toggle');
});

// For better UX: Close the sliding menu automatically when any link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});


/* 
   2. FORM SUBMISSION WITHOUT BACKEND (Fake Success)
   ========================================================
*/
const form = document.getElementById('contact-form');
const successMessageDiv = document.getElementById('form-message');

// Intercept the default submit action
form.addEventListener('submit', function (e) {
    // e.preventDefault() stops the page from reloading, which is the default behavior.
    e.preventDefault();

    // Simulate an action (e.g. sending data to server)
    // 1. Show the user a success text
    successMessageDiv.textContent = "Done! Your message has been received.";

    // Add the CSS 'show' class to remove default 'display: none'
    successMessageDiv.classList.add('show');

    // 2. Clear out the fields from the form now that it's submitted
    form.reset();

    // 3. Optional: Make the success message disappear after 4 seconds
    setTimeout(() => {
        successMessageDiv.classList.remove('show');
    }, 4000); // Time in milliseconds
});

/* 
   3. ABOUT SECTION TABS
   ========================================================
*/
const tablinks = document.querySelectorAll(".tab-link");
const tabcontents = document.querySelectorAll(".tab-contents");

// This function dynamically toggles active classes for the tabs
function opentab(tabname) {
    // 1. Remove active states from all tabs
    for (let tablink of tablinks) {
        tablink.classList.remove("active");
    }
    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    // 2. Add active states to clicked tab and targeted content
    event.currentTarget.classList.add("active");
    document.getElementById(tabname).classList.add("active-tab");
}
