import { letters, words, upperString, titleString, backwardsLetters, backwardsWords, palindrome } from './functions.js'

document.querySelector('#app').innerHTML = `
  <p>Abre la consola</p>
`

'use strict';

function analyzePhrase() {
    const phrase = prompt('Por favor, introduce una frase:');


    if (phrase === null || phrase.trim() === '') {
        console.log('No se ha introducido ninguna frase válida.');
        return;
    }

    console.log(`Frase: "${phrase}"`);

    console.log(`${letters(phrase)} letras y ${words(phrase)} palabras`);

    console.log(upperString(phrase));

    console.log(titleString(phrase));

    console.log(backwardsLetters(phrase));

    console.log(backwardsWords(phrase));

    console.log(palindrome(phrase) ? 'Sí es un palíndromo' : 'No es un palíndromo');
}

analyzePhrase();
