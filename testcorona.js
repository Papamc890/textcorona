// let compteur=0
// let reponse=prompt("reponds par oui ou par non")
// if (reponse=="oui") {
//     compteur=compteur+1
// }
// alert("vous etes a "+compteur)

let compteur=0
let symptomes=["est-ce que vous avez de la Fiervre", "est-ce que vous avez des Vomissement", "est-ce que vous avez de la Diarhee", "est-ce que vous avez des Maux de tete", "est-ce que vous avez des Toux"]
for (let i =0; i<symptomes.length;i++) {
   let reponse= prompt(symptomes[i])
   if (reponse=="oui") {
    compteur=compteur+20
   }
}
 if (compteur<=40) {
 alert("votre score est de "+compteur+" vous etes en bonne sante")
    
 }else if (compteur>40 && compteur<=60) {
 alert("votre score est de "+compteur+" vous etes malade")
 }else{
 alert("votre score est de "+compteur+" vous devez rester en quarantaine")

 }











// const reponse = confirm("Avez-vous de la fievre ? (OK =Oui, Annuler = Non)");
// alert("Resultat : " + reponse)

//confirm ('message') sert a afficher une petite boite de dialogue avec deux boutons OK et ANNULER


// const reponse = confirm("Veux-tu continuer ?")
// alert("Resultat =" + reponse);

// const fievre = confirm("Avez-vous de la fievre ? (OK = Oui, Annuler = Non)");
// if (fievre){
//     alert("Tu as repondu OUI")
// }else{
//     alert("Tu as repondu NON")
// }

// const symptomes =["Avez-vous de la fievre", "Avez-vous des vomissements", "Avez-vous de la diarhee"];
// let positives = 0;
// for (let i = 0; i < symptomes.length; i++) {
//  const ok = confirm(symptomes[i] + " (OK = Oui");
//  if(ok){
//     positives++;
//     console.log("Question", i+1,"=> Oui, positives =", positives);
    
//  }
// }

// const symptomes = [
//   "Avez-vous de la fièvre ?",
//   "Avez-vous des vomissements ?",
//   "Avez-vous de la diarrhée ?",
//   "Avez-vous des maux de tête ?",
//   "Toussez-vous ?"
// ];

// let positives = 0;
// let recap = "";

// for (let i = 0; i < symptomes.length; i++) {
//   const ok = confirm(symptomes[i] + " (OK = Oui)");
//   if (ok) {
//     positives++;
//     recap += symptomes[i] + " : Oui\n";
//   } else {
//     recap += symptomes[i] + " : Non\n";
//   }
// }

// const pourcentage = positives * 20;

// let avis;
// if (pourcentage >= 60) {
//   avis = "Risque élevé : contactez un professionnel de santé.";
// } else if (pourcentage >= 40) {
//   avis = "Risque modéré : surveillez vos symptômes.";
// } else {
//   avis = "Risque faible : restez prudent.";
// }

// alert("Résultats :\n\n" + recap + "\nScore : " + pourcentage + "%\n" + avis);
// console.log("Déroulé (console) -> positives =", positives, ", pourcentage =", pourcentage);


