// linear interpolation: returns the value between A and B based on t.
function lerp(A,B,t){
    return A + (B - A)*t;
}

// returns the intersection point of two lines AB and CD if they intersect, otherwise returns null
function getIntersection(A,B,C,D){ 
    const tTop=(D.x-C.x)*(A.y-C.y)-(D.y-C.y)*(A.x-C.x);
    const uTop=(C.y-A.y)*(A.x-B.x)-(C.x-A.x)*(A.y-B.y);
    const bottom=(D.y-C.y)*(B.x-A.x)-(D.x-C.x)*(B.y-A.y);
    
    if(bottom!=0){
        const t=tTop/bottom;
        const u=uTop/bottom;
        if(t>=0 && t<=1 && u>=0 && u<=1){
            return {
                x:lerp(A.x,B.x,t),
                y:lerp(A.y,B.y,t),
                offset:t
            }
        }
    }

    return null;
}

function polygonIntersect(poly1, poly2){
        
        for(let i=0; i< poly1.length; i++){{
            for(let j=0; j < poly2.length; j++){
                const touch = getIntersection(
                    poly1[i],
                    poly1[(i+1)%poly1.length],
                    poly2[j],
                    poly2[(i+1)%poly2.length]
                );

                if(touch){
                    return true;
                }
            }
        }}

        return false;
}

function cutPolygonCorners(polygon, cut){
    const points = [];

    for(let i = 0; i < polygon.length; i++){
        const current = polygon[i];
        const next = polygon[(i+1)%polygon.length];
        const previous = polygon[(i-1+polygon.length)%polygon.length];

        const dx1 = previous.x-current.x;
        const dy1 = previous.y-current.y;
        const len1 = Math.hypot(dx1,dy1);

        points.push({
            x: current.x + dx1/len1*cut,
            y: current.y + dy1/len1*cut
        });

        const dx2 = next.x-current.x;
        const dy2 = next.y-current.y;
        const len2 = Math.hypot(dx2,dy2);

        points.push({
            x: current.x + dx2/len2*cut,
            y: current.y + dy2/len2*cut
        });
    }

    return points;
}

