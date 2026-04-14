let iframe;
let btnWeek1, btnWeek3, btnWeek4, btnWeek5, btnWeek6;
let particles = [];

function setup() {
  // 建立較大的畫布來作為展覽區
  createCanvas(800, 600);
  
  // 產生背景的記憶粒子
  for(let i = 0; i < 50; i++) {
    particles.push(new Particle());
  }

  // 建立「第一周」按鈕
  btnWeek1 = createButton('第一周');
  btnWeek1.position(50, 120);
  btnWeek1.style('padding', '10px 20px');
  btnWeek1.style('font-size', '16px');
  btnWeek1.style('cursor', 'pointer');
  // 點擊時載入第一周作品
  btnWeek1.mousePressed(() => loadWork('./第一周/index.html')); 

  // 建立「第三周」按鈕
  btnWeek3 = createButton('第三周');
  btnWeek3.position(50, 180);
  btnWeek3.style('padding', '10px 20px');
  btnWeek3.style('font-size', '16px');
  btnWeek3.style('cursor', 'pointer');
  // 點擊時載入第三周作品
  btnWeek3.mousePressed(() => loadWork('./第三周/index.html')); 

  // 建立「第四周」按鈕
  btnWeek4 = createButton('第四周');
  btnWeek4.position(50, 240);
  btnWeek4.style('padding', '10px 20px');
  btnWeek4.style('font-size', '16px');
  btnWeek4.style('cursor', 'pointer');
  // 點擊時載入第四周作品
  btnWeek4.mousePressed(() => loadWork('./第四周/index.html')); 

  // 建立「第五周」按鈕
  btnWeek5 = createButton('第五周');
  btnWeek5.position(50, 300);
  btnWeek5.style('padding', '10px 20px');
  btnWeek5.style('font-size', '16px');
  btnWeek5.style('cursor', 'pointer');
  // 點擊時載入第五周作品
  btnWeek5.mousePressed(() => loadWork('./第五周/index.html')); 

  // 建立「第六周作業」按鈕
  btnWeek6 = createButton('第六周作業');
  btnWeek6.position(50, 360);
  btnWeek6.style('padding', '10px 20px');
  btnWeek6.style('font-size', '16px');
  btnWeek6.style('cursor', 'pointer');
  // 點擊時載入第六周作品
  btnWeek6.mousePressed(() => loadWork('./第六周作業/index.html')); 

  // 建立 iframe 用於展示作品
  iframe = createElement('iframe');
  iframe.position(200, 100);
  iframe.size(550, 450);
  iframe.style('border', '2px solid #5a7b9a'); // 邊框顏色搭配時光主題
  iframe.style('border-radius', '10px');
  iframe.style('background-color', '#ffffff');
  iframe.attribute('src', 'about:blank'); // 預設為空畫面
}

function draw() {
  // 深色背景代表時光宇宙
  background(20, 24, 40);

  // 繪製展覽主題標題
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(36);
  text('時光記憶圖譜', width / 2, 50);

  // 繪製背景粒子與連線 (記憶節點)
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].display();
    for (let j = i + 1; j < particles.length; j++) {
      let d = dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
      // 當兩個記憶節點靠近時，畫出連結線
      if (d < 100) {
        stroke(255, 255, 255, map(d, 0, 100, 150, 0));
        strokeWeight(1);
        line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
      }
    }
  }
}

// 切換 iframe 內容的函式
function loadWork(url) {
  iframe.attribute('src', url);
}

// 定義記憶粒子類別
class Particle {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.vx = random(-0.5, 0.5);
    this.vy = random(-0.5, 0.5);
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    // 碰到邊界反彈
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }
  display() {
    noStroke();
    fill(150, 200, 255, 180); // 淡藍色發光感
    ellipse(this.x, this.y, 6, 6);
  }
}
