let numberToGuess = Math.round(Math.random() * 100);
let tries = 0;

function number() {
    
   
    tries = tries + 1;
    versuch1.innerHTML = 'Veruche: ' + tries;
   
    if(numberToGuess == Richtig.value) {
    zehler.innerHTML = 'Du hast gewonnen🥳';
}
     if(numberToGuess > Richtig.value) {
    zehler.innerHTML = 'Die Zahl ist größer';
     }
      if(numberToGuess < Richtig.value) {
    zehler.innerHTML = 'Die Zahl ist kleiner';
     }
     Richtig.value = '';
}