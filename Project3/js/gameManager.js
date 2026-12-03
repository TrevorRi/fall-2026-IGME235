"use strict"

import { MainLoop } from "./battleLoop.js";


const game = new PIXI.Application();

//Variables for game setup
let sceneWidth, sceneHeight;
let stage;

//Variables for scenes 
let titleScreen, gameScreen, gameOverScreen;

let card0,card1,card2,card3,card4;
export let cardList = [card0,card1,card2,card3,card4];

setupGame();

async function setupGame(){
    //Set up game area (set to 1000x600 for now)
    await game.init({width: 1000, height: 600});

    document.body.appendChild(game.canvas);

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


    createBaseScreens();

    MainLoop();
}

function createBaseScreens(){

    /*Start of element creating for Title Screen */

    //Creating style for text
    let textStyle = {
        fill: 0xffffff,
        fontSize: 10,
        fontFamily: "Verdana"
    }


    //Creating default style for button
    let buttonStyle = {
        fill: 0xffffff,
        fontSize: 48,
        fontFamily: "Verdana",
    };

    //Creating title screen text 
    let titleScreenText =  new PIXI.Text({
        text: "Into the Depths", 
        style:{
            fill: 0xffffff,
            fontSize: 60,
            fontFamily: "Verdana"
    } })

    //Positioning titleScreenText and adding as child to title
    titleScreenText.x = 500 - titleScreenText.width/2;
    titleScreenText.y = 50;

    titleScreen.addChild(titleScreenText);

    
    //Creating title screen play button
    let titleScreenButton = new PIXI.Text({
        text: "Play!",
        style: buttonStyle
    });

    //Set up title screen as button
    titleScreenButton.eventMode = "static";
    titleScreenButton.cursor = "pointer";

    //On click of button, call method to change to gameScreen
    titleScreenButton.on("pointerup", function(){
        swapScreens(gameScreen)
    });

    //On hover over, decrease opacity and restore after leaving
    titleScreenButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    titleScreenButton.on("pointerout", (e) => (e.currentTarget.alpha = 1.0));

    titleScreenButton.x = 500 - titleScreenButton.width/2;
    titleScreenButton.y = 400;

    //Creating appending button to title screen
    titleScreen.addChild(titleScreenButton);

    /*End of element creating for title screen */


    /*Start of element creating for game screen*/

    //Creating buttons for cards (temporary set, due to outline needed and shifting to fit space)
    for (let i = 0; i < cardList.length; i++)
        {
            cardList[i] = new PIXI.Text({
                text: "Card " + i,
                style: textStyle
            });

            cardList[i].x = 150 * (i + 1) - cardList[i].width;
            cardList[i].y = 500

            cardList[i].eventMode = "static";
            cardList[i].cursor = "pointer";

            //On hover over, decrease opacity and restore after leaving
            cardList[i].on("pointerover", (e) => (e.target.alpha = 0.7));
            cardList[i].on("pointerout", (e) => (e.currentTarget.alpha = 1.0));

            gameScreen.addChild(cardList[i]);
        }
    
    /*End of element creating for game screen */


    /*Start of element creating for game over screen */

    //Creating game over text
    let gameOverText = new PIXI.Text({
        text: "Game Over",
        style:{
            fill: 0xffffff,
            fontSize: 60,
            fontFamily: "Verdana"
        }
    });

    gameOverText.x = 500 - gameOverText.width / 2;
    gameOverText.y = 50;

    gameOverScreen.addChild(gameOverText);

    //Creating text to display whether the player has won or lost (placeholder)
    let gameOverStatusText = new PIXI.Text({
        text: "Did You Win or Lose?",
        style: textStyle
    });

    gameOverStatusText.x = 500 - gameOverStatusText.width / 2;
    gameOverStatusText.y = 200

    gameOverScreen.addChild(gameOverStatusText);
    
    //Creating retry button for game over screen
    let gameOverResetButton = new PIXI.Text({
        text: "Retry?",
        style: buttonStyle,
    });

    //Set up as button
    gameOverResetButton.eventMode = "static";
    gameOverResetButton.cursor = "pointer";

    //On click of button, call method to change to titleScreen
    gameOverResetButton.on("pointerup", function(){
        swapScreens(titleScreen)
    });

    //On hover over, decrease opacity and restore after leaving
    gameOverResetButton.on("pointerover", (e) => (e.target.alpha = 0.7));
    gameOverResetButton.on("pointerout", (e) => (e.currentTarget.alpha = 1.0));

    gameOverResetButton.x = 500 - gameOverResetButton.width/2;
    gameOverResetButton.y = 400;

    //Appending button to gameOverScreen
    gameOverScreen.addChild(gameOverResetButton);

    /*End of element creating for game over screen*/
}

function swapScreens(targetScreen){
    //Make all scenes invisible, then make the targetScene visible (to account
    //for variations in which scene should be visible)
    titleScreen.visible = false;
    gameScreen.visible = false;
    gameOverScreen.visible = false;

    targetScreen.visible = true;
}

