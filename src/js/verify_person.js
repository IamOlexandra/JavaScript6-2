import {personnel} from "./data";
import {errorClass} from "./error_class";
import {errorWrong} from "./error_wrong";
import {wellcome} from "./wellcome";

export function verifyPerson(theirName, theirId, theirNumber) {
    let idInfo = theirId.trim().split("-");
    if(idInfo.length !== 2 || idInfo[0].length !== 1 || idInfo[1].length !== 4) {
        errorWrong();
        return;
    }
    idInfo = idInfo.map(element => Number(element));
    if(idInfo[0] === 7) {
        errorClass();
        return;
    }
    const assumedPerson = personnel.find(person => person.class === idInfo[0] && person.person === idInfo[1] && person.name === theirName.trim() && person.securityNumber === Number(theirNumber.trim()));
    if(assumedPerson === undefined) {
        errorWrong();
        return;
    }
    wellcome(`${assumedPerson.class}-${assumedPerson.person.toString().padStart(4, "0")}`);
}