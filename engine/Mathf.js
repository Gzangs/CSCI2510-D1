class Mathf{ //f stands for float
    static lerpNumber(current, goal, percent){ //linear interpolation
        return (goal - current)*percent + current
    }
    static lerpVector(current, goal, percent){
        return new Vector2((goal.x - current.x)*percent + current.x, (goal.y - current.y)*percent + current.y)
    }
}