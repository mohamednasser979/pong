// select canavas
const canvas = document.querySelector("#pong");
const ctx = canvas.getContext("2d");

const com_level = 0.1;
const player_height = 100;
const player_width = 10;
const ball_start_speed = 0.5;
const ball_dalta_speed = 0.1;

const player = {
  x: 0,
  y: canvas.height / 2 - player_height / 2,
  width: player_width,
  height: player_height,
  color: "#3ab0ff",
  score: 0,
};
const computer = {
  x: canvas.width - player_width,
  y: canvas.height / 2 - player_height / 2,
  width: player_width,
  height: player_height,
  color: "#ff1e0f",
  score: 0,
};
const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: 10,
  speed: ball_start_speed,
  velocityX: 5,
  velocityY: 5,
  color: "#3ab0ff",
};

//game opject
const net = {
  x: canvas.width / 2 - 1,
  y: 0,
  width: 2,
  height: 10,
  color: "#59ce8f",
};
// Draw Shapes & Text Function
function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}
// drawRect(0, 0, canvas.width, canvas.height, "black");

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2, false);
  ctx.closePath();
  ctx.fill();
}
// drawCircle(100, 100, 50, "white");

function drawText(text, x, y, color) {
  ctx.fillStyle = color;
  ctx.font = "45px fantasy";
  ctx.fillText(text, x, y);
}
// drawText("Pong Game", 200, 300, "blue");

function drawNet() {
  for (let i = 0; i <= canvas.height; i += 15) {
    drawRect(net.x, net.y + i, net.width, net.height, net.color);
  }
}

// redraw canvas
function render() {
  // clear the canvas
  drawRect(0, 0, canvas.width, canvas.height, "#e8f9fd");

  // draw the net
  drawNet();

  //draw scor
  drawText(player.score, canvas.width / 4.5, canvas.height / 5, "#59ce8f");
  drawText(computer.score, (3 * canvas.width) / 4, canvas.height / 5, "59ce8f");

  //draw player & computer
  drawRect(player.x, player.y, player.width, player.height, player.color);
  drawRect(
    computer.x,
    computer.y,
    computer.width,
    computer.height,
    computer.color
  );

  // draw the ball
  drawCircle(ball.x, ball.y, ball.radius, ball.color);
}

// check collisions
function collision(b, p) {
    b.top = b.y - b.radius;
    b.bottom = b.y + b.radius;
    b.left = b.x - b.radius;
    b.right = b.x + b.radius;

    p.top = p.y;
    p.bottom = p.y + p.height;
    p.left = p.x;
    p.right = p.x + p.width;

    return(
        b.right > p.left && b.bottom > p.top && b.left < p.right && b.top < p.bottom 
    );
}
// reset ball
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.speed = ball_start_speed;
    ball.velocityX = -ball.velocityX;
}

//player movment
    canvas.addEventListener('mousemove', (e) =>{
        if (paused) return;
        let rect = canvas.getBoundingClientRect();
        player.y = e.clientY - rect.top - player.height / 2
    })

function lerp(a, b, t) {
    return a + (b - a) * t;
}
let paused = false;
function update() {
    if (paused) return;
  // ball movment
    ball.x += ball.velocityX * ball.speed;
    ball.y += ball.velocityY * ball.speed;

    // ball collision top & bottom border
    if(ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0){
        ball.velocityY = -ball.velocityY;
    }

    //ball collision players
    let selectedPlayer = ball.x < canvas.width / 2 ? player : computer;
    if (collision(ball, selectedPlayer)){
        ball.velocityX = -ball.velocityX;

        //ball hits a player speed ++
        ball.speed += ball_dalta_speed;
    }

    //computer movment (simple AI)
    let targetPos = ball.y - computer.height / 2;
    let currentpos = computer.y;
    computer.y = lerp(currentpos, targetPos, com_level);

    //update score
    if(ball.x - ball.radius < 0){
        // incress computer score
        computer.score++;
        resetBall();
    }else if(ball.x + ball.radius > canvas.width){
        // incress player score
        player.score++;
        resetBall();
    }

}
// game init
function game() {
  update();
  render();
}
// loop
const fbs = 60;
setInterval(game, 1000 / fbs);

// pause botton
const pausebtn = document.querySelector("#pause");
pausebtn.addEventListener('click', () =>{
    if (pausebtn.innerHTML === "Resume") {
        pausebtn.innerHTML = "Pause";
        paused = false;
    }else{
        pausebtn.innerHTML = "Resume";
        paused = true;
    }
})
