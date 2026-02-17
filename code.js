const btnchoix = document.querySelectorAll(".btn-choix button");
const btncadre = document.querySelector(".btn-choix")
let zoneAffichage = document.querySelector(".zone-affichage");
let ordiImage = document.querySelector(".img-ordi");
let vousImage = document.querySelector(".img-joueur");
let affichescorejoueur = document.querySelector(".cpt-joueur");
let affichescoreordi = document.querySelector(".cpt-ordi");
let recommencer = document.querySelector(".recom")
let btnUSER = "";
let btnOrdi = "";
let resultat= "";
let cptJoueur = 0;
let cptOrdi = 0;
btnchoix.forEach(function(btnchoix){
    btnchoix.addEventListener("click",(event)=>{
        btnUSER = event.target.id;
        vousImage.innerHTML = `<img src="./${btnUSER}.png">`
        ordinateur()
        verification()
        compteur()
    })
})
function ordinateur(){
    let randome = Math.floor(Math.random()*3)+1;
    if(randome === 1){
        btnOrdi = "Ciseaux";
        ordiImage.innerHTML = `<img src="./${btnOrdi}.png">`;
    }
    if(randome === 2){
        btnOrdi = "Papier";
        ordiImage.innerHTML = `<img src="./${btnOrdi}.png">`;
    }
    if(randome === 3){
        btnOrdi = "Pierre"
        ordiImage.innerHTML = `<img src="./${btnOrdi}.png">`;
    }
}
function verification(){
     //perdu
    if(btnUSER === btnOrdi){
        resultat= "Egalite";
        zoneAffichage.innerHTML = resultat;
    }
    if(btnUSER === "Ciseaux" && btnOrdi === "Pierre"){
        resultat = "Perdu";
        zoneAffichage.innerHTML = resultat;
    }
    if(btnUSER === "Pierre" && btnOrdi === "Papier"){
        resultat = "Perdu";
        zoneAffichage.innerHTML = resultat;
    }
    if(btnUSER === "Papier" && btnOrdi === "Ciseaux"){
        resultat = "Perdu";
        zoneAffichage.innerHTML = resultat;
    }
    //gagner
    if(btnUSER === "Pierre" && btnOrdi === "Ciseaux"){
        resultat = "Gagner";
        zoneAffichage.innerHTML = resultat;
    }
    if(btnUSER === "Papier" && btnOrdi === "Pierre"){
        resultat = "Gagner";
        zoneAffichage.innerHTML = resultat;
    }
    if(btnUSER === "Ciseaux" && btnOrdi === "Papier"){
        resultat = "Gagner";
        zoneAffichage.innerHTML = resultat;
    }

}
function compteur(){
   
    if(resultat === "Gagner"){
        cptJoueur++;
        affichescorejoueur.innerHTML = cptJoueur;
    }
    else if(resultat === "Perdu"){
        cptOrdi++;
        affichescoreordi.innerHTML = cptOrdi;
    }
    if(cptJoueur === 10){
         zoneAffichage.innerHTML = `vous aviez battuer le bot : ${cptJoueur} a ${cptOrdi}`;
         btncadre.style.display = "none";
         recommencer.style.display = "block";

    }
    else if(cptOrdi === 10){
        zoneAffichage.innerHTML = `le bot vous a battue : ${cptJoueur} a ${cptOrdi}  c'est honteux`;
        btncadre.style.display = "none";
        recommencer.style.display = "block";
    }
}