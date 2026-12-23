// Find the parts of the page we need to update
const button = document.getElementById("check-button");
const summary = document.getElementById("summary");
const lastChecked = document.getElementById("last-checked");

// DEMO DATA: replace the inside of this function with a real request later.
// true means good, false means there is a problem.
async function getContainerStatus() {
  // Wait one second to imitate talking to a device
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { system: true, container: true, monitoring: true };
}

// Update one card with the right text and colour
function updateCard(cardId, isGood, goodText, badText) {
  const card = document.getElementById(cardId);
  card.querySelector(".value").textContent = isGood ? goodText : badText;
  card.classList.toggle("alert", !isGood);
}

// Runs when the button is clicked
async function checkStatus() {
  button.disabled = true;
  button.textContent = "Checking...";

  try {
    const status = await getContainerStatus();

    updateCard("card-system", status.system, "System Active", "System Inactive");
    updateCard("card-container", status.container, "Container Closed", "Container Open");
    updateCard("card-monitoring", status.monitoring, "Monitoring Active", "Monitoring Stopped");

    const allGood = status.system && status.container && status.monitoring;
    summary.textContent = allGood ? "All checks are normal." : "Attention needed: check the highlighted card.";
    lastChecked.textContent = new Date().toLocaleTimeString();
  } catch (error) {
    // Never show "safe" if we could not actually check
    updateCard("card-system", false, "", "Unknown");
    updateCard("card-container", false, "", "Unknown");
    updateCard("card-monitoring", false, "", "Unknown");
    summary.textContent = "Could not check the status. Please try again.";
  }

  button.disabled = false;
  button.textContent = "Check Status";
}

button.addEventListener("click", checkStatus);

// Also check once as soon as the page opens
checkStatus();
