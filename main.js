const canvas = document.getElementById("myCanvas");
canvas.height = window.innerHeight;
canvas.width = 220;
const ctx = canvas.getContext("2d"); 

const laneCount = 3;
const middleLaneIndex = Math.floor((laneCount - 1) / 2);

const road = new Road(canvas.width/2, canvas.width*0.95, laneCount);
const car = new Car(road.getLaneCenter(middleLaneIndex), canvas.height*0.8, 913/19, 1615/19, "Player", 5);
const traffic = [
    new Car(road.getLaneCenter(middleLaneIndex), canvas.height*0.4, 913/19, 1615/19, "Traffic", 2)
]

animate();

function animate(){
    for(let i = 0; i<traffic.length; i++){
        traffic[i].update(road.borders, []);
    }
    car.update(road.borders, traffic);
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear the canvas before drawing the next frame
    
    ctx.save();
    ctx.translate(0, canvas.height*0.8 - car.y); // translate canvas by how much the car has moved up.
    road.draw(ctx);
    for(let i = 0; i<traffic.length; i++){
        traffic[i].draw(ctx);
    }
    car.draw(ctx);
    ctx.restore();

    requestAnimationFrame(animate); // runs with every browser screen refresh, usually 60fps.
}