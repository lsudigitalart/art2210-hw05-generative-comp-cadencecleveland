let L = [];
let penColor;


function setup() {
  createCanvas(400, 400);
  noFill();
  strokeWeight(2);
  penColor = color(random(255), random(255), random(255));
  build();

  
}

function build() {
  randomSeed(millis());
  noiseSeed(millis());
  L = [];
  let y = 40;

  let xs = [];
  for (let x = 20; x <= 380; x += 8) xs.push(x);
  let base = xs.map((x, i) => createVector(x, y + map(noise(i * 0.1), 0, 1, -10, 10)));
  L.push(base);

  while (y < 360) {
    let prev = L[L.length - 1];
    y += 10;
    let next = prev.map(v => createVector(v.x + random(-1, 1), v.y + 10 + random(-1, 1)));
    L.push(next);
  }
}

function draw() {
  background(255);
  let col = [color(0), color(220, 40, 40), color(245, 200, 60), color(40, 90, 220)];

  for (let i = 0; i < L.length; i++) {
    stroke(i === 0 ? col[0] : col[1 + ((i - 1) % 3)]);
    beginShape();
    for (let v of L[i]) vertex(v.x, v.y);
    endShape();
  }

  noStroke();
  fill(penColor);
  ellipse(mouseX, mouseY, 8, 8);

  textAlign(CENTER, TOP);
  textSize(20);
  text("Click on the image and watch it change.", width / 2, 10);
}

function mousePressed() {
  penColor = color(random(255), random(255), random(255));
  build();
}