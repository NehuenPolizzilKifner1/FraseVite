'use strict';

function letters(string) {
    if (typeof string !== 'string' || string.trim() === '') return 0;
    return string.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '').length;
}

function words(string) {
    if (typeof string !== 'string' || string.trim() === '') return 0;
    return string.trim().split(/\s+/).length;
}

function upperString(string) {
    if (typeof string !== 'string' || string.trim() === '') return '';
    return string.toUpperCase();
}

function titleString(string) {
    if (typeof string !== 'string' || string.trim() === '') return '';
    return string
        .trim()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

function backwardsLetters(string) {
    if (typeof string !== 'string' || string.trim() === '') return '';
    return string.split('').reverse().join('');
}

function backwardsWords(string) {
    if (typeof string !== 'string' || string.trim() === '') return '';
    return string.trim().split(/\s+/).reverse().join(' ');
}

function palindrome(string) {
    if (typeof string !== 'string' || string.trim() === '') return false;
    const cleanString = string.toLowerCase().replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, '');
    return cleanString === cleanString.split('').reverse().join('');
}

export {
	letters,
	words,
	upperString,
	titleString,
	backwardsLetters,
	backwardsWords,
	palindrome
}
