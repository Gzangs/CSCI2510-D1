class RecoverItemController extends Component{

    arcOrigin = new Vector2(0,0)
    arcTime = 0
    arcInitialized = false

    initializeArc(){ //properly start the arc from enemy defeat location
        if(this.arcInitialized){
            return
        }

        this.arcOrigin = this.transform.position.clone()
        this.arcInitialized = true
    }

    destroyItem(){
        this.gameObject.destroy()
        for(const child of GameObject.findGameObjectsByType(Transform)){
            if(child.transform.parent === this.transform){
                child.destroy()
            }
        }
    }

    fixedUpdate(){
        this.initializeArc()

        const upwardSpeed = 150 //jump up amount
        const gravity = 25 //floatiness

        this.arcTime += Time.deltaTime
        //do stuff with x position here for mario star arc
        this.transform.position.y = (this.arcOrigin.y - (upwardSpeed * (this.arcTime * 2))) + (gravity * ((this.arcTime * 2) ** 2))



        if(this.transform.position.y > window.innerHeight - 100){
            this.destroyItem() //destroy when 100 pixels off the bottom of the screen
        }

    }

    //collision check
    onTriggerStay(other){
        if(other.name === "Main"){
            this.destroyItem()
            let gameObjects = GameObject.findGameObjectsByType(Transform)
            for(const gameObject of gameObjects){
                gameObject.broadcastMessage("updatePoints", [0])
            }
            for(const gameObject of gameObjects){
                gameObject.broadcastMessage("updatePower", [this.gameObject.getComponent(RecoverAmount).recoverAmount])
            }
        }
    }
}