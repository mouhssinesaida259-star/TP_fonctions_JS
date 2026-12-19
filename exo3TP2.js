const carre = (n) => {
    return n * n;
};
console.log("Carré =", carre(5));

const estMajeur = (age) => {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
};
console.log(estMajeur(20));

const calculerPrixTTC = (prixHT) => {
    let TVA = 0.20;
    let prixTTC = prixHT + (prixHT * TVA);

    return prixTTC;
};
console.log("Prix TTC =", calculerPrixTTC(250));