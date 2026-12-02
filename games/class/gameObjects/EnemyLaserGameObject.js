class EnemyLaserGameObject extends GameObject{
    constructor(){
        super("EnemyLaser", [], "lasers")
        this.addComponent(new EnemyLaserController())
        this.addComponent(new Polygon(), {fillStyle:"blue", points:Assets.triangle})
        this.transform.scale = new Vector2(1, 1.25)
        this.addComponent(new Collider())
    }
}   