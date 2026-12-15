(() => {
  const cards = Array.from(document.querySelectorAll(".card"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const title = document.getElementById("heroTitle");
  const lede = document.getElementById("heroLede");
  const counter = document.getElementById("counter");
  const progress = document.getElementById("progressFill");
  const bgA = document.getElementById("bgA");
  const bgB = document.getElementById("bgB");
  const blurb = document.querySelector(".lede");

  let current = 0;
  let showingA = true;

  function setBackground(src) {
    const next = showingA ? bgB : bgA;
    const prev = showingA ? bgA : bgB;
    next.style.backgroundImage = `url("${src}")`;
    next.classList.add("is-on");
    prev.classList.remove("is-on");
    showingA = !showingA;
  }

  function show(index) {
    const total = cards.length;
    current = (index + total) % total;
    const card = cards[current];

    cards.forEach((c, i) => c.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === current);
      d.setAttribute("aria-selected", String(i === current));
    });

    title.style.opacity = "0";
    blurb.style.opacity = "0";
    window.setTimeout(() => {
      title.textContent = card.dataset.title;
      lede.textContent = card.dataset.lede;
      title.style.opacity = "1";
      blurb.style.opacity = "1";
    }, 180);

    setBackground(card.dataset.bg);
    counter.textContent = `0${current + 1} / 0${total}`;
    progress.style.transform = `scaleX(${(current + 1) / total})`;
  }

  cards.forEach((card, i) => {
    card.querySelector(".card-arrow").addEventListener("click", (event) => {
      event.stopPropagation();
      show(i);
    });
    card.addEventListener("click", () => show(i));
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => show(Number(dot.dataset.index)));
  });

  document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));
  document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));

  document.getElementById("searchBtn").addEventListener("click", () => {
    document.getElementById("destinations").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  show(0);
  bgA.style.backgroundImage = 'url("assets/hero.webp")';
})();
