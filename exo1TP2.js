var a =12;
var b =6;

function addition(a,b){
    return a+b;
}
console.log("Addition de a et b",addition(a,b));

function estpaire(n){
    if(n%2 == 0){
        console.log("le nombre est paire")
        return true;
    }else{
        console.log("le nombre est impaire")
        return false;
    }
}
console.log(estpaire(6));