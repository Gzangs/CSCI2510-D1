class BTDoNothing{
    update(gameObject){
        return BehaviorTree.RUNNING
    }
    reset(){

    }
}

class BTFire{
    update(gameObject){
        instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone())
        return BehaviorTree.SUCCEEDED
    }
    reset(){

    }
}

class BTMove{
    constructor(speed, duration){
        this.speed = speed
        this.duration = duration
        this.reset()
        //this.startTime = Time.time
    }

    update(gameObject){
        if(Time.time > this.startTime + this.duration){
            return BehaviorTree.SUCCEEDED
        }
        //else
        gameObject.transform.position.x += this.speed * Time.deltaTime
        return BehaviorTree.RUNNING
    }

    reset(){
        this.startTime = Time.time
    }
}

class EnemyGameObject extends GameObject{
    constructor(){
        super("Enemy", ["Enemy"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "green", points:Assets.triangle})
        //this.addComponent(new EnemyController())
        this.addComponent(new Health(), {health:3})
        this.addComponent(new Collider())

        const behaviorTree = new BehaviorTree()
        //build tree
        //behaviorTree.root = new BTDoNothing()
        //behaviorTree.root = new BTMove(-100, 2)
        //behaviorTree.root = new BTMove(100, 2)

        const sequence = new BTSequence([new BTMove(-100, 2), new BTMove(100, 2)])
        const fireSequence = new BTSequence([new BTWait(1.25), new BTFire()])
        behaviorTree.root = new BTParallel([sequence, fireSequence])
        this.addComponent(behaviorTree)
    } //
}