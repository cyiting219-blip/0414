// Global variables
let shapes = [];
let song;
let amplitude;
// Define base points for a polygon (e.g., a hexagon-like shape)
let points = [
  [-3, 5],
  [5, 6],
  [8, 0],
  [4, -5],
  [-4, -4],
  [-6, 0]
];

function preload() {
  // Load the sound file.
  // "Failed to load resource 404" 表示指定的位置沒有檔案。
  // 解決方式有兩種：
  // 1. 將想用的 mp3 放在專案目錄（例如與 sketch.js 同層的 sound.mp3），
  //    然後把下方路徑改成 'sound.mp3' 或 './sound.mp3'。
  // 2. 改用一個確定存在的線上資源，例如自己的伺服器或其它網址。
  // 目前範例改成載入本地 sound.mp3，若尚未新增，請自行下載並放置。

  song = loadSound(
    'sound.mp3',  // 本地檔案路徑
    () => console.log('Sound loaded successfully!'),
    (err) => {
      console.error('Error loading sound:', err);
      // 若本地檔案不存在，可再次嘗試載入線上備援
      loadSound('https://p5js.org/assets/examples/assets/beat.mp3',
                () => console.log('Fallback sound loaded'),
                (e) => console.error('Fallback also failed', e));
    }
  );
}

function setup() {
  // Initialize canvas
  createCanvas(windowWidth, windowHeight);

  // 動態加入 favicon 以解決 favicon.ico 404 錯誤
  if (!document.querySelector("link[rel~='icon']")) {
    let link = document.createElement('link');
    link.rel = 'icon';
    link.href = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    document.head.appendChild(link);
  }

  // Initialize amplitude analyzer
  amplitude = new p5.Amplitude();

  // Start playing the song in a loop
  // Note: Browsers may require user interaction (click) before audio starts.
  song.loop();

  // Generate 10 shape objects
  for (let i = 0; i < 10; i++) {
    // Create deformed points for this shape
    let shapePoints = points.map(pt => {
      // Multiply x and y by a random multiplier between 10 and 30 to create deformation
      return {
        x: pt[0] * random(10, 30),
        y: pt[1] * random(10, 30)
      };
    });

    let shape = {
      x: random(0, windowWidth),
      y: random(0, windowHeight),
      dx: random(-3, 3),
      dy: random(-3, 3),
      scale: random(1, 10),
      color: color(random(255), random(255), random(255)),
      points: shapePoints
    };
    shapes.push(shape);
  }
}

function draw() {
  background('#ffcdb2');
  strokeWeight(2);

  // Get volume level (0 to 1)
  let level = amplitude.getLevel();
  // Map level to a scale factor (0.5 to 2)
  let sizeFactor = map(level, 0, 1, 0.5, 2);

  // Update and draw each shape
  for (let shape of shapes) {
    // Update position
    shape.x += shape.dx;
    shape.y += shape.dy;

    // Bounce off edges
    if (shape.x < 0 || shape.x > windowWidth) {
      shape.dx *= -1;
    }
    if (shape.y < 0 || shape.y > windowHeight) {
      shape.dy *= -1;
    }

    // Set appearance
    fill(shape.color);
    stroke(shape.color);

    // Apply transformations
    push();
    translate(shape.x, shape.y);
    scale(sizeFactor); // Scale based on audio amplitude

    // Draw the polygon
    beginShape();
    for (let pt of shape.points) {
      vertex(pt.x, pt.y);
    }
    endShape(CLOSE);

    pop();
  }
}

// Ensure audio context starts on user interaction if blocked by browser
function mousePressed() {
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }
}
