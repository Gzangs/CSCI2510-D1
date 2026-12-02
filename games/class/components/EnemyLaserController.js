class EnemyLaserController extends Component{
    laserTimer = 0

    update(){
        this.transform.position.y += Time.deltaTime * 200 //bullet speed
        
        if(this.transform.position.y < 50){
            this.gameObject.destroy()
        }

    }
}