# Data Formats Quick Reference

   This section describes the data shapes currently used by the simulation. It is intended as a quick lookup when changing the car, road, sensors, controls, traffic, or collision logic.

   ### Coordinate and intersection objects

   Most positions and intersections use a plain object with `x` and `y` values:

   ```js
   { x: 100, y: 250 }
   ```

   An intersection returned by `getIntersection()` also has an `offset`:

   ```js
   {
       x: 100,
       y: 250,
       offset: 0.42
   }
   ```

   - `x` and `y` are canvas coordinates.
   - `offset` is the interpolation position from `0` to `1` along the first line passed to `getIntersection()`. `0` is the start of that line and `1` is its end.
   - `getIntersection()` returns `null` when the two lines do not cross.

   Canvas coordinates use a downward-positive `y` axis. Increasing `y` moves downward; decreasing `y` moves upward.

   ### Car data

   The player and traffic cars are instances of the `Car` class. The main runtime variables are:

   ```js
   const car = new Car(
       x,
       y,
       width,
       height,
       carType,
       maxSpeed
   );
   ```

   The important stored fields are:

   | Field | Type | Meaning |
   | --- | --- | --- |
   | `x`, `y` | number | Car center position in canvas coordinates |
   | `width`, `height` | number | Car dimensions |
   | `carType` | string | `"Player"` or `"Traffic"` |
   | `speed` | number | Current signed speed; negative means reverse |
   | `accelaration` | number | Speed added or removed per update while a control is pressed |
   | `maxSpeed` | number | Positive speed limit; reverse limit is `-maxSpeed / 2` |
   | `friction` | number | Speed removed per update when no control is pressing the car in that direction |
   | `angle` | number | Facing direction in radians; `0` points upward |
   | `damaged` | boolean | Whether collision detection found a road-border or traffic collision |
   | `control` | `Controls` object | Current control-state object |
   | `sensors` | `Sensor` object or `undefined` | Present only on the player car |
   | `polygon` | array of point objects | Collision polygon generated from the car rectangle |

   `polygon` is an array of point objects:

   ```js
   [
       { x: 110, y: 300 },
       { x: 118, y: 294 },
       // ...
   ]
   ```

   The car's `#createPolygon()` method starts with four rectangle corners, cuts the corners twice, and returns 16 points. The points are stored in clockwise/edge order, so `polygonIntersect()` can test each point against the next point with the modulo operation.

   The player car's polygon is used for collision detection and drawing. Traffic-car polygons are used for collision detection but are not drawn as outlines.

   ### Control data

   Each car has a `Controls` object:

   ```js
   {
       forward: false,
       left: false,
       right: false,
       reverse: false
   }
   ```

   Every field is a boolean:

   - `forward` — accelerate/drive forward
   - `reverse` — reverse
   - `left` — steer left
   - `right` — steer right

   Player controls are changed by keyboard events or mobile pointer events. A traffic car's `Controls` object has the same shape, but its constructor sets `forward = true`, so traffic starts moving forward automatically.

   The control object is state, not a history or an array. It does not keep previous key presses.

   ### Road data

   A road is a `Road` instance:

   ```js
   const road = new Road(x, width, laneCount);
   ```

   The important fields are:

   | Field | Type | Meaning |
   | --- | --- | --- |
   | `x` | number | Road center x coordinate |
   | `width` | number | Total road width |
   | `laneCount` | number | Number of lanes |
   | `left`, `right` | number | Outer road-edge x coordinates |
   | `top`, `bottom` | number | Road y limits; currently `-100000` and `100000` |
   | `laneWidth` | number | `road.width / laneCount` |
   | `borders` | array of road-segment arrays | The two outer road-border segments |

   `getLaneCenter(laneIndex)` calculates a lane center and returns a number:

   ```js
   road.left + (laneIndex + 1) * road.laneWidth - road.laneWidth / 2
   ```

   Lane indexes are zero-based. For a three-lane road, `0` is the left lane, `1` is the middle lane, and `2` is the right lane.

   ### Road-border segments

   `road.borders` is an array of two road-segment arrays:

   ```js
   [
       [
           { x: road.left, y: -100000 },
           { x: road.left, y: 100000 }
       ],
       [
           { x: road.right, y: -100000 },
           { x: road.right, y: 100000 }
       ]
   ]
   ```

   Each element of `road.borders` is a segment:

   ```js
   [
       { x: 10, y: -100000 }, // segment start
       { x: 10, y: 100000 }   // segment end
   ]
   ```

   Therefore:

   - `road.borders` is an array of arrays.
   - Each border is an array containing exactly two point objects.
   - The first point is the top end of the border.
   - The second point is the bottom end.
   - The two segments represent the left and right road borders.

   This is the format used by collision checks and by sensor intersection code. A “road segment” here means a line segment with a start point and an end point, not a separate lane object.

   The inner lane divider lines are not stored in an array. They are calculated from `left`, `laneWidth`, and `laneCount` during `road.draw()` and drawn with dashed canvas lines.

   ### Traffic-car data

   Traffic cars are stored in a normal JavaScript array:

   ```js
   const traffic = [
       new Car(...),
       new Car(...)
   ];
   ```

   This is an array of `Car` objects, not an array of raw coordinates. Each element has the same fields described in “Car data,” although traffic cars do not have sensors.

   The current `main.js` creates one traffic car:

   ```js
   const traffic = [
       new Car(
           road.getLaneCenter(middleLaneIndex),
           canvas.height * 0.4,
           913 / 19,
           1615 / 19,
           "Traffic",
           2
       )
   ];
   ```

   Traffic update and drawing loops use the array's indexes:

   ```js
   for (let i = 0; i < traffic.length; i++) {
       traffic[i].update(road.borders, []);
   }
   ```

   The traffic car's `polygon` is generated during `traffic[i].update(...)` and is used by the player car's collision check:

   ```js
   polygonIntersect(this.polygon, traffic[i].polygon)
   ```

   ### Sensor ray data

   The player car has one `Sensor` object created with:

   ```js
   new Sensor(this, 7, 150, Math.PI / 2)
   ```

   The arguments are:

   - `7` — ray count
   - `150` — ray length in pixels
   - `Math.PI / 2` — total ray spread in radians (`90°`)

   The sensor stores:

   ```js
   {
       car: carObject,
       rayCount: 7,
       rayLength: 150,
       raySpread: Math.PI / 2,
       rays: [],
       readings: []
   }
   ```

   `rays` is an array of ray-segment arrays:

   ```js
   [
       [
           { x: 100, y: 500 }, // ray start
           { x: 80, y: 350 }   // ray end
       ],
       // ... one segment per ray
   ]
   ```

   Each ray is represented as `[startPoint, endPoint]`. This is the same start/end segment shape used by road borders, but the ray's points are generated from the car's position, angle, spread, and length.

   `rays.length` is always `rayCount` after `sensor.update()` calls `#castRays()`.

   ### Sensor reading data: actual and intended formats

   The current `sensors.js` has an empty `#getReading()` method. Therefore, the current actual `readings` array is:

   ```js
   [undefined, undefined, undefined, undefined, undefined, undefined, undefined]
   ```

   This happens because `update()` pushes the return value of `#getReading()` once for every ray. The current method returns `undefined`, so there is one `undefined` entry per ray.

   The intended reading format is one reading per ray, where each reading is the closest intersection object or `null`:

   ```js
   [
       { x: 95, y: 430, offset: 0.47 },
       null,
       { x: 100, y: 350, offset: 0.92 },
       // ...
   ]
   ```

   For a completed sensor implementation:

   - `readings.length` should equal `rays.length` and `rayCount`.
   - Each reading should correspond to the ray at the same array index.
   - A reading should be the closest intersection with a road border or traffic-car polygon.
   - `null` should mean that ray did not intersect anything within its length.
   - The intersection object should use `{ x, y, offset }`.
   - `offset` should be the ray's interpolation position from `0` to `1`, allowing the closest intersection to be selected.

   The intended `#getReading()` implementation would collect intersections from:

   1. Each road border segment in `roadBorders`.
   2. Each segment of every traffic car's polygon.
   3. The ray segment itself.

   It would compare all returned intersections and keep the one with the smallest `offset`. The current file has the loops for road borders and traffic cars but they are empty, so this closest-intersection selection is not implemented yet.

   ### Collision and polygon-intersection data

   `polygonIntersect(poly1, poly2)` expects two arrays of point objects. It checks every edge of `poly1` against every edge of `poly2`:

   ```js
   [
       { x: 10, y: 10 },
       { x: 20, y: 10 },
       // ...
   ]
   ```

   The function does not store the intersection. It returns:

   - `true` when any edge pair intersects
   - `false` otherwise

   The car's damage check uses:

   ```js
   roadBorders[i]      // [startPoint, endPoint]
   traffic[i].polygon  // array of point objects
   ```

   The player car's sensor is currently separate from damage detection. Sensor readings do not affect movement or damage because `#getReading()` is empty.

   ### Summary table

   | Runtime data | Stored shape | Example |
   | --- | --- | --- |
   | Car | One `Car` object | `car`, `traffic[i]` |
   | Traffic | Array of `Car` objects | `traffic[0]` |
   | Controls | One object with four booleans | `car.control.forward` |
   | Road | One `Road` object | `road` |
   | Lane center | Number | `road.getLaneCenter(1)` |
   | Road borders | Array of two segment arrays | `road.borders` |
   | One road segment | Array `[startPoint, endPoint]` | `road.borders[0]` |
   | Point | Plain `{ x, y }` object | `{ x: 110, y: 300 }` |
   | Intersection | `{ x, y, offset }` object or `null` | `{ x: 95, y: 430, offset: 0.47 }` |
   | Car collision polygon | Array of point objects | `car.polygon` |
   | Sensor rays | Array of segment arrays | `car.sensors.rays` |
   | One sensor ray | Array `[startPoint, endPoint]` | `car.sensors.rays[0]` |
   | Sensor readings (current) | Array with one `undefined` per ray | `car.sensors.readings` |
   | Sensor readings (intended) | Array of intersection objects or `null` | `[{ x, y, offset }, null, ...]` |
