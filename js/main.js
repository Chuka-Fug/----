const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');
const sliders = document.querySelectorAll('.slide');


let currentIndex = 0;

function updateSlider() {
    console.log('обновляем слайдер, текущий индекс:', currentIndex);
    sliders.forEach((slider, index) => {
        slider.classList.remove('active', 'previous', 'next');
        console.log('обрабатываем слайд №', index)

        if (index === currentIndex) {
            slider.classList.add('active');
            console.log('слайд №',index, 'стал активным');
        } else if (index === (currentIndex - 1 + sliders.length) % sliders.length) {
            slider.classList.add('previous');
            console.log('слайд №',index, 'стал предыдущим');
        } else if (index === ( currentIndex + 1) % sliders.length) {
            slider.classList.add('next');
            console.log('слайд №',index, 'стал слудующим');
        }
    });
}

leftBtn.addEventListener('click', () => {
    console.log('левая кнопка нажата');
    currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
    updateSlider();
});

rightBtn.addEventListener('click', () => {
    console.log('правая кнопка нажата');
    console.log('текущий currentIndex:' , currentIndex);
    console.log('длинна массива слайдера ', sliders.length);
    currentIndex = (currentIndex + 1 ) % sliders.length;
    updateSlider();
});

updateSlider();
