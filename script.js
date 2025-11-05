//sound setup
const sounds = {
    sunny: new Audio('sounds/birds.mp3'),
    rainy: new Audio('sounds/rain.mp3'),
    coffee: new Audio('sounds/coffe.mp3'),
    night: new Audio('sounds/night.mp3'),
    happy: new Audio('sounds/happy.mp3'),
    sad: new Audio('sounds/sad.mp3'),
    background: new Audio('sounds/background.mp3')
};

//loop background softly
sounds.background.loop = true;
sounds.background.volume = 0.4;

let backgroundPlaying = false;

function stopAll(){
    for (let key in sounds){
        if (key !== 'background'){
            sounds[key].pause();
            sounds[key].currentTime = 0;
        }
    }
}

function checkDailyLife() {
    const mood = document.getElementById('mood').value;
    const weather = document.getElementById('weather').value;
    const time = document.getElementById('time').value;
    const output = document.getElementById('output');
    const emoji = document.getElementById('emoji');

    stopAll();

    //start background once user interacts
    if (!backgroundPlaying) {
        sounds.background.play().catch(() => {});
        backgroundPlaying = true;
    }

    let message = '', icon = '', fx;

    if (mood === 'happy' && weather === 'sunny') {
        message = "It's a great day to enjoy the sunshine!";
        icon = '☀️'; fx = sounds.sunny
    } else if (mood === 'tired' && time === 'morning') {
    message = "You need some coffee to start your day!";
    icon = '☕'; fx = sounds.coffee;
  } else if (weather === 'rainy') {
    message = "Maybe stay in and watch a cozy movie!";
    icon = '🌧️'; fx = sounds.rainy;
  } else if (mood === 'sad') {
    message = "Cheer up! Call a friend or listen to your favorite song!";
    icon = '🎶'; fx = sounds.sad;
  } else if (time === 'night') {
    message = "Time to relax and recharge for tomorrow!";
    icon = '🌙'; fx = sounds.night;
  } else {
    message = "Just take it easy and go with the flow!";
    icon = '🌈'; fx = sounds.happy;
  }

  output.textContent = message;
  emoji.textContent = icon;

  // ✨ Reset and trigger emoji animation
    emoji.classList.remove('animate-bounce', 'animate-fade');
    void emoji.offsetWidth; // restart animation
    emoji.classList.add('animate-bounce'); // you can use animate-fade instead

    // 🌟 Create sparkle effect
    const sparkleContainer = document.createElement('div');
    sparkleContainer.classList.add('sparkle-container');
    document.body.appendChild(sparkleContainer);

    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('span');
        sparkle.classList.add('sparkle');
        sparkle.style.left = `${emoji.getBoundingClientRect().left + 10 + Math.random() * 40}px`;
        sparkle.style.top = `${emoji.getBoundingClientRect().top + Math.random() * 30}px`;
        sparkleContainer.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 1000); // remove after animation
    }

        setTimeout(() => sparkleContainer.remove(), 1500);

  if (fx) fx.play();
}
