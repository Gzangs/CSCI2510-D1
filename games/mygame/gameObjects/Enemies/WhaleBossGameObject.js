class WhaleBossGameObject extends GameObject{
    constructor(){
        super("WhaleBoss", ["Enemy", "Boss"], "ships") //named enemy and tagged enemy
        this.addComponent(new Polygon(), {fillStyle: "rgb(193, 122, 0)", points:Assets.triangle})
        this.transform.scale = new Vector2(6, 5)
        this.addComponent(new WhaleBossController())
        this.addComponent(new Health(), {health:75})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
    }
}