   # Self-Driving Car Simulation

   A browser-based self-driving car simulation built using vanilla JavaScript and the HTML5 Canvas API. The project explores the fundamentals of autonomous driving, neural networks, sensor simulation, and real-time graphics without relying on external frameworks.

   ## Overview

   This project demonstrates how a virtual car can perceive its surroundings and make driving decisions using JavaScript.

   It combines canvas-based rendering, simulated driving mechanics, and machine learning concepts to create an interactive autonomous driving environment.

   ## Features

   - **Canvas Rendering:** Visual representation of the road, vehicles, and simulation environment using HTML5 Canvas.
   - **Car Physics:** Simulation of vehicle movement, acceleration, and steering.
   - **Sensor Simulation:** Virtual sensors to detect road boundaries and nearby obstacles.
   - **Neural Networks:** Implementation of neural network concepts for autonomous driving decisions.
   - **Collision Detection:** Detection of collisions between vehicles and road boundaries.
   - **Real-Time Simulation:** Continuous rendering and updates using JavaScript.

   ## Tech Stack

   - HTML5
   - CSS3
   - JavaScript (Vanilla JS)
   - HTML5 Canvas API
   - Neural Networks / Machine Learning Concepts

   ## Technical Deep Dive

   ### **1. Car mechanics**

   #### Angular Movement of the car using Trigonometry

   The car's movement is calculated from two values:

   - `speed` — the distance the car travels during one update
   - `angle` — the direction the car is facing, measured in radians

   The position update in `car.js` is:

   ```js
   this.x -= Math.sin(this.angle) * this.speed;
   this.y -= Math.cos(this.angle) * this.speed;
   ```

   The angle is treated as a direction vector. `Math.sin()` and `Math.cos()` split that direction into horizontal and vertical movement:

   - `Math.sin(angle) * speed` is the horizontal component
   - `Math.cos(angle) * speed` is the vertical component

   The minus signs are used because the HTML5 Canvas coordinate system has a downward-positive `y` axis. Moving upward means decreasing `y`, while moving downward means increasing `y`.

   #### Direction Examples

   When the car points upward, its angle is `0`:

   ```js
   Math.sin(0) = 0
   Math.cos(0) = 1
   ```

   The calculation becomes:

   ```js
   this.x -= 0 * speed; // x stays the same
   this.y -= 1 * speed; // y decreases, moving upward
   ```

   When the car points left, its angle is approximately `π/2` radians (`90°`):

   ```js
   Math.sin(Math.PI / 2) = 1
   Math.cos(Math.PI / 2) = 0
   ```

   The car moves left because `x` decreases while `y` remains unchanged.

   For angles between these values, both components are nonzero. For example, a `45°` angle produces movement in both the horizontal and vertical directions, resulting in a diagonal path.

   #### Steering and Reverse Movement

   Steering changes the angle by `0.03` radians per update while the car is moving:

   ```js
   const flip = this.speed > 0 ? 1 : -1;
   this.angle += 0.03 * flip; // Left
   this.angle -= 0.03 * flip; // Right
   ```

   The `flip` value reverses the steering-angle change when the car is moving backward. This keeps the same left/right controls aligned with the car's direction of travel while reversing.

   Because `speed` can be negative, the same trigonometric calculation also handles reverse movement. A negative speed reverses the calculated movement vector, so the car travels in the opposite direction from its current angle.

   ## Getting Started

   ### Prerequisites

   - A modern web browser.
   - Git (optional, for cloning the repository).

   ### Installation

   1. Clone the repository:

      ```bash
      git clone https://github.com/KSAdhikari008/Self-driivng-car-JS-ML.git
      ```

   2. Navigate to the project directory:

      ```bash
      cd Self-driivng-car-JS-ML
      ```

   3. Open `index.html` in your browser.

   Alternatively, use the **Live Server** extension in VS Code to run the project locally.

   ## Learning Objectives

   This project provides practical exposure to:

   - Working with the HTML5 Canvas API.
   - Understanding coordinate systems and 2D rendering.
   - Implementing basic vehicle movement and physics.
   - Understanding sensor-based obstacle detection.
   - Exploring neural networks and autonomous decision-making.
   - Applying JavaScript to build interactive simulations.

   ## Project Purpose

   The goal of this project is to explore the fundamentals of self-driving car simulations by combining graphics programming, physics, and machine learning concepts using JavaScript.

