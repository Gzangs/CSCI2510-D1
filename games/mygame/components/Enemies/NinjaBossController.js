class BTNearAttackOne{
    update(gameObject){
        if(Globals.cameraScroll == false){
            const rotations = [11*Math.PI/6, Math.PI/6]
            for (const rotation of rotations){
                instantiate(new StarBulletGameObject(), gameObject.transform.position.clone(), rotation)
            }
            return BehaviorTree.SUCCEEDED
        }
        return BehaviorTree.RUNNING
    }
    reset(){

    }
}

class BTNearAttackTwo{
    constructor(){
        this.reset()
    }

    update(gameObject){
        this.timeSinceLastBullet += Time.deltaTime

        if(Globals.cameraScroll == false){
            if(this.slashes >= 6){
                this.reset()
                return BehaviorTree.SUCCEEDED
            }
            //else
            if(this.timeSinceLastBullet > this.fireInterval){
                this.timeSinceLastBullet = 0
                const mainGameObject = GameObject.find("Main")
                instantiate(new SlashBulletGameObject(), mainGameObject.transform.position.clone(), this.slashRotation)
                this.slashRotation += Math.PI/6
                this.slashes += 1
            }
        }
        return BehaviorTree.RUNNING
    }
    reset(){
        this.slashes = 0
        this.startTime = Time.time
        this.fireInterval = (7.5 / 60)
        this.timeSinceLastBullet = 0
        this.slashRotation = 0
    }
}

class BTFarAttackOne{
    constructor(){
        this.reset()
    }

    update(gameObject){
        this.timeSinceLastBullet += Time.deltaTime

        if(Globals.cameraScroll == false){
            if(this.knives >= 5){
                instantiate(new BigBulletGameObject(), gameObject.transform.position.clone())
                this.reset()
                return BehaviorTree.SUCCEEDED
            }
            if(this.timeSinceLastBullet > this.fireInterval){
                this.timeSinceLastBullet = 0
                let cameraPosition = Camera.main.transform.position
                let leftEdge = cameraPosition.x - Engine.canvas.width / 2
                let rightEdge = Engine.canvas.width / 1.5
                let topEdge = cameraPosition.y - Engine.canvas.height / 2
                let bottomEdge = cameraPosition.y + Engine.canvas.height / 2
                instantiate(new KnifeBulletGameObject(), new Vector2(leftEdge + 20, topEdge + 20))
                instantiate(new KnifeBulletGameObject(), new Vector2(rightEdge - 20, topEdge + 20))
                this.knives += 1
            }
        }
        return BehaviorTree.RUNNING
    }
    reset(){
        this.knives = 0
        this.startTime = Time.time
        this.fireInterval = (30 / 60)
        this.timeSinceLastBullet = 0
    }
}

class BTFarAttackTwo{
    constructor(){
        this.reset()
    }

    update(gameObject){
        this.timeSinceLastBullet += Time.deltaTime

        if(Globals.cameraScroll == false){
            if(this.shots >= 3){
                this.reset()
                return BehaviorTree.SUCCEEDED
            }

            if (this.bulletsRemaining > 0){
            this.chainInterval += Time.deltaTime
                if (this.chainInterval >= this.chainShotDelay){
                    const mainGameObject = GameObject.find("Main")
                    const rotations = [(Math.atan2(gameObject.transform.position.x - mainGameObject.transform.position.x,
                        mainGameObject.transform.position.y - gameObject.transform.position.y))] //aim at player
                    for (const rotation of rotations){
                        instantiate(new BulletGameObject(), gameObject.transform.position.clone(), rotation)
                        instantiate(new FastBulletGameObject(), gameObject.transform.position.clone(), rotation)
                    }
                    this.bulletsRemaining--
                    this.shots++
                    this.chainInterval = 0
                }
            }
        }
        return BehaviorTree.RUNNING
    }
    reset(){
        this.chainShotDelay = 0.15
        this.chainInterval = 0
        this.bulletsRemaining = 3
        this.fireInterval = (80 / 60)
        this.timeSinceLastBullet = 0
        this.shots = 0
    }
}

class BTFinalAttack{
    constructor(){
        this.reset()
    }

    update(gameObject){
        this.timeSinceLastBullet += Time.deltaTime

        if(Globals.cameraScroll == false){
            if(this.shots >= 3){
                this.reset()
                return BehaviorTree.SUCCEEDED
            }

            if (this.bulletsRemaining > 0){
            this.chainInterval += Time.deltaTime
                if (this.chainInterval >= this.chainShotDelay){
                    this.timeSinceLastBullet = 0
                    const mainGameObject = GameObject.find("Main")
                    const rotations = [Math.PI/2 + this.rotationOffset, Math.PI/4 + this.rotationOffset, 0 + this.rotationOffset, (7*Math.PI)/4 + this.rotationOffset]
                    for (const rotation of rotations){
                        instantiate(new SlashBulletGameObject(), mainGameObject.transform.position.clone(), rotation)
                    }
                    this.rotationOffset += Math.PI/3
                    this.bulletsRemaining--
                    this.shots++
                    this.chainInterval = 0
                    
                }
            }
        }
        return BehaviorTree.RUNNING
    }
    reset(){
        this.chainShotDelay = 0.15
        this.chainInterval = 0
        this.bulletsRemaining = 3
        this.fireInterval = (80 / 60)
        this.timeSinceLastBullet = 0
        this.shots = 0
        this.rotationOffset = 0
    }
}

class BTAttackSelector{
    constructor(){
        this.currentAttack = null
        this.cooldown = 0
        this.reset()
    }

