import {closePopup} from "./close_popup";

export function wellcome(companyId) {
    document.querySelector(".popup").style.display = "block";
    document.getElementById("popup-text").textContent = `Welcome, ${companyId}!`;
    closePopup();
}