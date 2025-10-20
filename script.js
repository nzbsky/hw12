class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = new Date(targetDate);
    this.timerElement = document.querySelector(selector);
    
    if (this.timerElement) {
      this.init();
    } else {
      console.error('Invalid selector!');
    }
  }

  // Ініціалізація плагіна
  init() {
    this.updateTimer();
    setInterval(() => this.updateTimer(), 1000);
  }

  // Оновлення часу кожну секунду
  updateTimer() {
    const currentTime = new Date().getTime();
    const timeLeft = this.targetDate - currentTime;

    // Якщо час вичерпано, зупиняємо таймер
    if (timeLeft <= 0) {
      this.timerElement.innerHTML = '00:00:00:00';
      return;
    }

    // Розрахунок днів, годин, хвилин і секунд
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((timeLeft % (1000 * 60)) / 1000);

    // Оновлення значень у DOM
    this.updateDOM('days', days);
    this.updateDOM('hours', hours);
    this.updateDOM('mins', mins);
    this.updateDOM('secs', secs);
  }

  // Оновлення значень на сторінці
  updateDOM(unit, value) {
    const element = this.timerElement.querySelector(`.value[data-value="${unit}"]`);
    if (element) {
      element.textContent = String(value).padStart(2, '0');
    }
  }
}

// Приклад використання плагіна
new CountdownTimer({
  selector: '#timer-1',
  targetDate: '2025-12-31T00:00:00'
});
