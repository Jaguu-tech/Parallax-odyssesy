const layers = document.querySelectorAll(".layer[data-speed]");
const progress = document.querySelector(".progress");
const reveals = document.querySelectorAll(".reveal");

function animateParallax(){
  const y = window.scrollY;
  layers.forEach(el => {
    const speed = parseFloat(el.dataset.speed);
    const sectionTop = el.closest("section").offsetTop;
    const localY = y - sectionTop;
    el.style.transform = `translate3d(0, ${localY * speed}px, 0)`;
  });
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(y / max) * 100}%`;
}
window.addEventListener("scroll", animateParallax, {passive:true});
animateParallax();

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add("show"); });
},{threshold:.16});
reveals.forEach(el=>observer.observe(el));

document.addEventListener("mousemove", e=>{
  const hero = document.querySelector(".hero");
  const rect = hero.getBoundingClientRect();
  if(rect.bottom > 0 && rect.top < window.innerHeight){
    const x = (e.clientX / window.innerWidth - .5) * 10;
    document.querySelector(".moon").style.marginLeft = `${x}px`;
  }
});
