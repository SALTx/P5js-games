// =====================================================================
// LEVEL 0 - LEVEL NAME (placeholder)
// ---------------------------------------------------------------------
// Goal: say in one line what the reader will make.
//   * CLICK or press SPACE  -> the circle changes colour
//
// Big idea of this level: the same one as the blue card on the page
// =====================================================================


// ---------------------------------------------------------------------
// 1. VARIABLES
// Numbers the reader can play with go here, each with a short comment.
// ---------------------------------------------------------------------
let circleSize = 120;   // diameter in pixels
let circleColour;       // set in setup(), because color() needs p5 to be ready


// ---------------------------------------------------------------------
// 2. SETUP - runs once when the sketch starts
// ---------------------------------------------------------------------
function setup() {
  // The page layout is made for a canvas 400 wide
  createCanvas(400, 400);
  circleColour = color(80, 160, 255);
}


// ---------------------------------------------------------------------
// 3. DRAW - runs about 60 times every second
// ---------------------------------------------------------------------
function draw() {
  background(230);

  // --- 3a. The thing this level is about ---
  stroke(40);
  strokeWeight(2);
  fill(circleColour);
  circle(width / 2, height / 2, circleSize);

  // --- 3b. Help text + live values, so the reader can see what's changing ---
  noStroke();
  fill(60);
  textSize(14);
  text("Click or press Space to change the colour", 10, 22);
  text("frameCount: " + frameCount, 10, height - 12);
}


// ---------------------------------------------------------------------
// 4. EVENTS - p5 calls each of these ONCE when it happens
// ---------------------------------------------------------------------
function mousePressed() {
  // The rest of the page can be clicked too, so only react on the canvas
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    changeColour();
  }
}

function keyPressed() {
  if (key === " ") {
    changeColour();
    return false;   // stop Space from scrolling the page
  }
}


// ---------------------------------------------------------------------
// 5. HELPER FUNCTIONS
// ---------------------------------------------------------------------
function changeColour() {
  circleColour = color(random(255), random(255), random(255));
}


// =====================================================================
// TRY IT YOURSELF (the same list as the green card on the page)
// 1. Change circleSize to 50, then 300.
// 2. Make the circle follow the mouse.
// 3. BUG HUNT: move changeColour() into draw(). What happens, and why?
// =====================================================================
