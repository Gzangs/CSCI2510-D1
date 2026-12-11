class JellyBodyBossController extends Component{
    direction = 1
    fireInterval = (50 / 60)
    fireIntervalTwo = (100 / 60)
    fireIntervalThree = (40 / 60)
    chainShotDelay = 0.15
    chainInterval = 0
    bulletsRemaining = 4
    shotMode = -1
    fightStarted = false
    phaseThreeRotation = 0
    rotationOffset = 0

    start(){
        this.timeSinceLastBullet = 0
        this.timeSinceLastBulletTwo = 0
        this.timeSinceLastBulletThree = 0
    }

    fixedUpdate(){
        if(this.gameObject.getComponent(Health).health > 8){
            this.transform.position.x += Time.deltaTime * 200 * this.direction
            if(this.transform.position.x > Engine.canvas.width / 1.5 - 250){
                this.direction = -1
            }
            if(this.transform.position.x < 250){
                this.direction = 1
            }
        }
        else{
            this.transform.position.x = Engine.canvas.width / 3
        }
    }

    update(){
        this.timeSinceLastBullet += Time.deltaTime
        this.timeSinceLastBulletTwo += Time.deltaTime
        this.timeSinceLastBulletThree += Time.deltaTime
        this.rotationOffset += 0.5 * Time.deltaTime
        if(this.gameObject.getComponent(Health).health <= 0){
            instantiate(new ExplosionGameObject(201, 48, 209, 15, 20), this.transform.position.clone())
            let itemGameObject = instantiate(new JellyBossGameObject(), this.transform.position.clone())

            this.gameObject.destroy()
            let gameObjects = GameObject.findGameObjectsByType(Transform)
                for(const gameObject of gameObjects){
                    gameObject.broadcastMessage("updatePoints", [5000]) //5000 points when defeat
                }
        }

        

        if(this.shotMode == 0){
            if(this.timeSinceLastBullet > this.fireInterval){
                this.timeSinceLastBullet = 0
                instantiate(new BigBulletGameObject(), this.transform.position.clone().minus(new Vector2(0, -20)))
            }
            if(this.timeSinceLastBulletTwo > this.fireIntervalTwo){
                this.timeSinceLastBulletTwo = 0
                const rotations = [Math.PI/2 + this.rotationOffset, Math.PI/4 + this.rotationOffset, 0 + this.rotationOffset, (7*Math.PI)/4 + this.rotationOffset,
                    (3*Math.PI)/2 + this.rotationOffset, (5*Math.PI)/4 + this.rotationOffset, Math.PI + this.rotationOffset, (3*Math.PI)/4 + this.rotationOffset]
                for (const rotation of rotations){
                    instantiate(new FastBulletGameObject(), this.transform.position.clone(), rotation)
                }
            }
            
        }

        let cameraPosition = Camera.main.transform.position
        let bottomEdge = cameraPosition.y + Engine.canvas.height / 2
        if(this.transform.position.y > bottomEdge + 10){
            this.gameObject.destroy() //destroy when 10 pixels off the bottom of the screen
        }

        if(this.transform.position.y > cameraPosition.y - Engine.canvas.height / 2 + 125 && this.gameObject.getComponent(Health).health > 0){
            Globals.cameraScroll = false
            if(this.fightStarted == false){
                this.shotMode = 0
                this.fightStarted = true
            }
        }

        if(this.fightStarted == true){
            Globals.bossHealth = this.gameObject.getComponent(Health).health
        }

    }

    bombUsed(){
        let cameraPosition = Camera.main.transform.position
        let leftEdge = cameraPosition.x - Engine.canvas.width / 2
        let rightEdge = cameraPosition.x + Engine.canvas.width / 2
        let topEdge = cameraPosition.y - Engine.canvas.height / 2
        let bottomEdge = cameraPosition.y + Engine.canvas.height / 2

        if(this.transform.position.x >= leftEdge && this.transform.position.x <= rightEdge &&
        this.transform.position.y >= topEdge && this.transform.position.y <= bottomEdge){ //if on screen
            this.gameObject.getComponent(Health).health -= 5 //bomb res
        }
    }
}