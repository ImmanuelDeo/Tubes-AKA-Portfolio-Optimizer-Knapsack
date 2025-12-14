// Utility function to optimize images for better performance
export const optimizeImage = (src, width, height) => {
    // For now, we'll just return the src since we're using local images
    // In a production environment, you might want to use a service like Cloudinary
    return src;
};

// Function to create responsive image sources
export const getResponsiveImageSrc = (baseSrc) => {
    // Return the base source for now
    // In a production environment, you might want to generate multiple sizes
    return baseSrc;
};

// Function to lazy load images
export const lazyLoadImage = (imageElement) => {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    imageObserver.observe(imageElement);
};