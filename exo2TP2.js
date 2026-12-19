const bonjour = function(nom) {

    return "Bonjour " + nom;
};
 
console.log(bonjour("Ali"));


const add = function(a,b){
    return a+b;
}

console.log(add(2,5));
const estPaire = function(n){
    if(n%2 == 0){
        console.log("le nombre est paire")
        return true;
    }else{
        console.log("le nombre est impaire")
        return false;
    }

}

console.log(estPaire(5));

const multiplication = function(a,b){
    return a * b;
}

console.log("A * B =" ,multiplication(2,4));

const comparer = function(a,b){
    if(a >= b){
        return a;
    }
    if(a <= b){
        return b;
    }
}
console.log("MAX = ",comparer(12,30));