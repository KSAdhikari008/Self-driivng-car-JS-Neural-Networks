class Car{
    constructor(x,y,width,height){
        // Car properties
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;

        // Car movement properties
        this.speed = 0;
        this.accelaration = 0.2;
        this.maxSpeed = 5;
        this.friction = 0.1;
        this.angle = 0;

        // Car image
        this.image = new Image();
        this.image.addEventListener("error", () => {
            console.error(`Failed to load car image: ${this.image.src}`);
        });
        this.image.src = new URL("car1.png", document.baseURI).href;

        
        // Controls & Sensors configurations
        this.sensors = new Sensor(this, 7, 150, Math.PI/2);
        this.control = new Controls();
        
    }

    #move(){  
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
        
        // the car only turns when its speed is not zero
        if(this.speed!=0){
            // reverse the rotation of the car when going backward (y increasing)
            const flip = this.speed>0?1:-1;
            
            if(this.control.left){
                this.angle += 0.025*flip;
            }
            if(this.control.right){
                this.angle -= 0.025*flip;
            }
        } 

        // update the position of the car based on the speed and angle
        this.x -= Math.sin(this.angle)*this.speed;
        this.y -= Math.cos(this.angle)*this.speed;
    }

    #createPolygon(){
        const points = [];
        const rad = Math.hypot(this.width, this.height)/2;
        const alpha = Math.atan2(this.width, this.height);

        
        points.push({ // top left corner
            x:this.x-Math.sin(this.angle-alpha)*rad,
            y:this.y-Math.cos(this.angle-alpha)*rad
        });
        points.push({ // top right corner
            x:this.x-Math.sin(this.angle+alpha)*rad,
            y:this.y-Math.cos(this.angle+alpha)*rad
        });
        points.push({ // bottom left corner
            x:this.x-Math.sin(Math.PI+this.angle-alpha)*rad,
            y:this.y-Math.cos(Math.PI+this.angle-alpha)*rad
        });
        points.push({ // bottom left corner
            x:this.x-Math.sin(Math.PI+this.angle+alpha)*rad,
            y:this.y-Math.cos(Math.PI+this.angle+alpha)*rad
        });
        // console.log(points);
        return points;
    }

    #assesDamage(roadBorders){
        for(let i = 0; i<roadBorders.length; i++){
            if(polygonIntersect(this.polygon, roadBorders[i])) return true;
        }
        return false;
    }

    update(roadBorders){
        this.#move();
        this.polygon = this.#createPolygon();
        this.damage = this.#assesDamage(roadBorders);
        this.sensors.update();
    }

    draw(ctx){
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(this.polygon[0].x,this.polygon[0].y);
        for(let i=1;i<this.polygon.length;i++){
            ctx.lineTo(this.polygon[i].x,this.polygon[i].y);
        }
        ctx.closePath();
        ctx.strokeStyle = "grey";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        this.sensors.draw(ctx);

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(-this.angle);
        // Draw the car image only if it has been loaded successfully
        if (this.image.complete && this.image.naturalWidth > 0) { 
            ctx.drawImage(
                this.image,
                - this.width/2,
                - this.height/2,
                this.width,
                this.height
            );
        }
        ctx.restore();
    }
}