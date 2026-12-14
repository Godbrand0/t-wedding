// Guests share pictures; approved ones show up in the album
(() => {
  const inputs = [...document.querySelectorAll("#pick, #pickFloating")];
  const status = document.querySelector("#status");
  const toast = document.querySelector("#toast");
  // Progress shows in the Photos section and in a small note by the floating + button
  let hide;
  const say = (text, final) => {
    status.textContent = text;
    toast.textContent = text;
    toast.hidden = !text;
    clearTimeout(hide);
    if (final) hide = setTimeout(() => (toast.hidden = true), 6000);
  };
  const album = document.querySelector("#album");
  const icons = [...document.querySelectorAll(".fab-plus, .plus-icon")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const middle = (element) => {
    const box = element.getBoundingClientRect();
    return [box.left + box.width / 2, box.top + box.height / 2];
  };
  const showOnButtons = (text, look) => icons.forEach((icon) => {
    icon.textContent = text;
    icon.className = icon.className.replace(/ (counting|ticked|oops)/g, "") + (look ? ` ${look}` : "");
  });

  let reset; // puts the + back a moment after an upload

  // Each picture floats up out of the button as it is sent
  const flyAway = (blob, from) => {
    if (calm.matches) return;
    const [x, y] = middle(from);
    const url = URL.createObjectURL(blob);
    const picture = Object.assign(document.createElement("img"), { src: url, alt: "", className: "flying" });
    Object.assign(picture.style, { left: `${x}px`, top: `${y}px` });
    document.body.append(picture);
    const drift = 30 - Math.random() * 130;
    picture.animate([
      { transform: "translate(-50%, -50%) scale(.2)", opacity: 0 },
      { transform: `translate(-50%, -50%) translate(${drift * 0.3}px, -80px) scale(1) rotate(${drift / 12}deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(-50%, -50%) translate(${drift}px, -240px) scale(.55) rotate(${drift / 5}deg)`, opacity: 0 },
    ], { duration: 1500, easing: "cubic-bezier(.2,.7,.3,1)" }).finished.then(() => {
      picture.remove();
      URL.revokeObjectURL(url);
    });
  };

  // Hearts burst out of the button when everything has been sent
  const hearts = (from) => {
    if (calm.matches) return;
    const [x, y] = middle(from);
    for (let i = 0; i < 14; i++) {
      const heart = Object.assign(document.createElement("span"), { className: "heart", textContent: "♥" });
      heart.setAttribute("aria-hidden", "true");
      Object.assign(heart.style, { left: `${x}px`, top: `${y}px` });
      document.body.append(heart);
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
      const reach = 45 + Math.random() * 55;
      heart.animate([
        { transform: "translate(-50%, -50%) scale(.3)", opacity: 1 },
        { transform: `translate(-50%, -50%) translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach - 35}px) scale(${0.8 + Math.random() * 0.7})`, opacity: 0 },
      ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.15,.8,.3,1)" }).finished.then(() => heart.remove());
    }
  };
  const viewer = document.querySelector("#viewer");

  // Shrink on the phone before sending. This also removes location data from the photo.
  const shrink = async (file) => {
    const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
    return new Promise((done, fail) => canvas.toBlob((blob) => (blob ? done(blob) : fail()), "image/jpeg", 0.82));
  };

  inputs.forEach((input) => input.addEventListener("change", async () => {
    const files = [...input.files].slice(0, 10);
    if (!files.length) return;
    const name = encodeURIComponent(document.querySelector("#guest").value);
    const button = input.closest("label").querySelector(".fab-plus, .plus-icon");
    inputs.forEach((each) => (each.disabled = true));
    clearTimeout(reset);
    document.body.classList.add("uploading");
    document.body.style.setProperty("--p", 0);
    let sent = 0;
    let problem = "";
    for (const [i, file] of files.entries()) {
      say(`Sending ${i + 1} of ${files.length}…`);
      showOnButtons(`${i + 1}/${files.length}`, "counting");
      try {
        const picture = await shrink(file);
        flyAway(picture, button);
        const response = await fetch(`/api/photos?name=${name}`, { method: "POST", headers: { "content-type": "image/jpeg" }, body: picture });
        if (response.ok) sent++;
        else problem = (await response.json().catch(() => ({}))).error || "Uploading isn't available right now";
      } catch {
        problem = "One picture couldn't be sent. Please try again";
      }
      document.body.style.setProperty("--p", (i + 1) / files.length);
    }
    const done = sent ? `Thank you! ${sent} picture${sent > 1 ? "s" : ""} sent. The couple will add ${sent > 1 ? "them" : "it"} soon ♡` : "";
    say([done, problem].filter(Boolean).join(" · "), true);
    await new Promise((wait) => setTimeout(wait, 500)); // let the ring finish filling
    document.body.classList.remove("uploading");
    if (sent) {
      showOnButtons("✓", "ticked");
      hearts(button);
    } else showOnButtons("+", "oops");
    reset = setTimeout(() => showOnButtons("+"), 1800);
    input.value = "";
    inputs.forEach((each) => (each.disabled = false));
  }));

  const seen = new Set();
  const load = async () => {
    const response = await fetch("/api/photos").catch(() => null);
    if (!response?.ok) return;
    const { photos } = await response.json();
    let fresh = 0;
    album.replaceChildren(...photos.map((photo) => {
      const button = document.createElement("button");
      button.type = "button";
      if (!seen.has(photo.url)) {
        button.className = "pop";
        button.style.animationDelay = `${Math.min(fresh++, 15) * 70}ms`;
      }
      const img = document.createElement("img");
      img.src = photo.url;
      img.alt = photo.name ? `Picture from ${photo.name}` : "Picture from a guest";
      img.loading = "lazy";
      button.append(img);
      button.addEventListener("click", () => {
        viewer.querySelector("img").src = photo.url;
        viewer.querySelector("img").alt = img.alt;
        viewer.querySelector("p").textContent = photo.name ? `from ${photo.name}` : "";
        viewer.showModal();
      });
      return button;
    }));
    photos.forEach((photo) => seen.add(photo.url));
    album.hidden = !photos.length;
  };
  viewer.addEventListener("click", () => viewer.close());
  load();
  document.addEventListener("visibilitychange", () => !document.hidden && load());
  setInterval(() => !document.hidden && load(), 60000);
})();
