export function closePopup() {
    setTimeout(() => {
        document.querySelector(".popup").style.display = "none";
    }, 2000);
}