
   // JavaScript to create the sliding effect
const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;

let currentIndex = 0;

function showNextSlide() {
    currentIndex++;
    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }
    const offset = -currentIndex * 100; // Move slides by -100%, -200%, etc.
    slides.style.transform = `translateX(${offset}%)`;
}

// Change slide every 3 seconds
setInterval(showNextSlide, 3000);


// Select the slider container and arrow buttons
const slider = document.getElementById("slider");
const slideLeft = document.getElementById("slideLeft");
const slideRight = document.getElementById("slideRight");

// Scroll Left
slideLeft.addEventListener("click", () => {
    slider.scrollBy({
        left: -300, // Adjust the scroll amount as per card width
        behavior: "smooth",
    });
});

// Scroll Right
slideRight.addEventListener("click", () => {
    slider.scrollBy({
        left: 300, // Adjust the scroll amount as per card width
        behavior: "smooth",
    });
});

// <---********wishlist*****------------->>
// Initial counts
let wishlistCount = 5;
let cartCount = 3;

// Function to update badges
function updateBadges() {
    const wishlistBadge = document.getElementById("wishlist-badge");
    const cartBadge = document.getElementById("cart-badge");

    // Update Wishlist badge
    if (wishlistCount > 0) {
        wishlistBadge.textContent = wishlistCount;
        wishlistBadge.classList.remove("hidden");
    } else {
        wishlistBadge.classList.add("hidden");
    }

    // Update Cart badge
    if (cartCount > 0) {
        cartBadge.textContent = cartCount;
        cartBadge.classList.remove("hidden");
    } else {
        cartBadge.classList.add("hidden");
    }
}

// Example: Modify counts dynamically
wishlistCount = 0; // Example: User clears wishlist
cartCount = 7; // Example: Items added to cart
updateBadges();







let customSlideIndex = 0;

// Function to move to the next or previous slide
function moveCustomSlide(direction) {
    const images = document.querySelectorAll('.custom-slider-images img');
    const totalSlides = images.length;
    
    // Update slideIndex based on the direction (1 for next, -1 for previous)
    customSlideIndex += direction;
    
    // Loop the slides (if last, go to first and vice versa)
    if (customSlideIndex >= totalSlides) {
        customSlideIndex = 0;
    } else if (customSlideIndex < 0) {
        customSlideIndex = totalSlides - 1;
    }

    // Apply the transform to shift the images
    const sliderContainer = document.querySelector('.custom-slider-images');
    const offset = -customSlideIndex * 100; // Move left by 100% for each slide
    sliderContainer.style.transform = `translateX(${offset}vw)`; // Change to vw to move full screen width
}

// Automatically move the slide every 10 seconds (10000 milliseconds)
setInterval(function() {
    moveCustomSlide(1); // Move to the next slide
}, 10000);

// Ensure the images are loaded and then start the slider animation
window.onload = () => {
    const sliderContainer = document.querySelector('.custom-slider-images');
    sliderContainer.style.transition = "transform 0.5s ease-in-out"; // Add transition for smooth effect
};


/* <------******puffer section start details****----------> */
document.querySelectorAll('.size-box').forEach(box => {
    box.addEventListener('click', function() {
        // Remove 'selected' class from all boxes
        document.querySelectorAll('.size-box').forEach(b => b.classList.remove('selected'));

        // Add 'selected' class to clicked box
        this.classList.add('selected');
    });
});


document.querySelectorAll('.rating-stars i').forEach((star, index) => {
    star.addEventListener('click', function() {
        // Remove the selected class from all stars
        document.querySelectorAll('.rating-stars i').forEach(s => s.classList.remove('selected'));
        
        // Add the selected class to the clicked star
        for (let i = 0; i <= index; i++) {
            document.querySelectorAll('.rating-stars i')[i].classList.add('selected');
        }
    });
});



