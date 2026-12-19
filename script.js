let Gamestart = document.getElementById('game-start');
let Gamestartshowtext = document.getElementById('game-start-show-text');
let Time = document.getElementById('time');
let Score = document.getElementById('score');
let Colorbtns = document.querySelectorAll('.inside-btn button');

let time = 15;
let timer;
let score = 0;

// 1. Quotes lagaye
let Somecolor = ["Red", "Blue", "Green", "Black"];
let Targetcolor = "";

function newColor() {
    let random = Math.floor(Math.random() * 4);
    Targetcolor = Somecolor[random];
    // 2. .innerHTML lagaya
    Gamestartshowtext.innerHTML = 'Click: ' + Targetcolor;
}

Gamestart.addEventListener('click', function() {
    clearInterval(timer); 
    time = 15;
    score = 0; 
    // Reset score

    Time.innerHTML = time; 
    Score.innerHTML = score;
    
    // 3. Hardcoded "Red" ki jagah newColor() call kiya
    newColor();

    timer = setInterval(function() {
        time--;
        Time.innerHTML = time;

        if (time === 0) {
            clearInterval(timer);
            Gamestartshowtext.innerHTML = `Sorry Game Over : ${score}`;
        }
    }, 1000);
}); // <--- Gamestart yahan khatam kar diya

// 4. Button clicks ko bahar nikala aur color match check lagaya
Colorbtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        // Sirf tab kaam kare jab game chal rahi ho (time > 0 aur Targetcolor set ho)
        if (time > 0 && Targetcolor !== "") {
            
            if (btn.innerText.trim().toLowerCase() === Targetcolor.toLowerCase()) {
                // Sahi color click karne par
                score++;
                Score.innerHTML = score;
                newColor(); 
            } else {
                // Ghalat color click karne par foran Game Over
                clearInterval(timer);
                time = 0;
                Time.innerHTML = time;
                Gamestartshowtext.innerHTML = `Wrong Color! Game Over : ${score}`;
            }
            
        }
    });
});
