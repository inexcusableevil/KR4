class AnalogClock {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.digitalTimeElement = document.getElementById('digitalTime');
        
        // Размеры canvas
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.centerX = this.width / 2;
        this.centerY = this.height / 2;
        this.radius = Math.min(this.centerX, this.centerY) - 20;
        
        // Текущее время
        this.currentTime = new Date();
        
        // Запуск анимации
        this.animate();
    }

    // Отрисовка циферблата
    drawFace() {
        const ctx = this.ctx;
        
        // Основной круг
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Центральная точка
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, 8, 0, 2 * Math.PI);
        ctx.fillStyle = '#e74c3c';
        ctx.fill();
    }

    // Отрисовка цифр и меток
    drawNumbers() {
        const ctx = this.ctx;
        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = '#2c3e50';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 1; i <= 12; i++) {
            const angle = (i - 3) * (Math.PI * 2) / 12;
            const x = this.centerX + Math.cos(angle) * (this.radius - 30);
            const y = this.centerY + Math.sin(angle) * (this.radius - 30);
            
            ctx.fillText(i.toString(), x, y);
        }

        // Метки для минут
        ctx.strokeStyle = '#7f8c8d';
        ctx.lineWidth = 2;
        
        for (let i = 0; i < 60; i++) {
            const angle = (i - 15) * (Math.PI * 2) / 60;
            const isHourMark = i % 5 === 0;
            const innerRadius = this.radius - (isHourMark ? 20 : 15);
            const outerRadius = this.radius - (isHourMark ? 10 : 5);
            
            const x1 = this.centerX + Math.cos(angle) * innerRadius;
            const y1 = this.centerY + Math.sin(angle) * innerRadius;
            const x2 = this.centerX + Math.cos(angle) * outerRadius;
            const y2 = this.centerY + Math.sin(angle) * outerRadius;
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
    }

    // Отрисовка стрелки
    drawHand(angle, length, width, color) {
        const ctx = this.ctx;
        const x = this.centerX + Math.cos(angle) * length;
        const y = this.centerY + Math.sin(angle) * length;
        
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        
        ctx.beginPath();
        ctx.moveTo(this.centerX, this.centerY);
        ctx.lineTo(x, y);
        ctx.stroke();
    }

    // Отрисовка всех стрелок
    drawHands() {
        const time = this.currentTime;
        const hours = time.getHours() % 12;
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const milliseconds = time.getMilliseconds();

        // Секундная стрелка
        const secondAngle = (seconds + milliseconds / 1000) * (Math.PI * 2) / 60 - Math.PI / 2;
        this.drawHand(secondAngle, this.radius - 40, 2, '#e74c3c');

        // Минутная стрелка
        const minuteAngle = (minutes + seconds / 60) * (Math.PI * 2) / 60 - Math.PI / 2;
        this.drawHand(minuteAngle, this.radius - 60, 4, '#34495e');

        // Часовая стрелка
        const hourAngle = (hours + minutes / 60) * (Math.PI * 2) / 12 - Math.PI / 2;
        this.drawHand(hourAngle, this.radius - 90, 6, '#2c3e50');
    }

    // Обновление цифрового времени
    updateDigitalTime() {
        const time = this.currentTime;
        const hours = time.getHours().toString().padStart(2, '0');
        const minutes = time.getMinutes().toString().padStart(2, '0');
        const seconds = time.getSeconds().toString().padStart(2, '0');
        
        this.digitalTimeElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // Основной цикл анимации
    animate() {
        this.currentTime = new Date();
        
        // Очистка canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Отрисовка элементов
        this.drawFace();
        this.drawNumbers();
        this.drawHands();
        this.updateDigitalTime();
        
        // Следующий кадр
        requestAnimationFrame(() => this.animate());
    }
}

// Инициализация часов при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new AnalogClock('clockCanvas');
});