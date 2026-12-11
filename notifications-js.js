const notifIcon = document.getElementById("notif-icon");
const container = document.getElementById("notif-container");

let open = false;

notifIcon.addEventListener("click", () => {
    if (!open) {
        fetch("notifications.html")
            .then(res => res.text())
            .then(data => {
                container.innerHTML = data;
                open = true;
            });
    } else {
        container.innerHTML = "";
        open = false;
    }
});

/* Close when clicking somewhere else */
document.addEventListener("click", (e) => {
    if (!container.contains(e.target) && e.target !== notifIcon) {
        container.innerHTML = "";
        open = false;
    }
});
