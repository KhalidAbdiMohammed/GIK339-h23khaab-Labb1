//UPPGIFT 2

//Före blocket:
/*
console.log(globalVarAnimal); // Det blir "undefined"
console.log(localLetAnimal);  // inget sker
console.log(localConstAnimal); // inget sker
*/

//Användning i blocket:
{
    var globalVarAnimal = "Lejon";
    let localLetAnimal = "Tiger";
    const localConstAnimal = "Elefant";

    // I blocket, alla tre skrivs ut korrekt om de ligger i blocket:
    console.log("I blocket:", { globalVarAnimal, localLetAnimal, localConstAnimal });


}


//Efter blocket: Endast variabeln deklarerad med var är fortfarande tillgänglig utanför blocket.  
// Variablerna deklarerade med let och const existerar bara inom blocket och ger därför fel om man försöker använda dem här.
console.log("Efter blocket", {globalVarAnimal}); //funkar
//console.log(localLetAnimal);  // funkar inte
//console.log(localConstAnimal); // funkar inte


/* Reflektion uppgift 2:
   1. Variabeln var har ingen blockscope – den "läcker" ut ur blocket.
      let och const stannar däremot inne i blocket och kan bara användas där.

   2. När man använder console.log:
      - Före blocket: variablerna finns inte än vilket ger fel.
      - I blocket: alla fungerar som de ska.
      - Efter blocket: bara var fungerar, let och const ger fel.
*/

//UPPGIFT 3

console.log("3" == 3);
console.log("3" === 3);

console.log(NaN === NaN);
console.log(null == undefined);
console.log(null === undefined);

//Ternary-operatorer
console.log(undefined ? "truthy" : "falsy");

/* Reflektion uppgift 3:
   1. Jämförelser:
      - == gör typkonvertering, till exempel '3' blir 3 och jämförelsen blir true.
      - === jämför både värde och typ, så '3' och 3 är inte samma och blir false.
      - NaN jämfört med NaN är alltid false.
      - null och undefined är lika med varandra med ==, men inte med ===.

   2. I ternary-operatorer eller if-satser testas uttryck som "truthy" eller "falsy".
      Till exempel räknas undefined som falsy.

   3. Skillnader mellan NaN, undefined och null:
      - NaN betyder "Not a Number" och uppstår vid ogiltiga beräkningar.
      - undefined betyder att variabeln finns men saknar värde.
      - null är ett medvetet tomt värde som man själv sätter.
*/

// UPPGIFT 4

let myName = "Khalid"

// Funktion med parameter
function myUser(userName) {
    console.log("Mitt efternamn är:", userName);
    return "Tjena " + userName;
}

console.log(myUser("Abdi"));

let Message = myUser("Mohammed");
console.log(Message);

console.log("Mitt förnamn är:", myName);

/* Reflektion uppgift 4:
   1. Funktionsdeklarationer skapas vid tolkning och kan anropas innan de skrivs i koden.
      Funktionsuttryck och arrow-funktioner skapas först vid körning och kan ENDAST anropas efter att de definierats.
      Jag valde funktionsdeklaration eftersom den är tydlig och fungerar för uppgiften.

   2. Funktionsdeklarationer kan anropas innan de står i koden. Arrow/expressions kan inte.

   3. Parametern 'userName' inne i funktionen är lokal och påverkar inte den globala variabeln 'myName'.
      Den globala variabeln används utanför funktionen.

   4. Parameter = variabel som finns i själva funktionen (t.ex. 'userName').
      Argument = värdet man skickar in när funktionen anropas (t.ex. "Abdi").
      Variabel = allmänt ord för en namngiven lagringsplats i JavaScript.
*/
