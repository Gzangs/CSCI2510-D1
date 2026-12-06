class Level01 extends Scene{ //inherit everything from Scene
    constructor(){
        super("lightyellow") //find in superclass aka parent
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 400, -100), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 400, -100), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -300), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 200, -300), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -500), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -700), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -800), Math.PI)
        this.instantiate(new HomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -1000), Math.PI)
        this.instantiate(new HomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -1000), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -1600), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 275, -1600), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 275, -1600), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -2100), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -2200), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -2400), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -2400), Math.PI)

        this.instantiate(new WhaleBossGameObject(), new Vector2(Engine.canvas.width / 3, -3400), Math.PI) //max power 23/24

        this.instantiate(new ChainHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -3800), Math.PI)
        this.instantiate(new ChainHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4200), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4500), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4600), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -4800), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -4800), Math.PI)
        this.instantiate(new StarShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -5100), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -5300), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 400, -5350), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 400, -5400), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 400, -5700), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 400, -5700), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -5800), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 200, -5800), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -5900), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -6000), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 200, -6000), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 400, -6100), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 400, -6100), Math.PI)

        this.instantiate(new KnightBossGameObject(), new Vector2(Engine.canvas.width / 3, -7100), Math.PI) //max power 51/55
        this.instantiate(new LevelControllerGameObject())
    }
}