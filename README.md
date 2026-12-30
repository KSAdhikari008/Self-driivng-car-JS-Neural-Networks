   # Self-Driving Car Simulation

   A small browser-based driving simulation built with vanilla JavaScript and the HTML5 Canvas API. The current version lets you drive a car along a three-lane road; autonomous driving and machine-learning features are not implemented yet.

   ## Overview

   The car is controlled by the user with the arrow keys, or with on-screen buttons on small screens. The road and car are drawn on a canvas, and the canvas view follows the car vertically so the car stays near the bottom of the screen as it drives.

   ## Features

   - **Road rendering:** A three-lane road with solid outer edges and dashed lane dividers.
   - **Player-controlled car:** Forward, reverse, steering, acceleration, and friction-based deceleration.
   - **Traffic:** A traffic car moves forward along the middle lane.
   - **Sensors:** The player car has 100 forward-facing rays that detect road borders and traffic polygons.
   - **Collision detection:** Road-border and traffic collisions mark the affected car as damaged.
   - **Camera tracking:** The canvas context is translated while drawing to keep the car at a fixed vertical screen position.
   - **Animation loop:** The scene updates and redraws using `requestAnimationFrame`.

   ## Controls

   | Key | Action |
   | --- | --- |
   | Up arrow | Accelerate / drive forward |
   | Down arrow | Reverse |
   | Left arrow | Steer left |
   | Right arrow | Steer right |

   On screens 700 pixels wide or smaller, on-screen buttons provide the same controls. Press and hold a button to keep accelerating, reversing, or steering.

   ## Tech Stack

   - HTML5
   - CSS3
   - JavaScript (Vanilla JS)
   - HTML5 Canvas API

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

   Steering changes the angle by `0.025` radians per update while the car is moving:

   ```js
   const flip = this.speed > 0 ? 1 : -1;
   this.angle += 0.025 * flip; // Left
   this.angle -= 0.025 * flip; // Right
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

   ## Current Limitations

   - The car is manually controlled; there is no autonomous driving or neural network.
   - Sensor readings are displayed but are not used for autonomous steering or braking.
   - The canvas is 220 pixels wide and uses the window height when the page loads; it does not currently resize with the window.
   - Movement and friction are updated per animation frame rather than based on elapsed time, so driving behavior can vary with frame rate.

   ## Project Purpose

   This project is an early step toward exploring driving simulations. The current focus is on canvas rendering, basic vehicle movement, keyboard input, camera tracking, sensor ray casting, traffic, and collision detection. Autonomous driving and machine-learning behavior are possible future extensions, not current features.

