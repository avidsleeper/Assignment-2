let wordUser = prompt("Enter a word to reverse: ");
function reverseString(wordInput){
    let newWord = wordInput.split('');
    newWord.reverse()
    let revWord = newWord.join('')
    return revWord;
}

let reversedWord = reverseString(wordUser);
document.getElementById("reversedWord").innerHTML = reversedWord;
