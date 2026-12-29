class Sensor{
    constructor(car, rayCount, rayLength, raySpread){
        this.car = car;
        this.rayCount = rayCount;
        this.rayLength = rayLength;
        this.raySpread = raySpread;

        this.rays = [];
        this.readings = []; // stores the intersection points of the rays with the road borders or traffic cars
    }

    #castRays(){
        this.rays = [];
        for(let i = 0; i<this.rayCount; i++){
            const rayAngle = lerp(
                this.raySpread/2,
                -this.raySpread/2,
                this.rayCount === 1 ? 0.5 : i/(this.rayCount-1) // t is b/w 0 and 1
            ) + this.car.angle;

            const start = {x: this.car.x, y:this.car.y}
            const end = {
                x: this.car.x - Math.sin(rayAngle)*this.rayLength,
                y: this.car.y - Math.cos(rayAngle)*this.rayLength
            }

            this.rays.push([start,end]);
        }
    }

    #getReading(ray, roadBorders, traffic){
        let touches = [];

        for (let i = 0; i < roadBorders.length; i++) {
            
        }

        for (let i = 0; i < traffic.length; i++) {
            
        }
    }

    update(roadBorders, traffic){
        this.#castRays();
        this.readings=[];
        for(let i=0;i<this.rays.length;i++){
            this.readings.push(
                this.#getReading(
                    this.rays[i],
                    roadBorders,
                    traffic
                )
            );
        }
    }

    draw(ctx){
        ctx.strokeStyle = "skyblue";
        ctx.lineWidth = 3;
        for(let i = 0; i<this.rayCount; i++){
            ctx.beginPath();
            ctx.moveTo(this.rays[i][0].x, this.rays[i][0].y);
            ctx.lineTo(this.rays[i][1].x, this.rays[i][1].y);
            ctx.stroke();
        }
    }
}