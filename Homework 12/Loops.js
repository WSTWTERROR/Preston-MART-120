var x = 200;
var y = 200;
var movex = 0;
var movey = 0;
var backstreet = new Audio("LargerThanLife.mp3");
var circlex = 500;
var circley = 500;
var circlesize = 50;
var squarex = 100;
var squarey1 = 80;
var squarey2 = 240;
var obstaclesize = 80;
var obstaclesize2 = 50;
var winx = 0;
var winy = 0;
var winsize = 100;
var myXs = [];
var myYs = [];
var speed = [];
var x3 = 50;
var y3 = 50;
var red = [];
var green = [];
var blue = [];

function setup() {
    createCanvas(400, 400);
    for (var i = 0; i < 100; i++){ 
        myXs[i] = x3;
        myYs[i] = y3;
        speed[i] = random(-10, 10);
        red[i] = random(1, 255);
        green[i] = random(1, 255);
        blue[i] = random(1, 255);
        x3 += 50; 
        y3 += 50;
    }
        }
function draw() {
    background(255, 0, 255);
    createSquare(squarex, squarey1, obstaclesize);
    createWinSquare(winx, winy, winsize);
    createCircle();
    createPlayer();
    controlPlayer();
    winCondition();
    fill(0);
    noStroke();
    textSize(12);
    text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);
    for(var i = 0; i < myXs.length; i++){
        fill(red[i], green[i], blue[i]);
        circle(myXs[i], myYs[i], random(25, 50));
        myXs[i] += speed[i];
        if(myXs[i] > width){
            myXs[i] = 0;
        }
    }

}

    //obstacles
    function createSquare(squarex, squarey1, obstaclesize) {
        fill('red');
        square(squarex, squarey1, obstaclesize);
        fill('beige')
        square(squarex, squarey2, obstaclesize2);
        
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
    


function preload() {
    playerImage = loadImage("Bstreet.png");
}

