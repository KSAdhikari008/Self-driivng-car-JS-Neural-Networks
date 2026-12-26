class Controls{
    constructor(controlType){
        // Controls state
        this.forward = false;
        this.left = false;
        this.right = false;
        this.reverse = false;
        
        // Add keyboard listener (private method)
        if(controlType === "Player"){
            this.#addKeyBoardListener();
            this.#addMobileControlListeners();
        }else{
            // traffic car starts moving when page is loaded
            this.forward = true;
        }
    }

    #addKeyBoardListener(){
        document.onkeydown = (event)=>{
            switch(event.key){
                case "ArrowLeft":
                    this.left = true;
                    break;
                case "ArrowRight":
                    this.right = true;
                    break;
                case "ArrowUp":
                    this.forward = true;
                    break;
                case "ArrowDown":
                    this.reverse = true;
                    break;
            }
            // console.table(this);
        }

        document.onkeyup = (event)=>{
            switch(event.key){
                case "ArrowLeft":
                    this.left = false;
                    break; 
                case "ArrowRight":
                    this.right = false;
                    break;
                case "ArrowUp":
                    this.forward = false;
                    break;
                case "ArrowDown":
                    this.reverse = false;
                    break;
            }
            // console.table(this);
        }
    }

    #addMobileControlListeners(){
        document.querySelectorAll(".mobile-controls button[data-key]").forEach((button)=>{
            const key = button.dataset.key;
            let pressed = false;
            const dispatchKeyEvent = (type)=>{
                document.dispatchEvent(new KeyboardEvent(type, {key, bubbles: true}));
            };

            // pointerdown(works with touch, mouse, stylus)
            button.addEventListener("pointerdown", (event)=>{
                event.preventDefault();
                button.setPointerCapture(event.pointerId); // ensures btn receives ptr events even if ptr moves outside after touch
                pressed = true;
                dispatchKeyEvent("keydown");
            });

            const releaseKey = ()=>{
                if(!pressed){
                    return;
                }
                pressed = false;
                dispatchKeyEvent("keyup");
            };
            button.addEventListener("pointerup", releaseKey);
            button.addEventListener("pointercancel", releaseKey); // when browser cancels the pointer event (e.g., when the user switches tabs or the device goes to sleep)
            button.addEventListener("lostpointercapture", releaseKey); // when the pointer/touch is captured by another element.
        });
    }
}