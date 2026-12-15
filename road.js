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
            ctx.setLineDash(i==0||i==this.laneCount?[]:[20,20]); // solid line for the left and right borders, dashed lines for the lanes
            ctx.beginPath();
            ctx.moveTo(left, this.top);
            ctx.lineTo(left,this.bottom);
            ctx.stroke();
        }

        // ctx.beginPath();
        // ctx.moveTo(this.left, this.top);
        // ctx.lineTo(this.left, this.bottom);
        // ctx.stroke();
        
        // ctx.beginPath();
        // ctx.moveTo(this.right, this.top);
        // ctx.lineTo(this.right, this.bottom);
        // ctx.stroke();
    }
}