import { useEffect } from "react";

export default function HeartCursor() {
  useEffect(() => {
    const move = (e) => {
      const heart = document.createElement("div");

      heart.className = "cursorHeart";

      heart.innerHTML = "❤";

      heart.style.left = e.pageX + "px";

      heart.style.top = e.pageY + "px";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1000);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return null;
}
