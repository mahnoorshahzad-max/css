const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;

        // Toggle current accordion
        content.style.maxHeight = content.style.maxHeight 
            ? null 
            : content.scrollHeight + "px";

        // Close other accordions
        accordionHeaders.forEach(otherHeader => {
            if(otherHeader !== header) {
                otherHeader.nextElementSibling.style.maxHeight = null;
            }
        });
    });
});

