import {closePopup} from "./close_popup";

export function errorWrong() {
    document.querySelector(".popup").style.display = "block";
    document.getElementById("popup-text").textContent = "Data that you entered is wrong. Please make sure it's in the right format.";
    closePopup();
}