class BombItemEnemyGameObject extends GameObject{
    constructor(){
        super("BombItemEnemy", ["Enemy"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "limegreen", points:Assets.triangle})
        this.transform.scale = new Vector2(2.5, 2.5)
        this.addComponent(new BombItemEnemyController())
        this.addComponent(new Health(), {health:3})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}