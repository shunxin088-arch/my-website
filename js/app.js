var strip = document.querySelector("[data-strip]");

if (strip) {
  var prev = document.querySelector("[data-strip-prev]");
  var next = document.querySelector("[data-strip-next]");
  var cards = strip.querySelectorAll("[data-card]");
  var current = 0;

  function showCard(move) {
    for (var i = 0; i < cards.length; i++) {
      if (i === current) {
        cards[i].classList.add("active");
      } else {
        cards[i].classList.remove("active");
      }
    }

    if (prev) {
      prev.disabled = current === 0;
    }

    if (next) {
      next.disabled = current === cards.length - 1;
    }

    if (move) {
      cards[current].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  }

  for (var i = 0; i < cards.length; i++) {
    if (cards[i].classList.contains("active")) {
      current = i;
    }

    cards[i].onclick = function () {
      for (var j = 0; j < cards.length; j++) {
        if (cards[j] === this) {
          current = j;
        }
      }
      showCard(true);
    };
  }

  if (prev) {
    prev.onclick = function () {
      if (current > 0) {
        current = current - 1;
        showCard(true);
      }
    };
  }

  if (next) {
    next.onclick = function () {
      if (current < cards.length - 1) {
        current = current + 1;
        showCard(true);
      }
    };
  }

  showCard(false);
}
