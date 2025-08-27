export class UI {
    constructor(game){
        this.game = game;
        this.fontSize = 40 ;
        this.fontFamily = 'Praise';
        this.liveImage = document.getElementById('live');
    }
    draw (context){
        context.save();
        context.shadowOffsetX = 2;
        context.shadowOffsetY = 2;
        context.shadowColor = 'white';
        context.shadowBlur = 0;
        context.font = this.fontSize +'px ' + this.fontFamily; 
        context.textAlign = 'left';
        context.fillStyle = this.game.fonColor;
        // score
        context.fillText('Score : ' + this.game.score, 20,50);
        // Timer 
        context.font = this.fontSize * 0.8 +'px ' + this.fontFamily; 
        context.fillText('Time : ' + (this.game.time * 0.001).toFixed(1) , 20,80);
        // Lives 
        for ( let i = 0 ; i < this.game.lives ; i ++ ) {
            context.drawImage (this.liveImage, (30 * i) + 20, 95, 25, 25);
        }
        
        if (this.game.gameOver) {
            context.textAlign = 'center';
            context.font = this.fontSize * 2 +'px ' + this.fontFamily; 
            context.fillText('Game Over', this.game.width * 0.5 , this.game.height * 0.5); 
        }
        context.restore();
    }
}