// script.js

// Function to handle button click events
function selectOption(option) {
    if (option === 'yes') {
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none';
            displayCatHeart();
            launchConfetti(); // 🎉 CONFETTI ADDED
        });
    } else if (option === 'no') {
        document.getElementById('no-button').innerText = 'You sure?'; 

        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2;
        yesButton.style.fontSize = newSize + 'px';
    } else {
        alert('Invalid option!');
    }
}

// Rainbow flash
function flashRainbowColors(callback) {
    var colors = ['#4b0082','#ffe600','#4b0082','#ffe600','#4b0082','#4b0082','#4b0082'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.background = colors[i];
        i = (i + 1) % colors.length;
    },200);

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.background = "linear-gradient(135deg,#6a0dad,#ffd60a)";
        if(callback){ callback(); }
    },2000);
}

// 🎉 CONFETTI FUNCTION
function launchConfetti() {
    var duration = 3000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 6,
            angle: 60,
            spread: 70,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 6,
            angle: 120,
            spread: 70,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

// Display the cat.gif initially
function displayCat() {
    var imageContainer = document.getElementById('image-container');
    var catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Display the cat-heart.gif
function displayCatHeart() {
    document.getElementById('image-container').innerHTML = '';
    var imageContainer = document.getElementById('image-container');
    var catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif';
    catHeartImage.alt = 'Cat Heart';
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        document.getElementById('options').style.display = 'none';
    };
}

// 💜 HEART RAIN
function startHeartRain() {
    setInterval(function() {
        var heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "💜";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = (16 + Math.random() * 30) + "px";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        },6000);

    },300);

}

startHeartRain();

// Display cat initially
displayCat();

