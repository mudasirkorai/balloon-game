const gameArea = document.getElementById('gameArea');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const resetBtn = document.getElementById('resetBtn');

let score = 0;
let time = 60;
let intervalId;
let balloonInterval;

// Create a balloon
function createBalloon(){
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');

  // 20% chance bomb
  const isBomb = Math.random() < 0.2;
  balloon.classList.add(isBomb?'bomb':'normal');
  balloon.textContent = isBomb?'💣':'🎈';

  // Random horizontal position
  const x = Math.random() * (gameArea.offsetWidth - 50);
  balloon.style.left = x + 'px';
  balloon.style.bottom = '0px';
  gameArea.appendChild(balloon);

  // Move balloon up
  let pos = 0;
  const speed = 1 + Math.random()*2; // pixels per frame
  const moveId = setInterval(()=>{
    pos += speed;
    balloon.style.bottom = pos + 'px';
    if(pos > gameArea.offsetHeight){
      balloon.remove();
      clearInterval(moveId);
    }
  }, 16);

  // Click event
  balloon.addEventListener('click', ()=>{
    if(isBomb){
      score -=5;
    }else{
      score +=1;
    }
    scoreEl.textContent = score;
    balloon.remove();
    clearInterval(moveId);
  });
}

// Start game
function startGame(){
  score=0;
  time=60;
  scoreEl.textContent = score;
  timerEl.textContent = time;

  balloonInterval = setInterval(createBalloon, 800); // new balloon every 0.8s

  intervalId = setInterval(()=>{
    time--;
    timerEl.textContent = time;
    if(time<=0){
      clearInterval(intervalId);
      clearInterval(balloonInterval);
      alert('Time Over! Your Score: '+score);
    }
  },1000);
}

// Reset button
resetBtn.addEventListener('click', ()=>{
  clearInterval(intervalId);
  clearInterval(balloonInterval);
  gameArea.innerHTML='';
  startGame();
});

// Init
startGame();
