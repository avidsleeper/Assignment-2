let wordUser = prompt("Enter a word to check: ");
function palindrome(wordInput){
    for (let letter = 0; letter < wordInput.length/2; letter++) {
        if(wordInput[letter] !== wordInput[wordInput.length - letter - 1]) {
            return "The word is not a palindrome.";
        }
    }
    return "The word is a palindrome.";
}
let palindromeStatement = palindrome(wordUser);
document.getElementById("palindromeStatement").innerHTML = palindromeStatement;
