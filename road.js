class Road{
    constructor(x, width, laneCount = 1){
        this.x = x;
        this.width = width;
        this.laneCount = laneCount;

        this.left=x-width/2;
        this.right=x+width/2;
        
        // Infinity not used b/c canvas drawing methods ignore non-finite coordinates 
        const infinity = 100000;
        this.top = -infinity;
        this.bottom = infinity;

        this.laneWidth = (this.right - this.left)/(this.laneCount);

    }

    getLaneCenter(laneIndex){
        return this.left + (laneIndex + 1)*this.laneWidth - this.laneWidth/2;
    }


    draw(ctx){

        ctx.lineWidth = 5;
        ctx.strokeStyle = "white";
        
        for (let i = 0; i <=this.laneCount; i++) {    
            const left = this.left + this.laneWidth*i;
            // dash of 20px with gap of 20px on inside lane lines. 
            ctx.setLineDash(i==0||i==this.laneCount?[]:[20,20]);
            ctx.beginPath();
            ctx.moveTo(left, this.top);
            ctx.lineTo(left,this.bottom);
            ctx.stroke();
        }
    }
}