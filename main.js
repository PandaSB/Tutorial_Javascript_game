import {Player} from './player.js';
import { InputHandler } from './input.js';
import { Background } from './background.js';
import { FlyingEnemy,ClimingEnemy,GroundEnemy } from './enemies.js';
import { UI } from './ui.js'
import { flotingMessage } from './floatingmessages.js';


window.addEventListener('load', function() {
    const canvas = this.document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    canvas.width = 500;
    canvas.height = 500; 

    class Game {
        constructor(width,height) {
            this.width = width;
            this.height = height;
            this.groundMargin = 85;
            this.speed = 0; 
            this.maxSpeed = 3
            this.background = new Background(this);
            this.player = new Player(this) ; 
            this.input = new InputHandler(this);
            this.UI = new UI(this)
            this.enemies = [];
            this.particules = [];
            this.collisions = [];
            this.floatingMesssages= [];
            this.maxParticules = 50;
            this.enemyTimer = 0;
            this.enemyInterval = 1000 ; 
            this.debug = false ; 
            this.score = 0;
            this.fontColor = 'black';
            this.time = 0;
            this.maxTime = 100000;
            this.gameOver = false ; 
            this.lives = 5;
            this.player.currentState = this.player.states[0];
            this.player.currentState.enter();


        }

        update(deltaTime) {
            this.time += deltaTime;
            if (this.time > this.maxTime ) this.gameOver = true ; 
            this.background.update();
            this.player.update(this.input.keys,deltaTime);
            // handle enemies
            if (this.enemyTimer > this.enemyInterval){
                this.addEnemy();
                this.enemyTimer = 0 ;
            } else {
                this.enemyTimer += deltaTime ; 
            }
            this.enemies.forEach(enemy => {
                enemy.update(deltaTime)
            })
            // handle messages
              this.floatingMesssages.forEach(floatingMesssage => {
                floatingMesssage.update()
            })        

            // handle particules 
            this.particules.forEach((particule,index) => {
                particule.update();
            })
            
            if (this.particules.length > this.maxParticules) {
                this.particules.length = this.maxParticules;
            }
            // handles collisions sprites 
                this.collisions.forEach((collision,index) => {
                collision.update(deltaTime);
            })

        this.floatingMesssages = this.floatingMesssages.filter(message => !message.markedForDeletion) ; 
        this.enemies = this.enemies.filter(enemy => !enemy.markedForDeletion) ; 
        this.collisions = this.collisions.filter(collision => !collision.markedForDeletion) ; 
        this.particules = this.particules.filter(particule => !particule.markedForDeletion) ; 


        }
        draw(context){
            this.background.draw(context);
            this.player.draw(context); 
            this.enemies.forEach(enemy => {
                enemy.draw(context); 
            });
            this.particules.forEach(particule => {
                particule.draw(context); 
            });
            this.collisions.forEach(collision => {
                collision.draw(context); 
            });
            this.floatingMesssages.forEach(flotingMessage => {
                flotingMessage.draw(context); 
            });
            this.UI.draw(context)
        }
        addEnemy(){
            if (this.speed > 0 && Math.random() < 0.5) this.enemies.push ( new GroundEnemy(this));
            else if (this.speed > 0) this.enemies.push (new ClimingEnemy(this))
            this.enemies.push(new FlyingEnemy(this));
        }
    }

    const game = new Game (canvas.width, canvas.height) ;
    let lastTime = 0;


    function animate (timeStamp){
        const deltaTime = timeStamp - lastTime;
        lastTime = timeStamp;
        ctx.clearRect (0,0,canvas.width,canvas.height)
        game.update(deltaTime)
        game.draw(ctx);
        if (!game.gameOver) requestAnimationFrame(animate);
    }
    animate(0);
}); 