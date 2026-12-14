// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let img,img2,img3,img4,img5,img6,img7,img8,img9,img10,img11;
let pLeaves = [];
let rpLeaves;
let TargetLeaf = 0;
let Check = false;
let Timer = 0;
let TimerDuration = 500;
let X = false;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  img = await loadImage('assets/Button.png');
  img2 = await loadImage('assets/Submit-Button.png');
  img3 = await loadImage('assets/Leaf-Frame.png');
  img4 = await loadImage('assets/Petri-Dish.png');
  img5 = await loadImage('assets/Ash-Leaf.png');
  img6 = await loadImage('assets/Ginkgo-Leaf.png');
  img7 = await loadImage('assets/Mulberry-Leaf.png');
  img8 = await loadImage('assets/Poplar-Leaf.png');
  img9 = await loadImage('assets/Tuliptree-Leaf.png');
  img10 = await loadImage('assets/Check.png');
  img11 = await loadImage('assets/X.png');
  angleMode(DEGREES);

  pLeaves = [img5,img6,img7,img8,img9];
  rpLeaves = random(pLeaves);
  TargetLeaf = 0;
}


function draw() {
  background(0,206,255);

  imageMode(CENTER);
  image(img3,windowWidth/2,windowHeight/2,300,300);

  imageMode(CENTER);
  image(img4,windowWidth/2,windowHeight*0.15,200,200);

  imageMode(CENTER);
  image(rpLeaves, windowWidth/2,windowHeight/2,225,225);

  imageMode(CENTER);
  image(img, windowWidth/2, windowHeight*0.775,200,200);

  imageMode(CENTER);
  image(img2, windowWidth/2, windowHeight*0.9,200,200);

  imageMode(CENTER);
  image(pLeaves[TargetLeaf], windowWidth/2, windowHeight*0.15,150,150)

  if (Check){
    image(img10, windowWidth/2, windowHeight/2, 275,275);
    if (millis() - Timer > TimerDuration){
      Check = false;
    }
  }


  if (X){
    image(img11, windowWidth/2, windowHeight/2,275,275);
    if(millis() - Timer > TimerDuration){
      X = false;
    }
  }
  textSize(14);
  textAlign(CENTER);
  textFont("Press Start 2P");
  fill(255);
  text('Change Leaf',windowWidth/2,windowHeight*0.775);

  textSize(14);
  textAlign(CENTER);
  textFont("Press Start 2P");
  fill(255);
  text('Check',windowWidth/2,windowHeight*0.9);

  textSize(14);
  textAlign(CENTER);
  textFont("Press Start 2P");
  fill(255);
  text('Welcome to Foliology! The objective of the game is to match the leaf in the frame to the leaf in the petri dish. To swap through the leaves hit “Change Leaf”. HOWEVER, the leaves are randomly generated each time you click the button so it may take a minute before you find a match.',windowWidth*0.05,windowHeight*0.4,500,500);
  text('When the leaf in the frame matches the leaf in the petri dish hit “Submit”. If the leaves match a check will appear and the next leaf will appear in the petri dish. If the leaves don’t match an X will appear. You can keep trying to match the leaves even if you fail. Good luck!',windowWidth*0.615,windowHeight*0.4,500,500);
  text('Created by Alex Wilkins',windowWidth/2,windowHeight*0.98);
}


function mousePressed(){
  let HalfWidth = 85;
  let HalfHeight = 38;
  let CLButton = windowHeight*0.775;

  if (mouseX > windowWidth/2 - HalfWidth && mouseX < windowWidth/2 + HalfWidth && mouseY > CLButton - HalfHeight && mouseY < CLButton + HalfHeight) {
    rpLeaves = random(pLeaves);
    Check = false;
  }

  let CheckButton = windowHeight*0.9;
  if (mouseX > windowWidth/2 - HalfWidth && mouseX < windowWidth/2 + HalfWidth && mouseY > CheckButton - HalfHeight && mouseY < CheckButton + HalfHeight) {
    if (rpLeaves === pLeaves[TargetLeaf]){
      Check = true;
      Timer = millis();
      TargetLeaf = [TargetLeaf + 1];
      if (TargetLeaf > 4){
        TargetLeaf = 0;
      }
    }
    else {
      X = true;
      Check = false;
      Timer = millis();
    }
  }
}