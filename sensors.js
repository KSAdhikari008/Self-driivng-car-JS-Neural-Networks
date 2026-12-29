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
            const touch = getIntersection(
                ray[0],
                ray[1],
                roadBorders[i][0],
                roadBorders[i][1]
            )

            if(touch) touches.push(touch);
        }

        for (let i = 0; i < traffic.length; i++) {
            const poly = traffic[i].polygon;
            for(let j = 0;j < poly.length;j++){
                const touch = getIntersection(
                    ray[0],
                    ray[1], 
                    poly[j],
                    poly[(j+1)%poly.length]
                );
                if(touch) touches.push(touch);
            }
        }

        if(touches.length === 0) return null;
        
        // offset is the distance from the startto the intersection point along the ray
        // return the touch with the minimum offset (closest intersection point)
        const offsets = touches.map((e) => e.offset);
        const minOffset = Math.min(...offsets);
        return touches.find(e=>e.offset === minOffset)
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
        ctx.save();
        ctx.lineWidth = 3;
        for(let i = 0; i<this.rayCount; i++){
            ctx.beginPath();
            ctx.moveTo(this.rays[i][0].x, this.rays[i][0].y);
            if(this.readings[i] !== null && this.readings[i] !== undefined){
                ctx.strokeStyle = "#ff480034";
                ctx.lineTo(this.readings[i].x, this.readings[i].y);
            }else{
                ctx.strokeStyle = "#f0edeb2b";
                ctx.lineTo(this.rays[i][1].x, this.rays[i][1].y);
            }
            ctx.stroke();
        }
        ctx.restore();
    }
}