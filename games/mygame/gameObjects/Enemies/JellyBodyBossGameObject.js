class JellyBodyBossGameObject extends GameObject{
    constructor(){
        super("JellyBoss", ["Enemy", "Boss"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "rgb(201, 48, 209)", points:Assets.triangle})
        this.transform.scale = new Vector2(6, 5)
        this.addComponent(new JellyBodyBossController())
        this.addComponent(new Health(), {health:75})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}