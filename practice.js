let message1 = "!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let message2 =  "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB"
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY"
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ"

let transformedMessage1 = message1.split("").reverse("").join("");
let transformedMessage2 = message2.split("").reverse("").join("");
let transformedMessage3 = message3.split("").reverse("").join("");
let transformedMessage4 = message4.split("").reverse("").join("");

console.log(`
    Transformed messages are:
    
    Message 1.) ${transformedMessage1}
    Message 2.) ${transformedMessage2}
    Message 3.) ${transformedMessage3}
    Message 4.) ${transformedMessage4}`);

let shortMessage = "It's very rewarding seeing what I can accomplish with coding!";

let tramsformedShortMessage = shortMessage.split("").reverse("").join("");

console.log(tramsformedShortMessage);