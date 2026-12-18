# How-is-the-law-of-buoyancy-achieve
# How Is the Law of Buoyancy Achieved? — Interactive Explorable

An interactive physics simulation that lets users experiment with **mass**, **volume**, and **liquid density** to discover why objects float or sink in real time.

## Live Demo
[How Is the Law of Buoyancy Achieved?](https://how-is-the-law-of-buoyancy-achieve.vercel.app/)

## Features

- **Interactive Simulation Controls**
  - **Quick Presets:** Jump straight into classic scenarios with *Wood in Water*, *Stone in Water*, and *Dead Sea*.
  - **Sliders:** Adjust **Object Mass (kg)**, **Object Volume (L)**, and **Liquid Density (kg/L)** to see instant physical changes.
  - **Reset / Replay:** Use *Drop Object Again* to re-run the simulation with your current parameters.

- **Real-Time Physics Breakdown**
  Automatically calculates and explains the forces at play as you move the sliders:
  1. **Object Density ($\rho_{\text{obj}}$):** $\text{Mass} \div \text{Volume}$
  2. **Weight Force ($W$):** $\text{Mass} \times g$ ($9.8\text{ m/s}^2$)
  3. **Buoyant Force ($F_b$):** $\text{Liquid Density} \times \text{Displaced Volume} \times 9.8$
  - Live status indicator (*Floats* / *Sinks*), displaced water volume, and a plain-language explanation of why the object behaves that way.

- **Explorer Challenge: Make the Heavy Block Float!**
  A built-in mini-challenge where the object mass is locked at **8.0 kg** (sinking by default). Users must make it float *without changing the mass* by increasing its volume or raising the liquid density, with a *Check My Solution* button to verify the result.

## Physics Behind the Simulation

An object's behavior is determined by comparing its density ($\rho_{\text{obj}}$) to the liquid's density ($\rho_{\text{liquid}}$):

- **Floats ($\rho_{\text{obj}} < \rho_{\text{liquid}}$):** The object displaces a volume of liquid whose weight equals its own weight, balancing the forces ($F_b = W$).
- **Sinks ($\rho_{\text{obj}} > \rho_{\text{liquid}}$):** Even when fully submerged, the buoyant force is smaller than the object's weight ($F_b < W$).

## Getting Started

To run or modify this project locally:

```bash
# Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git

# Navigate to the project directory
cd <your-repo-name>

# Install dependencies (if using a bundler/framework)
npm install

# Start the development server
npm run dev
