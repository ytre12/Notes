const btnAddNote = document.getElementById("btnAddNote");
const addNote = document.getElementById("addNote");
const btnSendNotes = document.getElementById("btnSendNotes");
const notificationElement = document.getElementById("notification");

const nameInputElement = document.getElementById("nameInput");
const textInputElement = document.getElementById("textInput");

const errorInputElement = document.getElementById("error-masage");


addNote.hidden = true;

btnAddNote.onclick = function() {
    addNote.hidden = false;
    btnAddNote.hidden = true;
}

btnSendNotes.onclick = function() {

    if (nameInputElement.value === "" || textInputElement.value === "") {
        errorInputElement.hidden = false;
        addNote.classList.add("erroe-stle");
        return;
    }

    addNote.classList.remove("erroe-stle");
    addNote.hidden = true;
    btnAddNote.hidden = false;

    const div = document.createElement("div");

    const h2 = document.createElement("h3");
    h2.textContent = nameInputElement.value;
    h2.className = "h2-nots-style";

    const p = document.createElement("p");
    p.textContent = textInputElement.value;
    p.className = "p-nots-style";

    div.append(h2, p);
    div.className = "notification-div-style";

    notificationElement.prepend(div);
    nameInputElement.value = '';
    textInputElement.value = '';

    errorInputElement.hidden = true;
}
