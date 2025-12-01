class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = targetDate;
    this.timer = document.querySelector(selector);

    this.elements = {
      days: this.timer.querySelector('[data-value="days"]'),
      hours: this.timer.querySelector('[data-value="hours"]'),
      minutes: this.timer.querySelector('[data-value="mins"]'),
      seconds: this.timer.querySelector('[data-value="secs"]'),
    };

    this.labels = {
      days: this.timer.querySelector(".field:nth-child(1) .label"),
      hours: this.timer.querySelector(".field:nth-child(2) .label"),
      minutes: this.timer.querySelector(".field:nth-child(3) .label"),
      seconds: this.timer.querySelector(".field:nth-child(4) .label"),
    };

    this.interval = null;

    this.runTimer();
  }

  runTimer() {
    this.updateTimer();
    this.start();
  }

  start() {
    this.interval = setInterval(() => {
      this.updateTimer();
    }, 1000);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  updateTimer() {
    const currentTime = new Date();
    const time = this.targetDate - currentTime;

    if (time <= 0) {
      this.stop();
      this.setTimerValues(0, 0, 0, 0);
      return;
    }

    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);

    this.setTimerValues(days, hours, minutes, seconds);
  }

  setTimerValues(days, hours, minutes, seconds) {
    this.elements.days.textContent = days.toString().padStart(2, "0");
    this.elements.hours.textContent = hours.toString().padStart(2, "0");
    this.elements.minutes.textContent = minutes.toString().padStart(2, "0");
    this.elements.seconds.textContent = seconds.toString().padStart(2, "0");

    this.labels.days.textContent = days === 1 ? "day" : "days";
    this.labels.hours.textContent = hours === 1 ? "hour" : "hours";
    this.labels.minutes.textContent = minutes === 1 ? "minute" : "minutes";
    this.labels.seconds.textContent = seconds === 1 ? "second" : "seconds";
  }
}

const timer = new CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Jan 1, 2026"),
});
