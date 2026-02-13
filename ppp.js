function lubov() {

    for (let i = 0; i < 40; i++) {

        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "🤍";

        // центр экрана
        heart.style.left = "50%";
        heart.style.top = "50%";

        // случайное направление
        let x = (Math.random() - 0.5) * 600 + "px";
        let y = (Math.random() - 0.5) * 600 + "px";

        heart.style.setProperty("--x", x);
        heart.style.setProperty("--y", y);

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}