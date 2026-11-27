var x = 200;
var y = 200; 
var movex = 0;
var movey = 0;
var backstreet = new Audio("LargerThanLife.mp3");
var circlex = 500;
var circley = 500;

function setup() {
    createCanvas(400, 400);
}
function draw() {
    background(100, 0, 0);

fill(0);
     noStroke();
     textSize(12);
     text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);

    

    //obstacles
    fill('red');
    square(100, 80, 80)
    fill('red');
    square(100, 240, 80);

    //win square
    fill('green');
    square(0, 0, 100);

    //Player
    fill(255);
    image(playerImage, x, y, 100, 100);

    //win stuff
    if (x < 100 && y < 100) {
        fill('green');
        textSize(24);
        text("Backstreets Back, Alright!", 100, 200);
        backstreet.play();
    }


    //mousemove 
    fill('blue');
    circle(circlex, circley, 50);

    
    //Player movement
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
function mouseClicked() {
    circlex = mouseX;
    circley = mouseY;
}
