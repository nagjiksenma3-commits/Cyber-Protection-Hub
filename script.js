const auditForm = document.querySelector("#auditForm");
const riskScore = document.querySelector("#riskScore");
const riskText = document.querySelector("#riskText");
const riskBadge = document.querySelector("#riskBadge");
const passwordInput = document.querySelector("#passwordInput");
const passwordBadge = document.querySelector("#passwordBadge");
const passwordHint = document.querySelector("#passwordHint");
const meterFill = document.querySelector("#meterFill");

function updateRisk() {
  const checks = Array.from(auditForm.querySelectorAll("input"));
  const done = checks.filter((check) => check.checked).length;
  const percent = Math.round((done / checks.length) * 100);

  riskScore.textContent = `${percent}%`;

  if (percent < 40) {
    riskBadge.textContent = "High Risk";
    riskBadge.style.color = "var(--danger)";
    riskText.textContent = "Start with MFA, HTTPS, and a tested backup.";
  } else if (percent < 80) {
    riskBadge.textContent = "Medium";
    riskBadge.style.color = "var(--amber)";
    riskText.textContent = "Good start. Close the remaining gaps soon.";
  } else {
    riskBadge.textContent = "Strong";
    riskBadge.style.color = "var(--teal)";
    riskText.textContent = "Nice posture. Keep monitoring and testing.";
  }
}

function scorePassword(value) {
  let score = 0;
  if (value.length >= 10) score += 25;
  if (value.length >= 14) score += 15;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 20;
  if (/\d/.test(value)) score += 20;
  if (/[^A-Za-z0-9]/.test(value)) score += 20;
  return Math.min(score, 100);
}

function updatePassword() {
  const value = passwordInput.value;
  const score = scorePassword(value);
  meterFill.style.width = `${score}%`;

  if (!value) {
    passwordBadge.textContent = "Hidden";
    passwordBadge.style.color = "var(--muted)";
    meterFill.style.background = "var(--danger)";
    passwordHint.textContent = "Use length, upper/lowercase, numbers, and symbols.";
    return;
  }

  if (score < 45) {
    passwordBadge.textContent = "Weak";
    passwordBadge.style.color = "var(--danger)";
    meterFill.style.background = "var(--danger)";
    passwordHint.textContent = "Add more length and avoid simple words or repeated patterns.";
  } else if (score < 75) {
    passwordBadge.textContent = "Better";
    passwordBadge.style.color = "var(--amber)";
    meterFill.style.background = "var(--amber)";
    passwordHint.textContent = "Good direction. Add symbols or make it longer for stronger defence.";
  } else {
    passwordBadge.textContent = "Strong";
    passwordBadge.style.color = "var(--teal)";
    meterFill.style.background = "var(--teal)";
    passwordHint.textContent = "Strong sample. Store it in a password manager and keep MFA on.";
  }
}

auditForm.addEventListener("change", updateRisk);
passwordInput.addEventListener("input", updatePassword);

document.querySelectorAll("#checklist button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("done");
  });
});

updateRisk();
updatePassword();
