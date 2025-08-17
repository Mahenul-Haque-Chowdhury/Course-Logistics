// Smooth scroll for anchor links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only handle anchor links starting with #
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
        // Let regular links (like .html files) work normally
    });
});

// Smooth scroll for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Trigger animations after short delay
    setTimeout(() => {
        document.querySelector('.contact-intro h1').style.opacity = 0;
        document.querySelector('.contact-intro p').style.opacity = 1;
        document.querySelector('.contact-form').style.opacity = 1;
        
        // Animate form elements
        const formElements = document.querySelectorAll('.form-row, .form-radio-group, .privacy-agreement, .btn-primary');
        formElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = 1;
            }, 500 + (index * 100));
        });
    }, 300);
});




/* Index page loading screen*/

document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const images = Array.from(document.images);
    
    // Determine which background images are needed based on page content
    const backgroundImageUrls = [];
    if (document.querySelector('.hero')) {
        backgroundImageUrls.push('images/background.jpg');
    }
    if (document.querySelector('.contact-hero')) {
        backgroundImageUrls.push('images/backcontact.jpg');
    }

    let imagesToLoad = images.length + backgroundImageUrls.length;
    let loadedCount = 0;

    function imageLoaded() {
        loadedCount++;
        if (loadedCount === imagesToLoad) {
            loadingScreen.classList.add('hide');
        }
    }

    // If no images to load, hide immediately
    if (imagesToLoad === 0) {
        loadingScreen.classList.add('hide');
        return;
    }

    // Track regular images
    images.forEach(img => {
        if (img.complete) {
            imageLoaded();
        } else {
            img.addEventListener('load', imageLoaded);
            img.addEventListener('error', imageLoaded);
        }
    });

    // Track background images
    backgroundImageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
        img.onload = imageLoaded;
        img.onerror = imageLoaded;
    });
});


// Price Inquiry Toggle

document.addEventListener('DOMContentLoaded', function() {
    const priceOptions = document.getElementById('price-options');
    
    function handlePriceInquiry() {
        const isPricing = document.querySelector('input[name="reason"]:checked')?.value === "pricing";
        
        // Toggle visibility with animation
        priceOptions.classList.toggle('visible', isPricing);
        
        // Toggle required attributes
        const inputs = priceOptions.querySelectorAll('input');
        inputs.forEach(input => {
            input.required = isPricing;
            input.parentElement.style.display = isPricing ? 'block' : 'none';
        });

        // Add error handling
        if(isPricing) {
            inputs.forEach(input => {
                input.addEventListener('invalid', () => {
                    input.style.borderColor = '#ff4444';
                    input.nextElementSibling?.remove();
                    input.insertAdjacentHTML('afterend', 
                        '<div class="error-message" style="color: #ff4444; font-size: 0.8rem; margin-top: 5px;">This field is required</div>');
                });
            });
        }
    }

    document.querySelectorAll('input[name="reason"]').forEach(radio => {
        radio.addEventListener('change', handlePriceInquiry);
    });

    // Initial check
    handlePriceInquiry();
});