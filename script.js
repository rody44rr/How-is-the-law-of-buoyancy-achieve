const canvas = document.getElementById("simCanvas");
const ctx = canvas.getContext("2d");

const massInput = document.getElementById("massInput");
const volInput = document.getElementById("volInput");
const liqInput = document.getElementById("liqInput");

const massVal = document.getElementById("massVal");
const volVal = document.getElementById("volVal");
const liqVal = document.getElementById("liqVal");

const stateText = document.getElementById("stateText");
const displacedText = document.getElementById("displacedText");
const objDensityLive = document.getElementById("objDensityLive");
const weightLive = document.getElementById("weightLive");
const buoyancyLive = document.getElementById("buoyancyLive");
const insightText = document.getElementById("insightText");
const challengeMsg = document.getElementById("challengeMsg");

const G = 9.8;
const BASE_WATER_Y = 175;
let yPos = 60;
let velocity = 0;

function getInputs() {
  const m = parseFloat(massInput.value);
  const v = parseFloat(volInput.value);
  const rhoLiq = parseFloat(liqInput.value);
  const rhoObj = m / v;
  const weight = m * G;
  return { m, v, rhoLiq, rhoObj, weight };
}

function dropFromTop() {
  yPos = 45;
  velocity = 0;
}

function applyPreset(type) {
  if (type === "wood") {
    massInput.value = 3.0;
    volInput.value = 6.0;
    liqInput.value = 1.0;
  } else if (type === "stone") {
    massInput.value = 10.0;
    volInput.value = 4.0;
    liqInput.value = 1.0;
  } else if (type === "deadSea") {
    massInput.value = 7.0;
    volInput.value = 6.0;
    liqInput.value = 1.35;
  }
  dropFromTop();
  updateUI();
}

function startChallenge() {
  massInput.value = 8.0;
  volInput.value = 4.0;
  liqInput.value = 1.0;
  dropFromTop();
  updateUI();
  challengeMsg.style.color = "#ddd6fe";
  challengeMsg.textContent = "Now increase Volume or Liquid Density until the block floats!";
}

function checkChallenge() {
  const { m, rhoObj, rhoLiq } = getInputs();
  const massOk = Math.abs(m - 8.0) < 0.01;
  const floats = rhoObj < rhoLiq;

  if (massOk && floats) {
    challengeMsg.style.color = "#4ade80";
    challengeMsg.textContent = "Awesome! You made an 8.0 kg block float by lowering its density or making the liquid denser.";
  } else if (!massOk) {
    challengeMsg.style.color = "#fbbf24";
    challengeMsg.textContent = "Keep the mass at exactly 8.0 kg for this challenge.";
  } else {
    challengeMsg.style.color = "#f87171";
    challengeMsg.textContent = "It still sinks because object density is greater than liquid density. Try again!";
  }
}

function updateUI() {
  const { m, v, rhoLiq, rhoObj, weight } = getInputs();
  massVal.textContent = m.toFixed(1);
  volVal.textContent = v.toFixed(1);
  liqVal.textContent = rhoLiq.toFixed(2);

  objDensityLive.textContent = `${m.toFixed(1)} ÷ ${v.toFixed(1)} = ${rhoObj.toFixed(2)} kg/L`;
  weightLive.textContent = `${m.toFixed(1)} × 9.8 = ${weight.toFixed(1)} N`;

  let badgeLabel = "";
  let badgeColor = "#38bdf8";

  if (rhoObj < rhoLiq - 0.02) {
    badgeLabel = "Floats";
    badgeColor = "#4ade80";
    insightText.textContent = `Object density (${rhoObj.toFixed(2)} kg/L) is LESS than liquid density (${rhoLiq.toFixed(2)} kg/L). It displaces just enough liquid to balance its weight.`;
  } else if (Math.abs(rhoObj - rhoLiq) <= 0.02) {
    badgeLabel = "Neutrally Buoyant";
    badgeColor = "#38bdf8";
    insightText.textContent = `Object density (${rhoObj.toFixed(2)} kg/L) EQUALS liquid density (${rhoLiq.toFixed(2)} kg/L). Upward buoyancy and downward weight are balanced.`;
  } else {
    badgeLabel = "Sinks";
    badgeColor = "#f87171";
    insightText.textContent = `Object density (${rhoObj.toFixed(2)} kg/L) is GREATER than liquid density (${rhoLiq.toFixed(2)} kg/L). Even when fully submerged, buoyancy cannot lift its weight.`;
  }

  stateText.innerHTML = `State: <span class="badge" style="background:${badgeColor}22; color:${badgeColor}; border:1px solid ${badgeColor}66;">${badgeLabel}</span>`;
}

