class KamikazeEnemyController extends Component{
    direction = 1
    fireInterval = (60 / 60)
    speed = 0

    start(){
        this.timeSinceLastBullet = 0  
    }

    update(){
        this.timeSinceLastBullet += Time.deltaTime

        if(this.gameObject.getComponent(Health).health <= 0){
            instantiate(new ExplosionGameObject(246, 39, 222, 5, 10), this.transform.position.clone())
            let itemGameObject = instantiate(new ItemGameObject(), this.transform.position.clone())
            let itemLetterGameObject = instantiate(new ItemLetterGameObject(), new Vector2(-13, 14))
            itemLetterGameObject.transform.setParent(itemGameObject.transform)

            this.gameObject.destroy()
            let gameObjects = GameObject.findGameObjectsByType(Transform)
                for(const gameObject of gameObjects){
                    gameObject.broadcastMessage("updatePoints", [50]) //50 points when defeat enemy
                }
        }

        /*if (this.timeSinceLastBullet > this.fireInterval){
            this.timeSinceLastBullet = 0
            instantiate(new BulletGameObject(), this.transform.position.clone().minus(new Vector2(0, -20))) //minus will offset bullet to front of ship
        }*/

        let cameraPosition = Camera.main.transform.position
        let leftEdge = cameraPosition.x - Engine.canvas.width / 2
        let rightEdge = cameraPosition.x + Engine.canvas.width / 2
        let topEdge = cameraPosition.y - Engine.canvas.height / 2
        let bottomEdge = cameraPosition.y + Engine.canvas.height / 2
        if(this.transform.position.y > bottomEdge + 10){
            this.gameObject.destroy() //destroy when 10 pixels off the bottom of the screen
        }
        if(this.transform.position.x >= leftEdge && this.transform.position.x <= rightEdge &&
        this.transform.position.y >= topEdge && this.transform.position.y <= bottomEdge){ //if on screen
            const player = GameObject.find("Main")
            const direction = player.transform.position.minus(this.transform.position)
            this.speed = 250
            this.transform.rotation = Math.atan2(direction.y, direction.x) + Math.PI / 2
            this.transform.position.plusEquals(direction.normalized().scaled(this.speed * Time.deltaTime))
        }
    }

    onCollisionStay(other){
        if(other.tags.includes("Main")){
            this.gameObject.destroy()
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
            this.gameObject.getComponent(Health).health -= 100
        }
    }
}