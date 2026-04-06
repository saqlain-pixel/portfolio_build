const swiper = new Swiper('.mySwiper', {
    direction: 'horizontal',
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    a11y: {
        prevSlideMessage: 'Previous slide',
        nextSlideMessage: 'Next slide',
    },
});
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        swiper.slidePrev();
    } else if (event.key === 'ArrowRight') {
        swiper.slideNext();
    }
});