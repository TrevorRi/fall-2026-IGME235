"use strict"

const game = new PIXI.Application();

//Variables for game setup
let sceneWidth, sceneHeight;
let stage;

//Variables for scenes 
let titleScreen, gameScreen, gameOverScreen;

setupGame();

async function setupGame(){
    //Set up game area (set to 600x600 for now)
    await game.init({width: 600, height: 600});

    document.body.appendChild(game.canvas)

    //Establish reference to stage and scene width/height
    stage = game.stage;
    sceneWidth = game.renderer.width;
    sceneHeight = game.renderer.height;

    //Create new container for titleScreen and add to stage
    titleScreen = new PIXI.Container();
    stage.addChild(titleScreen);

    //Create new container for gameScreen and add to stage
    gameScreen = new PIXI.Container();
    gameScreen.visible = false;
    stage.addChild(gameScreen);

    //Create new container for gameOverScreen and add to stage
    gameOverScreen = new PIXI.Container();
    gameOverScreen.visible = false;
    stage.addChild(gameOverScreen);


}

function createBaseScreens(){
    //CTD- Method to create button for starting on title screen, buttons for 
    //game screen (End turn and Special Move) and button to go back to menu for 
    //game over screen 

    // along with text for title, turn count, and game over and 
}