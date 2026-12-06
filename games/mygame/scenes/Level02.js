class Level02 extends Scene{
    constructor(){
        super("lightcyan")
        this.instantiate(new StarShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 150, -150), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -300), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -300), Math.PI)
        this.instantiate(new HomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -600), Math.PI)

        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -900), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -900), Math.PI)
        this.instantiate(new StarShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -1100), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 300, -1300), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -1300), Math.PI)

        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 500, -1600), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 500, -1600), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -1600), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 250, -1600), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 250, -1600), Math.PI)

        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 500, -1900), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 500, -1900), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -1900), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 250, -1900), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 250, -1900), Math.PI)

        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 500, -2200), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 500, -2200), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -2200), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 250, -2200), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 250, -2200), Math.PI)
        this.instantiate(new ShotgunHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -2600), Math.PI)

        this.instantiate(new BlasterBossGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -3600), Math.PI)

        this.instantiate(new StarShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4000), Math.PI)
        this.instantiate(new StarShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4050), Math.PI)
        this.instantiate(new ChainHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -4300), Math.PI)
        this.instantiate(new ShotgunHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 100, -4350), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3, -4500), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 300, -4600), Math.PI)
        this.instantiate(new EnemyGameObject(), new Vector2(Engine.canvas.width / 3- 300, -4600), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 400, -4900), Math.PI)
        this.instantiate(new ShotgunEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 400, -4900), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -5000), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 250, -5200), Math.PI)
        this.instantiate(new BigShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 250, -5200), Math.PI)
        this.instantiate(new HomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -5500), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 100, -5600), Math.PI)
        this.instantiate(new KamikazeEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -5700), Math.PI)
        this.instantiate(new ShotgunHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 100, -5900), Math.PI)
        this.instantiate(new ChainHomingShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -5950), Math.PI)
        this.instantiate(new EightShotEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -6000), Math.PI)

        this.instantiate(new JellyBodyBossGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -7000), Math.PI)
        this.instantiate(new LevelControllerGameObject())
    }
}