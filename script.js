/**
 * Функция для смены цвета/стадии спелости банана.
 * В реальном проекте здесь бы менялся URL изображения.
 * @param {string} color - Название цвета ('желтый', 'зеленый', 'коричневый').
 */
function changeColor(color) {
    const image = document.getElementById('banana-image');
    const swatches = document.querySelectorAll('.color-swatch');

    // 1. Сброс и установка активной кнопки
    swatches.forEach(swatch => {
        swatch.classList.remove('selected');
        if (swatch.dataset.color === color) {
            swatch.classList.add('selected');
        }
    });

    // 2. Имитация смены изображения
    let imageUrl = '';
    
    switch (color) {
        case 'желтый':
            // Предположим, это URL желтого банана
            imageUrl = 'https://via.placeholder.com/600x400/ffe817/000000?text=Банан+Pro+17+(Желтый)';
            break;
        case 'зеленый':
            // Предположим, это URL зеленого банана
            imageUrl = 'https://via.placeholder.com/600x400/3b7b25/ffffff?text=Банан+Pro+17+(Зеленый)';
            break;
        case 'коричневый':
            // Предположим, это URL коричневого банана
            imageUrl = 'https://via.placeholder.com/600x400/7b5925/ffffff?text=Банан+Pro+17+(Коричневый)';
            break;
        default:
            imageUrl = 'https://via.placeholder.com/600x400?text=Банан+Pro+17';
    }

    image.src = imageUrl;
    
    console.log(`Выбран цвет: ${color}. Изображение обновлено.`);
}

// Убедимся, что при загрузке страницы выбран желтый (по умолчанию)
document.addEventListener('DOMContentLoaded', () => {
    // Выполняем функцию, чтобы убедиться, что изображение соответствует выбранному сватчу
    changeColor('желтый');
});


