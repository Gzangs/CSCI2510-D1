class NinjaBossGameObject extends GameObject{
    constructor(){
        super("NinjaBoss", ["Enemy", "Boss"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "rgb(95, 95, 95)", points:Assets.triangle})
        this.transform.scale = new Vector2(6, 5)
        this.addComponent(new NinjaBossController())
        this.addComponent(new Health(), {health:300})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())

        const behaviorTree = new BehaviorTree()

        behaviorTree.root = new BTParallel([new BTAttackSelector(), new BTTeleport()])
        this.addComponent(behaviorTree)
    }
}