    update(gameObject){
        if(this.cooldown > 0){
            this.cooldown -= Time.deltaTime
            if(this.cooldown > 0){
                return BehaviorTree.RUNNING
            }
        }

        if(!this.currentAttack){
            const health = gameObject.getComponent(Health).health
            if(health < 50){
                this.currentAttack = new BTFinalAttack()
            }
            else{
                const player = GameObject.find("Main")
                const cameraPosition = Camera.main.transform.position
                const bottomDistance = cameraPosition.y + Engine.canvas.height / 6
                const rng = Math.random()*2
                if(player.transform.position.y <= bottomDistance){
                    if(rng < 1){
                        this.currentAttack = new BTNearAttackOne()
                    }
                    else{
                        this.currentAttack = new BTNearAttackTwo()
                    }
                }
                else{
                    if(rng < 1){
                        this.currentAttack = new BTFarAttackOne()
                    }
                    else{
                        this.currentAttack = new BTFarAttackTwo()
                    }
                }
            }
        }

        const result = this.currentAttack.update(gameObject)
        if(result != BehaviorTree.RUNNING){
            this.currentAttack.reset()
            this.currentAttack = null
            this.cooldown = 1
        }
        return result
    }

    reset(){
        if(this.currentAttack){
            this.currentAttack.reset()
            this.currentAttack = null
        }
        this.cooldown = 1
    }
}

class BTTeleport{
    constructor(){
        this.reset()
    }

    update(gameObject){
        this.cooldown -= Time.deltaTime
        if(this.cooldown > 0){
            return BehaviorTree.RUNNING
        }
        const player = GameObject.find("Main")
        if(Math.abs(player.transform.position.x - gameObject.transform.position.x) <= 50){
            this.nearPlayer = true
        }
        else{
            this.nearPlayer = false
        }

        if(this.nearPlayer){
            const rng = Math.random()*2
            if(this.currentLocation == "center"){
                if(rng < 1){
                    this.currentLocation = "left"
                }
                else{
                    this.currentLocation = "right"
                }
            }
            else if(this.currentLocation == "left"){
                if(rng < 1){
                    this.currentLocation = "center"
                }
                else{
                    this.currentLocation = "right"
                }
            }
            else if(this.currentLocation == "right"){
                if(rng < 1){
                    this.currentLocation = "left"
                }
                else{
                    this.currentLocation = "center"
                }
            }
        }
        if(!this.nearPlayer){
            return BehaviorTree.RUNNING
        }

        if(this.currentLocation == "center" && this.cooldown <= 0 && Globals.cameraScroll == false){
            gameObject.transform.position.x = Engine.canvas.width / 3 - Engine.canvas.width / 6
            this.cooldown = 5
        }
        if(this.currentLocation == "left" && this.cooldown <= 0 && Globals.cameraScroll == false){
            gameObject.transform.position.x = Engine.canvas.width / 3
            this.cooldown = 5
        }
        if(this.currentLocation == "right" && this.cooldown <= 0 && Globals.cameraScroll == false){
            gameObject.transform.position.x = Engine.canvas.width / 3 + Engine.canvas.width / 6
            this.cooldown = 5
        }
    }

    reset(){
        this.currentLocation = "center"
        this.cooldown = 5
        this.nearPlayer = false
    }
}

class NinjaBossController extends Component{
    direction = 1
    fireInterval = (80 / 60)
    fireIntervalTwo = (100 / 60)
    fireIntervalThree = (40 / 60)
    chainShotDelay = 0.15
    chainInterval = 0
    bulletsRemaining = 4
    shotMode = -1
    fightStarted = false
    phaseThreeRotation = 0

    start(){
        this.timeSinceLastBullet = 0
        this.timeSinceLastBulletTwo = 0
        this.timeSinceLastBulletThree = 0
    }

    fixedUpdate(){

    }

    update(){
        this.timeSinceLastBullet += Time.deltaTime
        this.timeSinceLastBulletTwo += Time.deltaTime
        this.timeSinceLastBulletThree += Time.deltaTime
        if(this.gameObject.getComponent(Health).health <= 0){
            instantiate(new ExplosionGameObject(95, 95, 95, 25, 30), this.transform.position.clone())
            let itemGameObject = instantiate(new ItemGameObject(), this.transform.position.clone())
            let itemLetterGameObject = instantiate(new ItemLetterGameObject(), new Vector2(-13, 14))
            itemLetterGameObject.transform.setParent(itemGameObject.transform)

            this.gameObject.destroy()
            let gameObjects = GameObject.findGameObjectsByType(Transform)
                for(const gameObject of gameObjects){
                    gameObject.broadcastMessage("updatePoints", [10000]) //10000 points when defeat
                }
            Globals.cameraScroll = true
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

        Globals.bossHealth = this.gameObject.getComponent(Health).health

    }

    bombUsed(){
        let cameraPosition = Camera.main.transform.position
        let leftEdge = cameraPosition.x - Engine.canvas.width / 2
        let rightEdge = cameraPosition.x + Engine.canvas.width / 2
        let topEdge = cameraPosition.y - Engine.canvas.height / 2
        let bottomEdge = cameraPosition.y + Engine.canvas.height / 2

        if(this.transform.position.x >= leftEdge && this.transform.position.x <= rightEdge &&
        this.transform.position.y >= topEdge && this.transform.position.y <= bottomEdge){ //if on screen
            this.gameObject.getComponent(Health).health -= 15 //bomb res
        }
    }
}