document.querySelector("header nav").classList.add("move");

const uptime = document.querySelector("#uptime");
setInterval(() => {
    const total = Math.floor(performance.now() / 1000);
    const minutes = Math.floor(total / 60);
    uptime.textContent = (minutes ? `${minutes}m ` : "") + `${total % 60}s`;
}, 1000);
