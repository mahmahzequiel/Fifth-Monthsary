const startDateValue = document.body.dataset.startDate;
const startDate = parseLocalDate(startDateValue);

const monthsCount = document.getElementById("months-count");
const daysCount = document.getElementById("days-count");
const liveMonths = document.getElementById("live-months");
const liveWeeks = document.getElementById("live-weeks");
const liveDays = document.getElementById("live-days");

function setTextContent(element, value) {
  if (element) {
    element.textContent = value;
  }
}

function parseLocalDate(value) {
  if (!value) {
    return new Date(NaN);
  }

  const [year, month, day] = value.split("-").map(Number);

  if (![year, month, day].every(Number.isFinite)) {
    return new Date(NaN);
  }

  return new Date(year, month - 1, day);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function calculateDuration(fromDate, toDate) {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const start = startOfDay(fromDate);
  const end = startOfDay(toDate);

  if (end < start) {
    return {
      totalDays: 0,
      totalWeeks: 0,
      totalMonths: 0,
    };
  }

  const timeDifference = end - start;
  const totalDays = Math.floor(timeDifference / millisecondsPerDay) + 1;
  const totalWeeks = Math.floor(totalDays / 7);
  const monthDifference =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  return {
    totalDays,
    totalWeeks,
    totalMonths: Math.max(monthDifference, 0),
  };
}

function renderCounter() {
  if (Number.isNaN(startDate.getTime())) {
    return;
  }

  const now = new Date();
  const duration = calculateDuration(startDate, now);

  setTextContent(monthsCount, duration.totalMonths);
  setTextContent(daysCount, duration.totalDays);
  setTextContent(liveMonths, duration.totalMonths);
  setTextContent(liveWeeks, duration.totalWeeks);
  setTextContent(liveDays, duration.totalDays);
}

renderCounter();