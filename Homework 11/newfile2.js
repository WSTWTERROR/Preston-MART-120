var x = 200;
var y = 200;
var movex = 0;
var movey = 0;
var backstreet = new Audio("LargerThanLife.mp3");
var circlex = 500;
var circley = 500;
var circlesize = 50;
var squarex = 100;
var squarey1 = 40;
var squarey2 = 240;
var obstaclesize = 80;
var obstaclesize2 = 50;
var winx = 0;
var winy = 0;
var winsize = 100;

function setup() {
    createCanvas(400, 400);
}
function draw() {
    background(0, 0, 0);
    createSquare(squarex, squarey1, obstaclesize);
    createWinSquare(winx, winy, winsize);
    createCircle();
    createPlayer();
    controlPlayer();
    winCondition();
    createBorder();
    fill(0);
    noStroke();
    textSize(12);
    text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);

}

    //obstacles
    function createSquare(squarex, squarey1, obstaclesize) {
        fill('red');
        square(random(0,400), squarey1, obstaclesize);
        fill('beige')
        square(random(0,400), random(100,200), obstaclesize2);
        
    }

    

    //win square
    function createWinSquare(winx, winy, winsize) {
        fill('green');
        square(winx, winy, winsize);
    }


    //Player
    function createPlayer() {
        fill(255);
        image(playerImage, x, y, 100, 100);
    }

    //win stuff
    function winCondition() {
        if (x < 100 && y < 100) {
            fill('green');
            textSize(24);
            text("Backstreets Back, Alright!", 100, 200);
            backstreet.play();
        } else {
            backstreet.pause();
        }
    }


    //Circle Click 
    function createCircle() {
        fill('blue');
        circle(circlex, circley, circlesize);
    }
    function mouseClicked() {
        circlex = mouseX;
        circley = mouseY;
    }

    //Player movement
    function controlPlayer() {
        if (keyIsDown(68) && x < 350) {
            x += 10;
        }
        if (keyIsDown(65) && x > 0) {
            x -= 10;
        }
        else if (keyIsDown(87) && y > 0) {
            y -= 10;
        }
        else if (keyIsDown(83) && y < 350) {
            y += 10;
        }
    }
    //Border 
    function createBorder() {
        stroke("blue");
        strokeWeight(10);
        noFill();
        rect(0, 0, 400, 400);
    }


function preload() {
    playerImage = loadImage("Bstreet.png");
}
