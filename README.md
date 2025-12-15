# Rock Paper Scissors (+ Lizard Spock) 🎮

A responsive, interactive implementation of the classic "Rock Paper Scissors" game, including the "Lizard Spock" bonus mode. Built with **React** and **Tailwind CSS**.

This solution focuses on maintainable code architecture, complex CSS Grid layouts, and accurate game logic.

![Game Preview](./design/original/desktop-step-1.jpg)
![Bonus Game Preview](./design/bonus/desktop-step-1-bonus.jpg)

## ✨ Features

- **Two Game Modes:**
  - 🪨📄✂️ **Original:** Rock, Paper, Scissors.
  - 🖖🦎 **Bonus:** Rock, Paper, Scissors, Lizard, Spock (inspired by _The Big Bang Theory_).
- **Responsive Design:** Seamless layout transitions between Mobile (vertical/stacked) and Desktop (horizontal/spread).
- **Live Scoring:** Automatically updates the score based on game results.
- **Rules Modal:** Context-aware rules display depending on the selected mode.
- **Visual Effects:** Winner highlighting with a CSS "Ripple" animation.

## 🛠️ Built With

- **[React](https://reactjs.org/)** - For component-based UI architecture.
- **[Tailwind CSS](https://tailwindcss.com/)** - For utility-first styling and responsive design modifiers.
- **CSS Grid & Flexbox** - For advanced layout management.
- **Vite** - For fast development and building.

## 🚀 How to Run Locally

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/aouintihouari/Rock-Paper-Scissors-game.git](https://github.com/aouintihouari/Rock-Paper-Scissors-game.git)
    cd rock-paper-scissors
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the development server:**

    ```bash
    npm run dev
    ```

4.  Open `http://localhost:5173` in your browser.

## 📂 Project Structure

```text
src/
├── components/
│   ├── Body.jsx        # Main layout manager (Game Board vs. Menu)
│   ├── Game.jsx        # Triangle layout (Normal Mode)
│   ├── BonusGame.jsx   # Pentagon layout (Bonus Mode)
│   ├── Play.jsx        # The Duel/Result screen (Winner calculation)
│   ├── Token.jsx       # Reusable button component (handles icons/colors/sizes)
│   ├── Score.jsx       # Scoreboard display
│   ├── Header.jsx      # Game Logo
│   ├── Rules.jsx       # Rules Modal
│   └── Footer.jsx      # Footer
├── App.jsx             # Main logic and State container
└── index.css           # Tailwind imports and global font styles
```
