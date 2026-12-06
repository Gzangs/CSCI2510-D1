class LifeItemEnemyGameObject extends GameObject{
    constructor(){
        super("LifeItemEnemy", ["Enemy"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "magenta", points:Assets.triangle})
        this.transform.scale = new Vector2(2.5, 2.5)
        this.addComponent(new LifeItemEnemyController())
        this.addComponent(new Health(), {health:5})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}