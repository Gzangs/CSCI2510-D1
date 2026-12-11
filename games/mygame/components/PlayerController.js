class PlayerController extends Component {
    timeSinceLastLaser = 0
    fireInterval = (12 / 60) // left number being lower is higher fire rate
    speed = 600
    bombCooldown = 0
    iframes = 3
    respawnHandled = false
    recoveryAmount = 0

    start(){
        this.timeSinceLastLaser = 0 
        this.bombCooldown = 0
    }

    fixedUpdate(){
        if (Input.keysDown.includes("ShiftLeft")||Input.keysDown.includes("KeyO")) {
            this.speed = 250
        }
        else{
            this.speed = 600
        }

        if (Input.keysDown.includes("ArrowRight")||Input.keysDown.includes("KeyD")) {
            this.transform.position.x = this.transform.position.x + Time.deltaTime * this.speed //movement speed
        }
        if (Input.keysDown.includes("ArrowLeft")||Input.keysDown.includes("KeyA")) {
            this.transform.position.x = this.transform.position.x - Time.deltaTime * this.speed
        }
        if (Input.keysDown.includes("ArrowUp")||Input.keysDown.includes("KeyW")) {
            this.transform.position.y = this.transform.position.y - Time.deltaTime * this.speed
        }
        if (Input.keysDown.includes("ArrowDown")||Input.keysDown.includes("KeyS")) {
            this.transform.position.y = this.transform.position.y + Time.deltaTime * this.speed
        }

        //Camera.main.transform.position = this.transform.position.clone() //follow player
        //Camera.main.transform.position.y -= 25 * Time.deltaTime //move up

        let cameraScroll = 70 * Time.deltaTime //70 is scroll speed
        if(Globals.cameraScroll == true){
            Camera.main.transform.position.y -= cameraScroll
            this.transform.position.y -= cameraScroll //offset camera scroll for player
        }

        let cameraPosition = Camera.main.transform.position
        let leftEdge = cameraPosition.x - Engine.canvas.width / 2
        let rightEdge = cameraPosition.x + Engine.canvas.width / 2
        let topEdge = cameraPosition.y - Engine.canvas.height / 2
        let bottomEdge = cameraPosition.y + Engine.canvas.height / 2
        this.transform.position.y = Math.max(topEdge + 50, Math.min(bottomEdge - 20, this.transform.position.y)) //keep player in bounds
        this.transform.position.x = Math.max(leftEdge + 20, Math.min(Engine.canvas.width / 1.5, this.transform.position.x)) //keep player in bounds
        //this.transform.position.y = Math.max(50, Math.min(Engine.canvas.height - 20, this.transform.position.y)) 
    }

    update() {

        if(Input.keysDown.includes("KeyM")){ //cheat
            let gameObjects = GameObject.findGameObjectsByType(Transform)
            for(const gameObject of gameObjects){
                gameObject.broadcastMessage("updatePower", [1])
            }
        }
        if(Input.keysDown.includes("KeyN")){ //cheat
            let gameObjects = GameObject.findGameObjectsByType(Transform)
            for(const gameObject of gameObjects){
                gameObject.broadcastMessage("updateLives", [1])
            }
        }


        this.timeSinceLastLaser += Time.deltaTime

        //console.log(Input.keysDown)

        if ((Input.keysDown.includes("KeyP")||Input.keysDown.includes("KeyZ")) && Globals.bombs > 0 && this.bombCooldown <= 0){
            let gameObjects = GameObject.findGameObjectsByType(Transform)
            for(const gameObject of gameObjects){
                    gameObject.broadcastMessage("bombUsed")
                }
            this.bombCooldown = 1 //can only use one bomb a second
        }

        this.bombCooldown -= Time.deltaTime
        this.iframes -= Time.deltaTime 

        if ((this.timeSinceLastLaser > this.fireInterval - (Globals.power * 0.003) && Globals.power < 33)){ //more power increases fire rate
            this.timeSinceLastLaser = 0
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(0, 50))) //minus will offset laser to front of ship
        }
        else if ((this.timeSinceLastLaser > this.fireInterval - ((Globals.power - 33) * 0.0015) && Globals.power < 67)){ //double shot
            this.timeSinceLastLaser = 0
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(-6, 50)))
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(6, 50)))
        }
        else if ((this.timeSinceLastLaser > this.fireInterval - ((Globals.power - 67) * 0.0005) && Globals.power <= 999)){ //triple shot
            this.timeSinceLastLaser = 0
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(-12, 50)))
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(0, 50)))
            instantiate(new LaserGameObject(), this.transform.position.clone().minus(new Vector2(12, 50)))
        }

        if(this.iframes > 0){
            this.gameObject.getComponent(Polygon).fillStyle = "rgba(250, 128, 114, 0.75)"
        }
        else{
            this.gameObject.getComponent(Polygon).fillStyle = "rgba(250, 128, 114, 1)"
        }

    }

    //collision check
    onTriggerStay(other){
        if(other.tags.includes("Bullet") && this.iframes <= 0 && !this.respawnHandled){
            this.playerDied()
        }
    }

    onCollisionStay(other){
        if(other.tags.includes("Enemy") && this.iframes <= 0 && !this.respawnHandled){
            this.playerDied()
        }
    }

    playerDied(){
        if(this.respawnHandled){
            return
        }
        this.respawnHandled = true
        instantiate(new ExplosionGameObject(255, 128, 114, 15, 20), this.transform.position.clone())
        this.gameObject.destroy()
        let gameObjects = GameObject.findGameObjectsByType(Transform)
        for(const gameObject of gameObjects){
            if(gameObject !== this.gameObject){
                gameObject.broadcastMessage("playerDied")
            }
        }

        if(Globals.lives > 0){ //0 is not a life
            this.recoveryAmount = Math.floor(Globals.power / 4)
            if(this.recoveryAmount > 0){
                let itemGameObject = instantiate(new RecoverItemGameObject(), this.transform.position.clone())
                itemGameObject.getComponent(RecoverAmount).recoverAmount = this.recoveryAmount
                let itemLetterGameObject = instantiate(new RecoverItemLetterGameObject(), new Vector2(-14, 14))
                itemLetterGameObject.transform.setParent(itemGameObject.transform)
            }

            instantiate(new PlayerGameObject(), new Vector2(Engine.canvas.width / 3, Engine.canvas.height / 1.125)) //respawn
        }
    }
}