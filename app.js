let drawnedNumberList = [];
let maximumNumber = 10;
let secretNumber = generateRandownNumber();
let tries = 1;

function showTextOnScreen(tag , text) {
    let blank = document.querySelector(tag);
    blank.innerHTML = text;
    responsiveVoice.speak(text, 'UK English Female', {rate: 1.2});
    
    // alternative for speech
    // if ('speechSynthesis' in window) {
    //  let utterance = new SpeechSynthesisUtterance(text);
    //  utterance.lang = 'en-GB'; 
    //  utterance.rate = 1.4; 
    //  window.speechSynthesis.speak(utterance); 
    //} else {
    //  console.log("Web Speech API not supported in this browser.");
    //}
}

function showInitialMessage() {
    showTextOnScreen('h1', 'Secret Number Game');
    showTextOnScreen('p' , 'Choose a number between 1 and 100');    
}

showInitialMessage();
   
function verifyGuess() {
    let guess = document.querySelector('input').value;
    
    if (guess == secretNumber){
        showTextOnScreen('h1', 'You won!');
        let wordTry = tries > 1 ? 'tries' : 'try';
        let messageTry = `You have found the secret number in ${tries} ${wordTry}`;
        showTextOnScreen('p', `${messageTry}`);
        document.getElementById('reset').removeAttribute('disabled');

    } else {
        if(guess > secretNumber){
            showTextOnScreen('p', 'The secret number is lower');
        } else{
            showTextOnScreen('p', 'The secret number is higher');
        }
        tries ++;
        clearSpace();
    }
}

function generateRandownNumber() {
   let drawnedNumber = parseInt(Math.random() * 100 + 1);
   let quantityOfElements =  drawnedNumberList.length;
   if (quantityOfElements == maximumNumber) {
    drawnedNumberList = [];
   } 
   if(drawnedNumberList.includes(drawnedNumber)) {
    return generateRandownNumber();
   } else {
       drawnedNumberList.push(drawnedNumber);
       console.log(drawnedNumberList);
       return drawnedNumber;
   } 
}
function clearSpace(){
    guess = document.querySelector('input');
    guess.value = ''
}
function resetGame() {
    secretNumber = generateRandownNumber();
    clearSpace();
    tries = 1;
    showInitialMessage();
    document.getElementById('reset').setAttribute('disabled', true);
} 