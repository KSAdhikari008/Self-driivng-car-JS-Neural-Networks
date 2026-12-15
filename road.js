class Road{
    constructor(x, width, laneCount = 3){
        this.x = x;
        this.width = width;
        this.laneCount = laneCount;

        this.left=x-width/2;
        this.right=x+width/2;
        
        // custom infinity since js Infinity is not supported in canvas  
        const infinity = 100000;
        this.top = -infinity;
        this.bottom = infinity;

    }

    draw(ctx){

        ctx.lineWidth = 5;
        ctx.strokeStyle = "white";
        const width = (this.right - this.left)/(this.laneCount);
        
        for (let i = 0; i <=this.laneCount; i++) {    
            const left = this.left + width*i;
            // dash of 20px with gap of 20px on inside lane lines. 
            ctx.setLineDash(i==0||i==this.laneCount?[]:[20,20]);
            ctx.beginPath();
            ctx.moveTo(left, this.top);
            ctx.lineTo(left,this.bottom);
            ctx.stroke();
        }
    }
}