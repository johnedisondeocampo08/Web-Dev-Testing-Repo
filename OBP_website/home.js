const menuButton = document.querySelector(".store-menu-toggle");
const navigation = document.querySelector("#store-navigation");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute(
    "aria-label",
    expanded ? "Open navigation menu" : "Close navigation menu",
  );
  navigation.classList.toggle("is-open", !expanded);
});

navigation?.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (
    !link ||
    link.target === "_blank" ||
    link.hasAttribute("download") ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin) return;

  const current = new URL(window.location.href);
  const samePage =
    destination.pathname === current.pathname &&
    destination.search === current.search;
  if (samePage && destination.hash) return;
  if (samePage) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.body.classList.contains("store-page-leaving")
  ) {
    return;
  }

  event.preventDefault();
  document.body.classList.add("store-page-leaving");
  window.setTimeout(() => window.location.assign(destination.href), 180);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton?.getAttribute("aria-expanded") !== "true") {
    return;
  }
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
  menuButton.focus();
});

document.querySelector("#newsletter-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent =
    "Newsletter sign-ups are a demo and are not connected to a mailing list.";
});

document.querySelector("#store-year").textContent = String(new Date().getFullYear());

const backgroundMusic = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicStatus = document.querySelector("#music-status");

if (backgroundMusic && musicToggle && musicStatus) {
  function updateMusicControl(isPlaying, label) {
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute("aria-label", label);
    musicToggle.title = label;
  }

  musicToggle.addEventListener("click", async () => {
    musicStatus.textContent = "";
    if (!backgroundMusic.paused && !backgroundMusic.muted) {
      backgroundMusic.muted = true;
      updateMusicControl(false, "Unmute background music");
      return;
    }

    backgroundMusic.muted = false;
    try {
      await backgroundMusic.play();
      updateMusicControl(true, "Mute background music");
    } catch (error) {
      backgroundMusic.muted = true;
      updateMusicControl(false, "Try playing background music again");
      musicStatus.textContent = "Background music could not be played. Please try again.";
      console.error("Background music could not be played.", error);
    }
  });
}