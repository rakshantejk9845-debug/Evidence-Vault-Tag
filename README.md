# Evidence Vault Tag Monitor
Link for model website for the project:https://rakshantejk9845-debug.github.io/Evidence-Vault-Tag/
Link for live 3D working model with working dashboard:https://astonishing-marzipan-918db2.netlify.app/
Link for Testing Report:https://evidence-testingreport-6cba8e.netlify.app
A simple, modern, and beginner-friendly web dashboard that simulates monitoring a smart security container using **HTML, CSS, and JavaScript**.

No physical hardware or external libraries are required—all sensor values are simulated directly in the browser.

## Features

- **Container Status Card:** Clearly shows whether the container (`EVT-001`) is **CLOSED** or **OPEN**, along with seal state and last updated time.
- **Simulate Tampering Button:** Triggers an immediate tamper alert, switches the container to **OPEN**, breaks the magnetic sensor seal, raises the simulated LDR light reading, and displays a clear warning banner.
- **Close Container Button:** Re-secures the container back to **CLOSED**, resets both sensors to safe readings, and shows a clear success message.
- **Sensor Status Cards:**
  - **LDR Light Sensor:** Displays simulated brightness (`lux`) with a visual bar and `NORMAL` / `ALERT` badge.
  - **Magnetic Sensor:** Displays contact state (`Closed` / `Open`) and `INTACT` / `BROKEN` badge.
- **Activity History:** Automatically logs every action with date, time, description, and status indicator. Includes a **Clear History** button.
- **Responsive Design:** Dark blue and white theme that adapts smoothly to desktops, tablets, and mobile phones.

## Project Files

```text
evidence-vault-tag-monitor/
├── index.html   # Page structure and dashboard layout
├── style.css    # Dark blue & white theme and responsive styling
├── script.js    # Interactive buttons, simulated sensors, and activity log
└── README.md    # Setup and usage instructions
```

## How to Run

### Option 1: Open directly in your browser (Simplest)
1. Open the `evidence-vault-tag-monitor` folder.
2. Double-click **`index.html`**.
3. It will open in your default web browser (Chrome, Edge, Firefox, etc.) and work immediately.

### Option 2: Using VS Code Live Server
1. Open the `evidence-vault-tag-monitor` folder in Visual Studio Code.
2. Install the **Live Server** extension (if not already installed).
3. Right-click `index.html` and select **Open with Live Server**.

## How It Works (For Beginners)

- `index.html` defines the header, alert banner, three status cards, control buttons, and activity history list.
- `style.css` defines color variables at the top (`:root`) so you can easily tweak the dark blue and white palette.
- `script.js` tracks three simple state variables:
  - `isContainerOpen` (`true` or `false`)
  - `ldrLux` (simulated light reading in lux)
  - `isMagnetIntact` (`true` or `false`)
  When you click a button, JavaScript updates those variables, refreshes the cards, displays a success or warning banner, and adds a timestamped entry to the activity history.
