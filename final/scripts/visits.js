function countDays(firstDate, lastDate) {
  const dayInMilliseconds = 1000 * 60 * 60 * 24;
  return Math.floor((lastDate - firstDate) / dayInMilliseconds);
}

export function displayVisitMessage(element) {
  const storedVisit = localStorage.getItem('otellyVisit');
  const today = Date.now();
  let message = '';

  if (storedVisit === null) {
    message = 'Welcome to Otelly! Let us plan your first journey in Madagascar.';
  } else {
    const days = countDays(Number(storedVisit), today);

    if (days < 1) {
      message = 'Welcome back! Your next adventure is one click away.';
    } else if (days === 1) {
      message = 'Welcome back! It has been 1 day since your last visit.';
    } else {
      message = `Welcome back! It has been ${days} days since your last visit.`;
    }
  }

  element.textContent = message;
  localStorage.setItem('otellyVisit', today);
}
