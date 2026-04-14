let input;
let sizeSlider;
let jumpButton;
let isJumping = false; // 用來控制是否跳動的開關

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 建立網頁元件：文字輸入框
  input = createInput('互動城市');
  input.position(20, 20); // 設定輸入框在網頁上的位置
  
  // 建立網頁元件：滑桿 (最小值 15，最大值 80，預設值 48)
  sizeSlider = createSlider(15, 80, 48);
  sizeSlider.position(20, 50); // 將滑桿放置在輸入框下方
  
  // 建立網頁元件：跳動按鈕
  jumpButton = createButton('切換跳動');
  // 將按鈕放置在滑桿右側，確保距離為 50 (如果 slider 寬度未知則預設抓 130px)
  jumpButton.position(sizeSlider.x + (sizeSlider.width || 130) + 50, 50);
  jumpButton.size(150, 50); // 設定寬度 150，高度 50
  jumpButton.style('font-size', '20px'); // 設定文字大小為 20px
  jumpButton.mousePressed(() => { isJumping = !isJumping; }); // 點擊時切換狀態
  
  textAlign(LEFT, TOP); // 將文字對齊點設定在左上角，方便全螢幕排列
}

function draw() {
  background(220);
  
  let currentTextSize = sizeSlider.value(); // 動態取得滑桿的數值
  textSize(currentTextSize); // 根據滑桿數值設定字體大小
  
  let txt = input.value(); // 動態取得使用者的輸入內容
  if (txt.length > 0) {
    let textW = textWidth(txt) + 20; // 計算字體寬度，並加入 20px 的水平間隔
    let textH = currentTextSize + 20; // 根據動態字體大小加上 20px 的垂直間隔，保持字距不變
    // 利用巢狀迴圈將文字填滿整個畫布
    for (let y = 0; y < height; y += textH) {
      for (let x = 0; x < width; x += textW) {
        let offsetX = isJumping ? random(-5, 5) : 0; // X 軸隨機偏移
        let offsetY = isJumping ? random(-5, 5) : 0; // Y 軸隨機偏移
        text(txt, x + offsetX, y + offsetY);
      }
    }
  }
}

// 確保視窗大小改變時，畫布也能自動適應全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
