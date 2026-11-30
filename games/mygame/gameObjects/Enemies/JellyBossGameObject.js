class JellyBossGameObject extends GameObject{
    constructor(){
        super("JellyBoss", ["Enemy", "Boss"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "rgb(201, 48, 209)", points:Assets.square})
        this.transform.scale = new Vector2(2, 2)
        this.addComponent(new JellyBossController())
        this.addComponent(new Health(), {health:100})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}