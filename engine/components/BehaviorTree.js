class BehaviorTree extends Component{
    static RUNNING = 0
    static FAILED = 1
    static SUCCEEDED = 2

    root

    update(){
        this.root.update(this.gameObject)
    }
}

class BTSequence{
    constructor(children){
        this.children = children
        this.index = 0 //which child looking at
    }

    update(gameObject){
        const result = this.children[this.index].update(gameObject)
        if(result == BehaviorTree.RUNNING){
            //keep going
        }
        else{ //failure or succeeded
            this.index = (this.index + 1) % this.children.length //mod wraps around to start at end
            this.children[this.index].reset()
        }
    }
    reset(){
        this.index = 0
        this.children[this.index].reset()
    }
}

class BTWait{
    constructor(duration){
        this.duration = duration
        this.reset()
    }
    update(gameObject){
        if(Time.time > this.startTime + this.duration){
            return BehaviorTree.SUCCEEDED
        }
        //else
        return BehaviorTree.RUNNING
    }
    reset(){
        this.startTime = Time.time
    }
}

class BTParallel{
    constructor(children){
        this.children = children
    }
    update(gameObject){
        this.children.forEach(c=>c.update(gameObject))
    }
    reset(){
        this.children.forEach(c=>c.reset())
    }
}