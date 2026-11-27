// Kata JS 6 : Traducteur de morse
// Complète ce fichier étape par étape. Les identifiants HTML sont déjà prêts.

// Éléments de la page (utile pour l'étape 5)
const latinInput = document.querySelector("#latin-input");
const morseOutput = document.querySelector("#morse-output");
const encodeBtn = document.querySelector("#encode-btn");

const morseInput = document.querySelector("#morse-input");
const latinOutput = document.querySelector("#latin-output");
const decodeBtn = document.querySelector("#decode-btn");

// Étape 1 : getLatinCharacterList

function getLatinCharacterList(latin) {
    const tableau = [...latin];
    return tableau
}

// Étape 2 : dictionnaire latinToMorse (annexe 1) et translateLatinCharacter

const latinToMorse = {
	'A':'.-',
	'B':'-...',
	'C':'-.-.',
	'D':'-..',
	'E':'.',
	'F':'..-.',
	'G':'--.',
	'H':'....',
	'I':'..',
	'J':'.---',
	'K':'-.-',
	'L':'.-..',
	'M':'--',
	'N':'-.',
	'O':'---',
	'P':'.--.',
	'Q':'--.-',
	'R':'.-.',
	'S':'...',
	'T':'-',
	'U':'..-',
	'V':'...-',
	'W':'.--',
	'X':'-..-',
	'Y':'-.--',
	'Z':'--..',
    ' ': '/'
}

function translateLatinCharacter(caractere) {
   const tradlatinToMorse = latinToMorse[caractere.toUpperCase()]
   return tradlatinToMorse
}

// Étape 3 : encode

function encode(latin) {
    const tableauTexte = getLatinCharacterList(latin);
    const traduireTableauTexte = tableauTexte.map(lettre => 
        translateLatinCharacter(lettre)
    );
    return traduireTableauTexte;
}

// Étape 4 : dictionnaire morseToLatin (annexe 2), getMorseCharacterList,
// translateMorseCharacter et decode

const morseToLatin = {
  '-': "T",
  '--': "M",
  '---': "O",
  '--.': "G",
  '--.-': "Q",
  '--..': "Z",
  '-.': "N",
  '-.-': "K",
  '-.--': "Y",
  '-.-.': "C",
  '-..': "D",
  '-..-': "X",
  '-...': "B",
  '.': "E",
  '.-': "A",
  '.--': "W",
  '.---': "J",
  '.--.': "P",
  '.-.': "R",
  '.-..': "L",
  '..': "I",
  '..-': "U",
  '..-.': "F",
  '...': "S",
  '...-': "V",
  '....': "H",
  '/': ' '
}

function getMorseCharacterList(morse) {
    const tableau = morse.split(" ");
    return tableau
}


function translateMorseCharacter(caractere) {
    const tradMorseToLatin = morseToLatin[caractere]
    return tradMorseToLatin
}

function decode(morse) {
    const tableauTexte = getMorseCharacterList(morse);
    const traduireTableauTexte = tableauTexte.map(code => 
        translateMorseCharacter(code)
    );
    return traduireTableauTexte;
}

// Étape 5 : écouteurs de clic sur les deux boutons

function actionTradLvM() {
    encodeBtn.addEventListener("click", () => {
        const champLvM = latinInput.value;
        const tradLvM = encode(champLvM);

        morseOutput.textContent = tradLvM.join(" ");
    });
}

actionTradLvM();


function actionTradMvL() {
    decodeBtn.addEventListener("click", () => {
        const champMvL = morseInput.value;
        const tradMvL = decode(champMvL);

        latinOutput.textContent = tradMvL.join("");
    });
}

actionTradMvL();