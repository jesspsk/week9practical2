let rectY = 180;
let rectX = 20;
let rectHeight = 50;
let circleY;
let circleX = 380
let dirX = 1;

function setup(){
    createCanvas(400, 400)
    circleY = random(20,height-20)
}

function draw(){
    background(0);
    fill(255)
    rect(rectX, rectY, 20, rectHeight);
    fill(100, 159, 240)
    circle(circleX, circleY, 20)
    if(hit() === true){
        dirX *= -1
    }
    if(offScreen() === false){
        circleX -= 2 * dirX
    }
}

function keyPressed(){
    if(key === 'w'){
        rectY -= 9
    } else if(key === 's'){
        rectY += 9
    }
}

function offScreen(){
    if(circleX < -10){
        resetHeight()
        reset()
        return true
    } else if(circleX > width + 10){
        reset()
    } else {
        return false
    }
}

function resetHeight(){
    if (rectHeight > 50){
        rectHeight -= 10
    } else {
        rectHeight = 50
    }
}

function reset(){
    circleY = random(height);
    circleX = 380;
    dirX = 1;
}

function hit(){
    if (circleX - 10 === rectX + 20 && circleY + 10 > rectY && circleY - 10 < rectY + rectHeight){
        rectHeight += 5;
        return true
    } else {
        return false
    }
}