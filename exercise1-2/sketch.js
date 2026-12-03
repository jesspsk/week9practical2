let rectY = 180;
let rectX = 20;
let rectHeight = 50;
let compY = 180;
let compX = 360;
let compHeight = 50;
let circleY;
let circleX = 200;
let dirX = 1;
let dirY;

function setup(){
    createCanvas(400, 400)
    circleY = random(20,height-20)
    dirY = random(-1, 1)
}

function draw(){
    background(0);
    fill(255)
    rect(rectX, rectY, 20, rectHeight);
    rect(compX, compY, 20, compHeight)
    fill(100, 159, 240)
    circle(circleX, circleY, 20)
    compMove()
    if(hit() === true){
        dirX *= -1
        dirY = random(-1, 1)
        if(dirY === 0){
            dirY = 1
        }
    }
    if(offScreen() === false){
        circleX -= 2 * dirX
        circleY -= 1 * dirY
    }
}

function compMove(){
    if(circleY < compY + compHeight/2){
        compY -= 1
    } else if( circleY > compY + compHeight/2){
        compY += 1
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
    if (compHeight > 50){
        compHeight -= 10
    } else {
        compHeight = 50
    }
}

function reset(){
    circleY = random(height);
    circleX = 200;
    dirX = 1;
    dirY = 1;
}

function hit(){
    if (circleX - 10 === rectX + 20 && circleY + 10 > rectY && circleY - 10 < rectY + rectHeight){
        rectHeight += 5;
        return true
    } else if(circleX + 10 === compX && circleY + 10 > compY && circleY - 10 < compY + compHeight){
        compHeight += 5;
        return true
    } else {
        return false
    }
}