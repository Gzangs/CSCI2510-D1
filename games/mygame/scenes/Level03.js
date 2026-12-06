class Level03 extends Scene{ //inherit everything from Scene
    constructor(){
        super("gainsboro") //find in superclass aka parent
        this.instantiate(new SuperItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -100), Math.PI)
        this.instantiate(new SuperItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -100), Math.PI)
        this.instantiate(new SuperItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 100, -100), Math.PI)
        this.instantiate(new SuperItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 200, -100), Math.PI)
        this.instantiate(new SuperItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 200, -100), Math.PI)
        this.instantiate(new BombItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 + 100, -200), Math.PI)
        this.instantiate(new BombItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3 - 100, -200), Math.PI)
        this.instantiate(new LifeItemEnemyGameObject(), new Vector2(Engine.canvas.width / 3, -300), Math.PI)

        this.instantiate(new NinjaBossGameObject(), new Vector2(Engine.canvas.width / 3, -1300), Math.PI)
        this.instantiate(new LevelControllerGameObject())
    }
}