function drawArrow(x1, y1, x2, y2, color, label) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 8;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.fillText(label, x2 + 8, (y1 + y2) / 2);
}

function step() {
  const { m, v, rhoLiq, rhoObj, weight } = getInputs();

  const size = 40 + v * 3.4;
  const floorY = canvas.height - 26;
  const maxY = floorY - size;

  
  const approxSubmerged = Math.min(size, Math.max(0, yPos + size - BASE_WATER_Y));
  const submergedFraction = Math.min(1, Math.max(0, approxSubmerged / size));
  const displacedVol = v * submergedFraction;
  const waterRise = displacedVol * 2.6; 
  const waterY = BASE_WATER_Y - waterRise;

  const buoyantForce = rhoLiq * displacedVol * G;

  
  displacedText.textContent = `Displaced water: ${displacedVol.toFixed(2)} L`;
  buoyancyLive.textContent = `${rhoLiq.toFixed(2)} × ${displacedVol.toFixed(2)} × 9.8 = ${buoyantForce.toFixed(1)} N`;


  const netForce = weight - buoyantForce;
  const accel = (netForce / m) * 0.2;
  velocity = (velocity + accel) * 0.89;
  yPos += velocity;

  if (yPos < 18) {
    yPos = 18;
    velocity = 0;
  }
  if (yPos > maxY) {
    yPos = maxY;
    velocity = 0;
  }

  
  ctx.clearRect(0, 0, canvas.width, canvas.height);

 
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.moveTo(0, BASE_WATER_Y);
  ctx.lineTo(canvas.width, BASE_WATER_Y);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText("Original water level", 12, BASE_WATER_Y - 6);

  // Draw liquid
  const alpha = Math.min(0.75, 0.28 + (rhoLiq - 0.6) * 0.45);
  ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
  ctx.fillRect(0, waterY, canvas.width, canvas.height - waterY);

  // Draw liquid surface line
  ctx.strokeStyle = "#7dd3fc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  ctx.lineTo(canvas.width, waterY);
  ctx.stroke();

 
  const xPos = canvas.width / 2 - size / 2;
  ctx.fillStyle = rhoObj < rhoLiq ? "#a78bfa" : "#f59e0b";
  ctx.strokeStyle = "#f3f0ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(xPos, yPos, size, size, 10);
  ctx.fill();
  ctx.stroke();

 
  ctx.fillStyle = "#0b0a1a";
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${rhoObj.toFixed(2)}`, canvas.width / 2, yPos + size / 2 + 5);
  ctx.textAlign = "left";

  
  const centerX = canvas.width / 2;
  const centerY = yPos + size / 2;
  const weightLen = Math.min(80, weight * 0.45);
  const buoyLen = Math.min(80, buoyantForce * 0.45);

  drawArrow(centerX - 18, centerY, centerX - 18, centerY + weightLen, "#f87171", "W");
  if (buoyLen > 5) {
    drawArrow(centerX + 18, centerY, centerX + 18, centerY - buoyLen, "#4ade80", "Fb");
  }

  requestAnimationFrame(step);
}

[massInput, volInput, liqInput].forEach((el) => {
  el.addEventListener("input", updateUI);
});

updateUI();
step();