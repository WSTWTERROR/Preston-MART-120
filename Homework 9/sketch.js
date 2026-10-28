var myage = 19;
var myname = "Preston Kelly";
var red = 200;
var green = 116;
var blue = 150; 
var x = 150;
var y = 125;
var y2 = 200;
var type = "Times New Roman"
var size = 50;
var movementFont = 1;
var count = 0
function setup(){
    createCanvas(400, 400);
    movement = floor(random() * 10) + 1;
    
}
function draw(){
    background(200, 116, 150);
    
     fill(0);
        noStroke();
        textSize(12);
        text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);

    console.log(myage);
    myage++; 
    console.log(myname);

    

    fill(144, 77, 4);
    circle(x + 50, y - 1, 100)
    
    fill(236, 222, 201);
    square(x, 100, 100);
    fill(0, 0 ,0);
    ellipse(y2, 170, 50, 25);
    fill(255);
    stroke(0);
    circle(170, y, 25);
    fill(255);
    stroke(0);
    circle(230, y, 25);
    fill(0, 50, 100);
    stroke(0);
    rect(x, y2, 100, 200);
    if (x >= 300 || x <= 0){
        movement*= -1;
    }
    if (y >= 400 || y <= 0){
        movement*= -1;
    }

    if (y2 >= 400 || y2 <= 0){
        movement*= -1;
    }
    x += movement;
    y += movement;
    y2 += movement;
    textFont(type);
    textSize(size);
    size += movementFont
    if (count >= 5){
        movementFont*= -1
        count = 0
    }
    count++;
    text("Preston Kelly", 70, 390);
}
