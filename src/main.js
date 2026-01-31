import {verifyPerson} from "./js/verify_person";

document.getElementById("form").addEventListener("submit", event => {
    event.preventDefault();
    verifyPerson(document.getElementById("name").value, document.getElementById("idNumber").value, document.getElementById("securityNumber").value);
});