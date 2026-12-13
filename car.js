class Car{
    constructor(x,y,width,height){
        // Car properties
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;

        // Car controls & configurations
        this.control = new Controls();
        
        this.speed = 0;
        this.accelaration = 0.2;
        this.maxSpeed = 4;
        this.friction = 0.1;
        
    }

    update(){
        // update speed by the accelaration value with evey keypress 
        if(this.control.forward){
            this.speed += this.accelaration;
        }
        if(this.control.reverse){
            this.speed -= this.accelaration;
        }
        // limit the forward speed to maxSpeed and reverse speed to -maxSpeed/2
        if(this.speed > this.maxSpeed){
            this.speed = this.maxSpeed;
        }
        if(this.speed < -this.maxSpeed/2){
            this.speed = -this.maxSpeed/2;
        }

        // deceleration when going forward
        if(this.speed > 0){
            this.speed -= this.friction;
        }
        // deceleration when going backward
        if(this.speed < 0){
            this.speed += this.friction;
        }
        // stop the car when the speed is less than the friction value
        // avoids the car from moving back and forth when the speed is very low cause by the deceleration statements above
        if(Math.abs(this.speed) < this.friction){
            this.speed = 0;
        }

        // move the car based with the speed value
        this.y -= this.speed;

        if(this.control.left){
            this.x -= 2;
        }
        if(this.control.right){
            this.x += 2;
        }
    }

    draw(ctx){
        ctx.beginPath();
        ctx.rect(
            this.x - this.width/2,
            this.y - this.height/2,
            this.width,
            this.height
        )
        ctx.fill();
    }
}