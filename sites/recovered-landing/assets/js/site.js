const revealItems = document.querySelectorAll(".reveal");
const hero = document.querySelector(".hero, .vfr-hero");
const heroVideo = hero?.querySelector(".hero-system video, .vfr-motion video");
const heroPlayback = hero?.querySelector(".hero-playback");
const motionVideos = [...document.querySelectorAll("video")]
  .filter(video => !heroPlayback || video !== heroVideo);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function createPageWave(canvas, video) {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const page = video.closest("main");
  let scene;
  let active = false;
  const resizeObserver = new ResizeObserver(() => { scene = null; });
  resizeObserver.observe(canvas);
  resizeObserver.observe(video);
  resizeObserver.observe(page);

  return (time) => {
    if (reducedMotion.matches || time < 7.94 || time >= 9.98) {
      if (active) {
        canvas.classList.remove("is-active");
        active = false;
      }
      return;
    }

    if (!scene || !active) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

      const picture = video.getBoundingClientRect();
      scene = {
        width,
        height,
        x: picture.left + picture.width / 2,
        documentY: picture.top + window.scrollY + picture.height / 2,
        pageHeight: page.offsetHeight,
      };
      canvas.classList.add("is-active");
      active = true;
    }

    const { width, height, x, documentY, pageHeight } = scene;
    const y = documentY - window.scrollY;
    context.clearRect(0, 0, width, height);

    const spread = (time - 7.94) / 1.32;
    if (spread < 1) {
      const reach = Math.hypot(Math.max(x, width - x), height);
      const radius = 28 + (reach - 28) * (1 - (1 - spread) ** 2);
      const softness = 42 + spread * 140;
      const strength = Math.min(1, spread * 14) * (1 - spread) ** 0.8;
      const ring = context.createRadialGradient(x, y, Math.max(0, radius - softness), x, y, radius + softness);
      ring.addColorStop(0, "transparent");
      ring.addColorStop(0.38, `rgba(55, 194, 226, ${0.11 * strength})`);
      ring.addColorStop(0.57, `rgba(91, 234, 251, ${0.29 * strength})`);
      ring.addColorStop(0.64, `rgba(198, 249, 240, ${0.16 * strength})`);
      ring.addColorStop(1, "transparent");
      context.fillStyle = ring;
      context.fillRect(0, 0, width, height);
    }

    const travel = (time - 8.14) / 1.67;
    if (travel <= 0) return;

    const front = y + (pageHeight - documentY) * travel ** 2.25;
    const bandHeight = Math.max(130, Math.min(310, height * 0.34));
    if (front + bandHeight < 0 || front - bandHeight > height) return;

    const strength = Math.min(1, travel * 13) * Math.max(0, 1 - travel * 0.57);
    const centerX = x + (width / 2 - x) * Math.min(1, travel * 3);
    context.save();
    context.translate(centerX, front);
    context.scale(width * 0.92, bandHeight);
    const crest = context.createRadialGradient(0, 0, 0, 0, 0, 1);
    crest.addColorStop(0, `rgba(116, 233, 248, ${0.24 * strength})`);
    crest.addColorStop(0.31, `rgba(61, 208, 230, ${0.16 * strength})`);
    crest.addColorStop(0.63, `rgba(38, 141, 184, ${0.07 * strength})`);
    crest.addColorStop(1, "transparent");
    context.fillStyle = crest;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  };
}

const pageWave = document.querySelector(".page-wave");
const drawPageWave = pageWave && heroVideo ? createPageWave(pageWave, heroVideo) : null;

const showItem = (item) => {
  item.classList.add("is-visible");
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showItem(entry.target);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
  revealObserver.observe(item);
});

window.setTimeout(() => {
  revealItems.forEach(showItem);
}, 1800);

const startHeroCycle = () => {
  if (!hero) return;
  hero.classList.remove("motion-live");
  void hero.offsetWidth;
  hero.classList.add("motion-live");
};

if (heroVideo) {
  heroVideo.addEventListener("loadeddata", startHeroCycle, { once: true });
  heroVideo.addEventListener("play", startHeroCycle, { once: true });
}

const playMotionVideos = () => {
  motionVideos.forEach((video) => {
    video.muted = true;
    if (!video.ended && video.paused) video.play().catch(() => {});
  });
};

const applyHeroBlast = () => {
  if (!hero || !heroVideo) return;

  const time = heroPlayback && heroVideo.paused ? 0 : heroVideo.currentTime || 0;
  const duration = Number.isFinite(heroVideo.duration) && heroVideo.duration > 0 ? heroVideo.duration : 10;
  const loopTime = time % duration;
  const isBlastMoment = loopTime >= 7.62 && loopTime <= 9.72;
  const isCopyLight = loopTime >= 8.18 && loopTime <= 9.42;
  const isOutcomeWave = loopTime >= 8.15 && loopTime <= 9.85;

  hero.classList.toggle("blast-live", isBlastMoment);
  hero.classList.toggle("copy-lit", isCopyLight);
  hero.classList.toggle("outcomes-live", isOutcomeWave);
  return loopTime;
};

let heroFrame = 0;

const paintHeroMotion = () => {
  const time = applyHeroBlast();
  drawPageWave?.(time);
};

const syncHeroBlast = () => {
  paintHeroMotion();
  heroFrame = !heroPlayback || !heroVideo.paused ? window.requestAnimationFrame(syncHeroBlast) : 0;
};

if (heroVideo) {
  heroVideo.addEventListener("loadedmetadata", applyHeroBlast);
  heroVideo.addEventListener("timeupdate", applyHeroBlast);
  heroVideo.addEventListener("seeking", applyHeroBlast);
  heroVideo.addEventListener("play", applyHeroBlast);
}

if (heroPlayback && heroVideo) {
  const updateControl = () => {
    if (heroVideo.ended) {
      heroPlayback.textContent = "Replay animation";
    } else if (!heroVideo.paused) {
      heroPlayback.textContent = "Pause animation";
    } else {
      heroPlayback.textContent = heroVideo.currentTime > 0 ? "Resume animation" : "Play animation";
    }
  };

  const playHero = () => {
    heroVideo.play().catch(updateControl);
  };

  heroPlayback.addEventListener("click", () => {
    if (!heroVideo.paused) {
      heroVideo.pause();
      return;
    }

    if (heroVideo.ended) heroVideo.currentTime = 0;
    playHero();
  });

  heroVideo.addEventListener("play", updateControl);
  heroVideo.addEventListener("playing", () => {
    if (!heroFrame) syncHeroBlast();
  });
  heroVideo.addEventListener("pause", () => {
    updateControl();
    paintHeroMotion();
  });
  heroVideo.addEventListener("ended", updateControl);
  reducedMotion.addEventListener("change", event => {
    if (event.matches) heroVideo.pause();
  });

  heroPlayback.hidden = false;
  if (!reducedMotion.matches) playHero();
} else if (heroVideo) {
  syncHeroBlast();
  window.setInterval(applyHeroBlast, 120);
}

startHeroCycle();
if (motionVideos.length) {
  playMotionVideos();
  window.setInterval(playMotionVideos, 3000);
}
