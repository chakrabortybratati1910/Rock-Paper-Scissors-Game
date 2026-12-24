import { Application, Container, Graphics, Text, TextStyle } from "pixi.js";

type Choice = "Rock" | "Paper" | "Scissors";

const app = new Application();

const COLORS = {
  background: 0x111827,
  panel: 0x1f2937,
  accent: 0x38bdf8,
  white: 0xffffff,
  muted: 0x9ca3af,
  green: 0x34d399,
  red: 0xfb7185
};

let playerScore = 0;
let computerScore = 0;
let roundText!: Text;
let scoreText!: Text;
let playerChoiceText!: Text;
let computerChoiceText!: Text;
let resultText!: Text;

const titleStyle = new TextStyle({
  fontFamily: "Arial",
  fontSize: 34,
  fontWeight: "bold",
  fill: COLORS.white
});

const bodyStyle = new TextStyle({
  fontFamily: "Arial",
  fontSize: 20,
  fill: COLORS.white
});

function addText(
  parent: Container,
  text: string,
  x: number,
  y: number,
  style: TextStyle = bodyStyle,
  anchor = 0.5
): Text {
  const item = new Text({ text, style });
  item.anchor.set(anchor);
  item.position.set(x, y);
  parent.addChild(item);
  return item;
}

function makeButton(
  parent: Container,
  label: string,
  x: number,
  y: number,
  choice: Choice
): void {
  const button = new Container();
  button.position.set(x, y);

  const background = new Graphics()
    .roundRect(-75, -30, 150, 60, 14)
    .fill(COLORS.accent);

  const text = new Text({
    text: label,
    style: new TextStyle({
      fontFamily: "Arial",
      fontSize: 20,
      fontWeight: "bold",
      fill: 0x082f49
    })
  });
  text.anchor.set(0.5);

  button.addChild(background, text);
  button.eventMode = "static";
  button.cursor = "pointer";
  button.on("pointertap", () => playRound(choice));
  button.on("pointerover", () => {
    background.tint = 0xcffafe;
  });
  button.on("pointerout", () => {
    background.tint = 0xffffff;
  });
  parent.addChild(button);
}

function getWinner(player: Choice, computer: Choice): "win" | "lose" | "draw" {
  if (player === computer) return "draw";

  const playerWins =
    (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper");

  return playerWins ? "win" : "lose";
}

function playRound(player: Choice): void {
  const choices: Choice[] = ["Rock", "Paper", "Scissors"];
  const computer = choices[Math.floor(Math.random() * choices.length)];
  const outcome = getWinner(player, computer);

  if (outcome === "win") playerScore++;
  if (outcome === "lose") computerScore++;

  playerChoiceText.text = `You chose: ${player}`;
  computerChoiceText.text = `Computer chose: ${computer}`;

  resultText.text =
    outcome === "win" ? "You win this round!" :
    outcome === "lose" ? "Computer wins this round!" :
    "It's a draw!";

  resultText.style.fill =
    outcome === "win" ? COLORS.green :
    outcome === "lose" ? COLORS.red :
    COLORS.white;

  scoreText.text = `You: ${playerScore}     Computer: ${computerScore}`;
  roundText.text = `Round ${playerScore + computerScore + 1}`;
}

function resetGame(): void {
  playerScore = 0;
  computerScore = 0;
  scoreText.text = "You: 0     Computer: 0";
  roundText.text = "Round 1";
  playerChoiceText.text = "You chose: —";
  computerChoiceText.text = "Computer chose: —";
  resultText.text = "Choose Rock, Paper, or Scissors to play.";
  resultText.style.fill = COLORS.white;
}

async function startGame(): Promise<void> {
  await app.init({
    width: 800,
    height: 600,
    background: COLORS.background,
    antialias: true,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true
  });

  document.querySelector<HTMLDivElement>("#game")!.appendChild(app.canvas);

  const scene = new Container();
  app.stage.addChild(scene);

  const panel = new Graphics()
    .roundRect(70, 35, 660, 530, 24)
    .fill(COLORS.panel);
  scene.addChild(panel);

  addText(scene, "ROCK  PAPER  SCISSORS", 400, 92, titleStyle);
  roundText = addText(scene, "Round 1", 400, 145, bodyStyle);
  scoreText = addText(scene, "You: 0     Computer: 0", 400, 195, bodyStyle);

  addText(scene, "Make your move", 400, 260, bodyStyle);
  makeButton(scene, "✊  Rock", 190, 325, "Rock");
  makeButton(scene, "✋  Paper", 400, 325, "Paper");
  makeButton(scene, "✌  Scissors", 610, 325, "Scissors");

  playerChoiceText = addText(scene, "You chose: —", 400, 395, bodyStyle);
  computerChoiceText = addText(scene, "Computer chose: —", 400, 430, bodyStyle);
  resultText = addText(scene, "Choose Rock, Paper, or Scissors to play.", 400, 485, bodyStyle);

  const reset = new Container();
  reset.position.set(400, 535);
  const resetBg = new Graphics()
    .roundRect(-65, -20, 130, 40, 10)
    .fill(0x374151);
  const resetLabel = new Text({
    text: "Reset Game",
    style: new TextStyle({ fontFamily: "Arial", fontSize: 15, fill: COLORS.white })
  });
  resetLabel.anchor.set(0.5);
  reset.addChild(resetBg, resetLabel);
  reset.eventMode = "static";
  reset.cursor = "pointer";
  reset.on("pointertap", resetGame);
  scene.addChild(reset);

  window.addEventListener("resize", () => {
    const scale = Math.min(window.innerWidth / 820, window.innerHeight / 620, 1);
    app.canvas.style.width = `${800 * scale}px`;
    app.canvas.style.height = `${600 * scale}px`;
  });
}

startGame().catch((error) => {
  console.error("Unable to start the game:", error);
});
