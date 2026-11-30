class Player extends PIXI.Sprite{
    constructor(texture, health, x = 0, y = 0, defaultCards){
        super(texture);
        this.health = health;

        this.x = x;
        this.y = y;
    }
}