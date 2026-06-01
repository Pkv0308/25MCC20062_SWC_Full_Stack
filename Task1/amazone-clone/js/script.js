// 1. Select the HTML elements we want to interact with
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

// 2. Create a function to OPEN the menu
function openMenu() {
    sidebar.classList.add('active');   // Slides the menu in
    overlay.classList.add('active');   // Shows the dark background
    document.body.style.overflow = 'hidden'; // Stops the main page from scrolling
}

// 3. Create a function to CLOSE the menu
function closeMenu() {
    sidebar.classList.remove('active'); // Slides the menu out
    overlay.classList.remove('active'); // Hides the dark background
    document.body.style.overflow = 'auto'; // Allows the main page to scroll again
}

// 4. Connect the clicks to the functions (Event Listeners)
menuBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu); // Closes menu if you click the dark background

/* --- Phase 5B: Hero Banner Carousel --- */

// 1. Create a list (an Array) of image URLs. 
// Arrays use square brackets [] and count starting from 0.
const bannerImages = [
    'url("https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg")', // Image 0 (Default)
    'url("https://m.media-amazon.com/images/I/71Ie3JXGfWL._SX3000_.jpg")', // Image 1
    'url("https://m.media-amazon.com/images/I/81KkrQWEHIL._SX3000_.jpg")'  // Image 2
];

// 2. A variable to remember which image number we are currently showing.
let currentImageIndex = 0;

// 3. Find our HTML elements
const heroBanner = document.querySelector('.hero-banner');
const leftBtn = document.getElementById('banner-left');
const rightBtn = document.getElementById('banner-right');

// 4. Function to switch to the NEXT image
function showNextImage() {
    // Add 1 to our current number
    currentImageIndex = currentImageIndex + 1;
    
    // If we go past the end of our list, loop back around to 0
    if (currentImageIndex >= bannerImages.length) {
        currentImageIndex = 0;
    }
    
    // Change the CSS background image to the new one in our list
    heroBanner.style.backgroundImage = bannerImages[currentImageIndex];
}

// 5. Function to switch to the PREVIOUS image
function showPrevImage() {
    // Subtract 1 from our current number
    currentImageIndex = currentImageIndex - 1;
    
    // If we go below 0, loop to the very last image in the list
    if (currentImageIndex < 0) {
        currentImageIndex = bannerImages.length - 1; // .length - 1 gets the last item
    }
    
    heroBanner.style.backgroundImage = bannerImages[currentImageIndex];
}

// 6. Connect our buttons to the functions
rightBtn.addEventListener('click', showNextImage);
leftBtn.addEventListener('click', showPrevImage);