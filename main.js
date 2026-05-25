let gatti = 44;
let gattiInFila = 6;

let filePiene = Math.floor(gatti / gattiInFila);
console.log(filePiene);

let gattiRimanenti = gatti % gattiInFila;
console.log(gattiRimanenti);

let gattiMancanti = gattiInFila - gattiRimanenti;
console.log(gattiMancanti);

console.log(`Ci sono ${filePiene} file di gatti e ne mancano ${gattiMancanti} per una nuova fila, con un avanzo di ${gattiRimanenti}.`);