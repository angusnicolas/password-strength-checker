// ── Grab elements from the page ───────────────────────────
const passwordInput = document.getElementById("passwordInput");
const toggleBtn     = document.getElementById("toggleBtn");
const strengthBar   = document.getElementById("strengthBar");
const strengthLabel = document.getElementById("strengthLabel");
const tipText       = document.getElementById("tipText");

// Each rule has an id (matches the <li> in HTML), and a test function
const rules = [
  {
    id:   "rule-length",
    test: (pw) => pw.length >= 8,
  },
  {
    id:   "rule-uppercase",
    test: (pw) => /[A-Z]/.test(pw),      // at least one capital letter
  },
  {
    id:   "rule-lowercase",
    test: (pw) => /[a-z]/.test(pw),      // at least one small letter
  },
  {
    id:   "rule-number",
    test: (pw) => /[0-9]/.test(pw),      // at least one digit
  },
  {
    id:   "rule-special",
    test: (pw) => /[^A-Za-z0-9]/.test(pw), // anything that isn't a letter or number
  },
];

// Tips shown depending on strength level
const tips = {
  0: "Start typing to check your password.",
  1: "Weak — try adding more characters.",
  2: "Fair — mix in numbers or symbols.",
  3: "Good — one more rule and you're there!",
  4: "Almost there — just one more improvement!",
  5: "Strong password! Great job. 🎉",
};

// ── Show/hide password toggle ──────────────────────────────
toggleBtn.addEventListener("click", () => {
  // If the input is a password field, switch to text (visible), and vice versa
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.style.opacity = "1";
  } else {
    passwordInput.type = "password";
    toggleBtn.style.opacity = "0.5";
  }
});

// ── Main logic: runs every time the user types ─────────────
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value; // what the user typed
  let passedCount = 0;                  // how many rules are satisfied

  // Check every rule
  rules.forEach((rule) => {
    const listItem = document.getElementById(rule.id);
    const passed   = rule.test(password);

    if (password.length === 0) {
      // Nothing typed yet — show neutral state
      listItem.classList.remove("passed", "failed");
    } else if (passed) {
      listItem.classList.add("passed");
      listItem.classList.remove("failed");
      passedCount++;
    } else {
      listItem.classList.add("failed");
      listItem.classList.remove("passed");
    }
  });

  // If nothing typed, reset everything and stop here
  if (password.length === 0) {
    resetUI();
    return;
  }

  // ── Update the strength bar ────────────────────────────
  // Each rule = 20% of the bar (5 rules × 20 = 100%)
  const percent = (passedCount / rules.length) * 100;
  strengthBar.style.width = percent + "%";

  // Pick the right colour class based on how many rules passed
  let levelClass = "";
  let labelText  = "";

  if (passedCount <= 1) {
    levelClass = "weak";
    labelText  = "Weak";
  } else if (passedCount === 2) {
    levelClass = "fair";
    labelText  = "Fair";
  } else if (passedCount === 3) {
    levelClass = "good";
    labelText  = "Good";
  } else if (passedCount === 4) {
    levelClass = "good";       // still "good" colour
    labelText  = "Very Good";
  } else {
    levelClass = "strong";
    labelText  = "Strong";
  }

  // Remove old colour classes, then add the new one
  strengthBar.className   = "strength-bar-fill " + levelClass;
  strengthLabel.className = "strength-label "     + levelClass;
  strengthLabel.textContent = labelText;

  // Update the tip at the bottom
  tipText.textContent = tips[passedCount];
});

// ── Helper: reset bar and labels to default ────────────────
function resetUI() {
  strengthBar.style.width      = "0%";
  strengthBar.className        = "strength-bar-fill";
  strengthLabel.className      = "strength-label";
  strengthLabel.textContent    = "—";
  tipText.textContent          = tips[0];
}
