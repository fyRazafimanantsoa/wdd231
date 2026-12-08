function countDays(firstDate, lastDate) {
  const dayInMilliseconds = 1000 * 60 * 60 * 24;
  return Math.floor((lastDate - firstDate) / dayInMilliseconds);
}

export function displayVisitMessage(element) {
  const storedVisit = localStorage.getItem('otellyVisit');
  const today = Date.now();
  let message = '';

  if (storedVisit === null) {
    message = 'Welcome to Otelly. Have a look at the hotels and activities, then send us your dates.';
  } else {
    const days = countDays(Number(storedVisit), today);

    if (days < 1) {
      message = 'Welcome back. Your saved list is still on this device.';
    } else if (days === 1) {
      message = 'Welcome back! It has been 1 day since your last visit.';
    } else {
      message = `Welcome back! It has been ${days} days since your last visit.`;
    }
  }

  element.textContent = message;
  localStorage.setItem('otellyVisit', today);
}
