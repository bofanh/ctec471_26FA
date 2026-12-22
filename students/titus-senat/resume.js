const deadlineEl = document.querySelector(".deadline");
const items = document.querySelectorAll(".deadline-format h4");
const targetDate = new Date(2027, 0, 20, 9, 0, 0);

function formatUnit(num) {
    return num < 10 ? "0" + num : String(num);
}

function updateCountdown() {
    if (!deadlineEl || items.length < 4) {
        return;
    }

    const now = new Date().getTime();
    const remaining = targetDate.getTime() - now;

    if (remaining <= 0) {
        clearInterval(timerId);
        deadlineEl.innerHTML = '<p class="expired">Milestone date reached.</p>';
        return;
    }

    const oneDay = 24 * 60 * 60 * 1000;
    const oneHour = 60 * 60 * 1000;
    const oneMinute = 60 * 1000;

    const days = Math.floor(remaining / oneDay);
    const hours = Math.floor((remaining % oneDay) / oneHour);
    const minutes = Math.floor((remaining % oneHour) / oneMinute);
    const seconds = Math.floor((remaining % oneMinute) / 1000);

    const values = [days, hours, minutes, seconds];
    items.forEach(function (item, index) {
        item.textContent = formatUnit(values[index]);
    });
}

const timerId = setInterval(updateCountdown, 1000);
updateCountdown();