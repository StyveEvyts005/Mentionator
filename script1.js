function calculer(){
let nom = String(document.getElementById("name").value);
let serie = String(document.getElementById("select").value);
let philo= Number( document.getElementById("NotePHL").value);
let histo= Number( document.getElementById("NoteHG").value);
let malagasy= Number( document.getElementById("NoteMG").value);
let math= Number( document.getElementById("NoteMT").value);
let physique= Number( document.getElementById("NotePHS").value);
let science= Number( document.getElementById("NoteSVT").value);
let francais= Number( document.getElementById("NoteFR").value);
let anglais= Number( document.getElementById("NoteANG").value);
let EPS= Number( document.getElementById("NoteEPS").value);


let PHL;
let HG;
let MG;
let MT;
let PHS;
let SVT;
let FR;
let ANG;
let CfEPS;
let moyen;
let somme;
if (serie === "Serie A1"){
    PHL= philo*4;
    HG= histo*4;
    MG= malagasy*4;
    MT= math*2;
    PHS= physique*2;
    SVT= science*2;
    FR= francais*2;
    ANG= anglais*3;
    CfEPS= EPS*1;
    somme= PHL+HG+MG+MT+PHS+SVT+FR+ANG+CfEPS;
    moyen= somme/24

    document.getElementById("CofPHL").textContent= "Philosophie: " +PHL+"/80";
    document.getElementById("CofHG").textContent= "Histo-Geo: " +HG+"/80";
    document.getElementById("CofMG").textContent= "Malagasy: " +MG+"/80";
    document.getElementById("CofMT").textContent= "Mathematique: " +MT+ "/40";
    document.getElementById("CofPHS").textContent= "Physique: " +PHS+ "/40";
    document.getElementById("CofSVT").textContent= "Science: " +SVT+ "/40";
    document.getElementById("CofFR").textContent= "Francais: " +FR+ "/40";
    document.getElementById("CofANG").textContent= "Anglais: " +ANG+ "/60";
    document.getElementById("CofEPS").textContent= "EPS: " +CfEPS+ "/10";
    document.getElementById("p2").textContent= " Serie A1";
    document.getElementById("Moyen").textContent= "Moyen: " +moyen;
} else if (serie === "Serie A2"){
    PHL= philo*4;
    HG= histo*4;
    MG= malagasy*4;
    MT= math*3;
    PHS= physique*2;
    SVT= science*2;
    FR= francais*2;
    ANG= anglais*2;
    CfEPS= EPS*1;   
    somme= PHL+HG+MG+MT+PHS+SVT+FR+ANG+CfEPS;
    moyen= somme/24

    document.getElementById("CofPHL").textContent= "Philosophie: " +PHL+"/80";
    document.getElementById("CofHG").textContent= "Histo-Geo: " +HG+"/80";
    document.getElementById("CofMG").textContent= "Malagasy: " +MG+"/80";
    document.getElementById("CofMT").textContent= "Mathematique: " +MT+ "/60";
    document.getElementById("CofPHS").textContent= "Physique: " +PHS+ "/40";
    document.getElementById("CofSVT").textContent= "Science: " +SVT+ "/40";
    document.getElementById("CofFR").textContent= "Francais: " +FR+ "/40";
    document.getElementById("CofANG").textContent= "Anglais: " +ANG+ "/40";
    document.getElementById("CofEPS").textContent= "EPS: " +CfEPS+ "/10";
    document.getElementById("Moyen").textContent= "Moyen: " +moyen;
    document.getElementById("p2").textContent= " Serie A2";
}


document.getElementById("p1").textContent="Nom et Premon: " +nom;

}

