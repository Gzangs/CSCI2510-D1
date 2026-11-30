class Level03 extends Scene{ //inherit everything from Scene
    constructor(){
        super("lightgray") //find in superclass aka parent
        //this.instantiate(new PlayerGameObject(), new Vector2(50, 300))
        this.instantiate(new WhaleBossGameObject(), new Vector2(Engine.canvas.width / 3, -100), Math.PI)
        this.instantiate(new LevelControllerGameObject())
    }
}