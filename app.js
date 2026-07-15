console.log('ok');
const rightArea=document.querySelector('#right')
const ScoreArea=document.querySelector('#Score')
const HighScoreArea=document.querySelector('#HighScore')
let score=20;
let highScore=0;
ScoreArea.textContent=score;
HighScoreArea.textContent=highScore
let guessedNumber=Math.ceil(Math.random()*20)
console.log(guessedNumber);

const CheckBtn=document.querySelector('#CheckBtn')
CheckBtn.addEventListener('click',function(){

  const input=document.querySelector('input').value
  if (isNaN(input)) {
    alert('your a not number please choose ka correct Number')
    return
  }
  if (input==guessedNumber) {
    console.log('you Won');
       rightArea.children[0].textContent='you Won'
       score++
       ScoreArea.textContent=score;
       if (score>highScore) {
        highScore=score
        HighScoreArea.textContent=highScore
       }
  }else{
  const difference=guessedNumber-input
let message;
    if (difference<0) {
      if (difference ==-1||difference ==-2) {
        message="you are high but very close"
      } else {
        message="you are high"
      }
  }else{
     if (difference ==1||difference ==2) {
        message="you are low but very close"
      } else {
        message="you are low"
      }

  }
    console.log('you Lost');
   rightArea.children[0].textContent=message
           score--
           ScoreArea.textContent=score;
  }
})


const Againbtn=document.querySelector('#Again')
Againbtn.addEventListener("click",function(){
  score=20;
  rightArea.children[0].textContent='Start Guessing..'
guessedNumber=Math.ceil(Math.random()*20)
           ScoreArea.textContent=score;

})