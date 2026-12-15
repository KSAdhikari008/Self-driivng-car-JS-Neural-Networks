const canvas = document.getElementById("myCanvas");
canvas.height = window.innerHeight;
canvas.width = 200;

const ctx = canvas.getContext("2d"); 

const road = new Road(canvas.width/2, canvas.width*0.9);
const car = new Car(100,600,30,50);

animate();

function animate(){
    car.update();
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear the canvas before drawing the next frame
    
    road.draw(ctx);
    car.draw(ctx);
    requestAnimationFrame(animate); // runs with every browser screen refresh, usually 60fps.
}