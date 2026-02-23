// ===== РАБОТА С DOM =====
// document - глобальный объект, который представляет всю загруженную страницу
document.addEventListener('DOMContentLoaded', function() {
    // Получаем элементы через методы объекта document
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Переменные для управления слайдером
    let currentIndex = 0;
    const totalSlides = slides.length;
    const visibleSlides = 4; // Количество видимых слайдов
    
    // Функция обновления позиции слайдера
    function updateSlider() {
        const slideWidth = slides[0].offsetWidth + 30; // ширина слайда + отступ
        const newPosition = -currentIndex * slideWidth;
        
        // Изменяем свойство transform через объект style
        slider.style.transform = `translateX(${newPosition}px)`;
        
        // Обновляем активный класс
        slides.forEach((slide, index) => {
            if (index >= currentIndex && index < currentIndex + visibleSlides) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        
        // Блокируем кнопки на краях (как в документе - назначаем обработчики событий)
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= totalSlides - visibleSlides;
    }
    
    // Обработчик события для кнопки "вперед"
    nextBtn.addEventListener('click', function() {
        if (currentIndex < totalSlides - visibleSlides) {
            currentIndex++;
            updateSlider();
        }
    });
    
    // Обработчик события для кнопки "назад"
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    
    // Инициализация слайдера
    updateSlider();
    
    // Обработка изменения размера окна
    window.addEventListener('resize', updateSlider);
});