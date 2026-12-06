class SuperItemEnemyGameObject extends GameObject{
    constructor(){
        super("SuperItemEnemy", ["Enemy"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "red", points:Assets.triangle})
        this.transform.scale = new Vector2(2.5, 2.5)
        this.addComponent(new SuperItemEnemyController())
        this.addComponent(new Health(), {health:1})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}