const canvas = document.getElementById("myCanvas");
canvas.height = window.innerHeight;
canvas.width = 200;

const ctx = canvas.getContext("2d"); 

// demo of car for now
const car = new Car(100,100,30,50);

animate();

function animate(){
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear the canvas before drawing the next frame
    car.update();
    car.draw(ctx);
    requestAnimationFrame(animate); // runs with every browser screen refresh, usually 60fps.
}