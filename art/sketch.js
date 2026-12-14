
let palette = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF", "#9BF6FF"];
let tileResolution = 8; // change this: higher = more, smaller tiles

function setup() {
  createCanvas(400, 400);
  background(20);
  rectMode(CENTER);

  let tileSize = width / tileResolution;

  for (let x = tileSize / 2; x < width; x += tileSize) {
    for (let y = tileSize / 2; y < height; y += tileSize) {
      // pick a random color from the palette
      let rand = floor(random(palette.length));
      fill(palette[rand]);

      // random size between 40% and 100% of a tile
      let size = tileSize * (0.4 + random(0.6));

      // randomly draw a square or a circle
      if (random(1) < 0.5) {
        rect(x, y, size);
      } else {
        circle(x, y, size);
      }
    }
  }
}