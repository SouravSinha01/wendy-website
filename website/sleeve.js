const sleeve = document.querySelector('.sleeve');
let sleeveVisible = false;

function updateSpin() {
  sleeve.classList.toggle('is-spinning', sleeveVisible && !document.hidden);
}

new IntersectionObserver(([entry]) => {
  sleeveVisible = entry.isIntersecting;
  updateSpin();
}).observe(sleeve);
document.addEventListener('visibilitychange', updateSpin);
