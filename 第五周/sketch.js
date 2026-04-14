let topVertices = [];
let bottomVertices = [];
let gameState = 0; // 0: 準備中, 1: 遊戲中, 2: 失敗, 3: 成功
let points = 5;

function setup() {
  createCanvas(windowWidth, windowHeight);
  generatePath();
}

function draw() {
  background(220);

  // 繪製起點與終點區域
  drawZones();

  // 設定線條樣式
  stroke(0);
  strokeWeight(2);
  noFill();

  // 使用 vertex 繪製上方線條
  beginShape();
  for (let i = 0; i < points; i++) {
    vertex(topVertices[i].x, topVertices[i].y);
  }
  endShape();

  // 使用 vertex 繪製下方線條
  beginShape();
  for (let i = 0; i < points; i++) {
    vertex(bottomVertices[i].x, bottomVertices[i].y);
  }
  endShape();

  // 處理遊戲狀態及畫面文字
  if (gameState === 0) {
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(16);
    text("點擊左側綠色開始鈕以開始遊戲", width / 2, 30);
  } else if (gameState === 1) {
    // 遊戲進行中，偵測是否碰壁
    checkCollision();
    // 畫一個小紅點跟隨滑鼠，代表當前判定位置
    fill(255, 0, 0);
    noStroke();
    circle(mouseX, mouseY, 4);
  } else if (gameState === 2) {
    fill(255, 0, 0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(36);
    text("遊戲失敗！", width / 2, height / 2);
    textSize(16);
    text("點擊畫面任意處重新開始", width / 2, height / 2 + 40);
  } else if (gameState === 3) {
    fill(0, 150, 0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(36);
    text("遊戲成功！", width / 2, height / 2);
    textSize(16);
    text("點擊畫面任意處重新開始", width / 2, height / 2 + 40);
  }
}

// 視窗大小改變時重新調整畫布與軌道
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  generatePath(); // 重新生成適應新視窗大小的軌道
  gameState = 0;  // 視窗改變後重置回準備狀態
}

// 隨機生成 5 個點的軌道
function generatePath() {
  topVertices = [];
  bottomVertices = [];
  let startX = 50;
  let endX = width - 50;
  let spacing = (endX - startX) / (points - 1);

  for (let i = 0; i < points; i++) {
    let x = startX + i * spacing;
    let yTop = random(50, height - 100);
    let gap = random(15, 45); // 上下點間的距離為 15 到 45 間
    let yBot = yTop + gap;

    topVertices.push(createVector(x, yTop));
    bottomVertices.push(createVector(x, yBot));
  }
}

// 繪製左方開始區域與右方結束區域
function drawZones() {
  let startV = topVertices[0];
  let startVBot = bottomVertices[0];
  fill(0, 255, 0, 150);
  noStroke();
  rect(10, startV.y, startV.x - 10, startVBot.y - startV.y);
  fill(0);
  textSize(14);
  textAlign(CENTER, CENTER);
  text("開始", 10 + (startV.x - 10) / 2, (startV.y + startVBot.y) / 2);

  let endV = topVertices[points - 1];
  let endVBot = bottomVertices[points - 1];
  fill(255, 0, 0, 150);
  noStroke();
  rect(endV.x, endV.y, 40, endVBot.y - endV.y);
  fill(0);
  text("結束", endV.x + 20, (endV.y + endVBot.y) / 2);
}

// 遊戲碰撞邏輯 (利用線性插值對齊 vertex 的繪製路徑)
function checkCollision() {
  let startV = topVertices[0];
  let startVBot = bottomVertices[0];
  let endV = topVertices[points - 1];
  let endVBot = bottomVertices[points - 1];

  // 還在起點安全區內
  if (mouseX >= 10 && mouseX < startV.x) {
    if (mouseY <= startV.y || mouseY >= startVBot.y) gameState = 2; // 上下出界
    return;
  }

  // 抵達終點區域
  if (mouseX >= endV.x && mouseX <= endV.x + 40) {
    if (mouseY >= endV.y && mouseY <= endVBot.y) gameState = 3; // 成功
    else gameState = 2;
    return;
  }

  // 檢查軌道區段 (尋找滑鼠介於哪兩個頂點之間)
  let seg = -1;
  for (let i = 0; i < points - 1; i++) {
    if (mouseX >= topVertices[i].x && mouseX <= topVertices[i + 1].x) {
      seg = i;
      break;
    }
  }

  if (seg !== -1) {
    let x1 = topVertices[seg].x;
    let y1Top = topVertices[seg].y;
    let y1Bot = bottomVertices[seg].y;

    let x2 = topVertices[seg + 1].x;
    let y2Top = topVertices[seg + 1].y;
    let y2Bot = bottomVertices[seg + 1].y;

    // 利用 map 計算滑鼠當前 X 座標對應的上下真實 Y 邊界
    let currentTop = map(mouseX, x1, x2, y1Top, y2Top);
    let currentBot = map(mouseX, x1, x2, y1Bot, y2Bot);

    if (mouseY <= currentTop || mouseY >= currentBot) {
      gameState = 2; // 觸碰到上下邊界
    }
  } else {
    gameState = 2; // 移出軌道線外
  }
}

// 處理滑鼠點擊 (重新開始或點擊開始按鈕)
function mousePressed() {
  if (gameState === 0 || gameState === 2 || gameState === 3) {
    if (gameState !== 0) {
      generatePath(); // 重新產生新關卡軌道
      gameState = 0;
      return;
    }

    let startV = topVertices[0];
    let startVBot = bottomVertices[0];
    
    // 檢查是否點擊起點區域內的開始鈕
    if (mouseX >= 10 && mouseX <= startV.x && mouseY >= startV.y && mouseY <= startVBot.y) {
      gameState = 1; // 遊戲開始
    }
  }
}
