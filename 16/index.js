const btn = document.querySelector(".btn-open");
const backdrop = document.querySelector(".backdrop");

btn.addEventListener("click", () => {
  backdrop.classList.remove("is-hidden");
});

backdrop.addEventListener("click", () => {
  backdrop.classList.add("is-hidden");
});