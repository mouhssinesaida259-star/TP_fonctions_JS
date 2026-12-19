const notes = [12, 8, 15, 6, 18, 10, 14];

const calculerMoyenne =function(notes) {
    let somme = 0;
    for (let i = 0;i < notes.length; i++) {
        somme = somme + notes[i];
    }
    return somme / notes.length;
};
console.log("Moyenne =", calculerMoyenne(notes));

const estAdmis = (note) => {
    if (note >= 10) {
        return true;
    } else {
        return false;
    }
};

console.log(estAdmis(12));
const notesAdmis = notes.filter((note) => {
    return note >= 10;
});
console.log("Notes admises :", notesAdmis);


const nouvellesNotes = notes.map((note) => {
    if (note + 1 > 20) {
        return 20;
    } else {
        return note + 1;
    }
});
console.log("Nouvelles notes :", nouvellesNotes);

notes.forEach((note) => {
    console.log("Note :", note);
});