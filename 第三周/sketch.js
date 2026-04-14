function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100);
}

function draw() {
  background(50,15,90);
  for (let i = 0; i < width; i+= 100 ) {
    //var clr = color(i/width*360, 80, 100);
    //clr.setAlpha(i/width);
    //fill(clr);
   ellipse(i, height/2, 50, 50);

  }
}
