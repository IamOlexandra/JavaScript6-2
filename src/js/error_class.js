import {closePopup} from "./close_popup";

export function errorClass() {
    document.querySelector(".popup").style.display = "block";
    document.getElementById("popup-text").textContent = "Personnel of your class doesn't have the permission to use this software.";
    closePopup();
}