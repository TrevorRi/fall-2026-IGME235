"use strict"

//Needed global variables-

//3 lists, what's in the player's hand, what's in the player's draw, and what's in the player's discard
let handList, drawList, discardList;

//List of all cards in the player's deck, 0 = defend, 1 = attack
let deckList;

//Current card selected
let currentCard = 0;

//What is the current turn
let currentTurn;

//What was the last turn/ health value that player had when using special ability
let specialAbilityTurn = 0;
let specialAbilityHealth = 60;

//Is enemy dead, and is player dead
let isEnemyDead, isPlayerDead;

//Create variable to store player/ enemy reference
let playerReference;
let enemyReference;

//Variable to store energy count of player at current moment, starts at 3
let energyCount = 3;

//Import the cardList created by the gameManager
import {cardList} from "./gameManager.js"

export function MainLoop()
{
    //Defining deck as list of 5 defends, 5 attacks
    deckList = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1];

    //Call method to transition to start, print tutorial text, and give player initial hand
    TransitionToStart();

}


//Main method
/*
**Chicken or the egg scenario**
If battleLoop is first loaded, then battleLoop can't add to game screen since it doesn't exist yet and can't report
whether player won or lost because text for game over doesn't exist yet, causing error 

If gameManager is run first, the method to start the battle loop doesn't exist yet causing error

Ideas-
Go with battleLoop first, and then export/import Main method into gameManager before it is called, and have main 
take a parameter for game screen and return a value with the status of whether the player won or lost (true if won, false if lost)

(battleLoop doesn't know what game screen is, just variable with values from parameter, then once game screen does exist,
method is called in gameManager )


1. Create buttons for cards, special ability, text for turn and append all to gameScreen
2. Create player/ enemy and display to screen + store references and setup first enemy action (attack for 5)
3. Display text explaining how to play until player clicks on continue button
4. Once continue is clicked, start game 

**To start game, either make a variant of transition that doesn't call player turn just to set up the game
or just have code to do transition, minus return in Main before tutorial pops up

*/




//Transition Method-
/*

1. Move the player's old hand into discard
2. Check list of cards in draw pile, if that's less than 5, deal whatever's in the list out and then reshuffle the discard and 
deal the rest, otherwise just deal five out

(for dealing, re-enable all buttons, then go through list and match buttons to card at index of in hand list)

3. Generate what the enemy is doing (from class options)
4. Refresh player energy (set to 3) and reset block to 0
5. increase turn count 
6. Check if player should have special ability and give it to them if they should
(they don't have it already and have gone 4 turns without having it/ lost 20 hp without having it)
7. Send to player turn 
8. Return at the end (to allow for sprialing back down)
*/

//Transition to player's turn
function TransitionToPlayer()
{
    //Add all contents of handList to discardList
    const handLength = handList.length;
    for (let i = 0; i < handLength; i++)
    {
        discardList.push(handList.pop());
    }

    //Check if drawList is less than 5, if so put all values of discardList into drawList and Randomize drawList
    if (drawList.length < 5)
    {
        //Iterate through discard list, pushing all values into drawList
        const discardLength = discardList.length;
        for (let i = 0; i < discardLength; i++)
        {
            drawList.push(discardList.pop());
        }

        //Then randomize drawList
        drawList = RandomizeDeck(drawList);
    } 

    //Irregardless, put top 5 cards of drawList into handList
    for (let i = 0; i < 5; i++)
    {
        handList.push(drawList.pop());
    }

    //Increase current turn count
    currentTurn++;

    //CTD- Call method to change values of cards to reflect handList, and re-enable/ visible all buttons

    //CTD- Generate what enemy is doing, check if player has special ability and give it to them, remove block, refresh energy

    
    //Check if player should be given special ability, if yes then update variables accordingly (**CTD- Implement actual behavior)
    if (specialAbilityTurn + 5 == currentTurn)
    {
        //Set special ability turn to be current turn, 
        //**and special ability health to be current health
        specialAbilityTurn = currentTurn;

        //CTD- Give player special ability 
    }

    //CTD- After, shift to player's turn
}



//Method for first round of game, as both deck and discard are not defined and player has to be presented tutorial
function TransitionToStart()
{
    //Define handlist, discard list and draw list
    handList = [];
    discardList = [];
    drawList = [];

    //Randomize the deck and save back into decklist 
    deckList = RandomizeDeck(deckList);

    //get first five values of deckList (using pop to avoid issues around removing first value
    //deckList and other lists are read as last value being "top" of deck and bottom value being last card in deck)
    //and add to hand list
    for (let i = 0; i < 5; i++)
    {
        handList.push(deckList.pop());
    }

    //Add rest of deckList to drawList
    for (let i = 0; i < 5; i++){
        drawList.push(deckList.pop());
    }

    //CTD- create / display tutorial text and pause until player has pressed button to dismiss

    //CTD- Create / assign values of buttons for cards to be altered to reflect handlist values
    UpdateCards();


    //Set game as being on first turn and transition to player's turn
    currentTurn = 1;

}

//Player turn Method-
/*
1. If player clicks on card, set that as current card (and increase size) ]
check if it is an attack or defend and that player has energy to play card, if yes and clicked on correct target then call appropriate method,
and then hide/disable it (if no energy than print message saying so, and if after method is called enemy is dead, immediately return)

If player clicks anywhere other than correct target, decrease size of current card to base and set to nothing

2. if player clicks button for special ability and they have it, make visible/ enable buttons to choose between 
getting +2 energy or doubling next attack damage, upon picking option then disable/hide buttons, store turn/health that 
the player last used ability, and set special ability status to false
3. Enable button for ending turn, if player presses it transition to enemy turn
4. Return at the end of the method (to allow for spiraling back down)


**Attack method**
If player clicks on enemy, enemy takes damage, energy is used
If enemy would be dead, set variable to reflect value and quit everything

**Defend method** 
If player clicks on themselves, add to block stat, change text as appropriate and energy is used
*/

function PlayerTurn()
{

}


//Enemy Turn Method-
/*
1. Do whatever the enemy was planning to do 
(if deal damage, reduce player HP by damage + strength - block, if less than 0, just do 0 damage)
(if buff, just increase strength value by 2)
2. Check if player is dead, if yes then immediately return
3. Transition to transition method
4. Return at the end of the method (to allow for sprialing back down)
*/


//Helper method RandomizeDeck- 

//Take in list, work through values, creating random index from 0-length of list and 
//swapping the value at i and the random index 
function RandomizeDeck(list)
{
    //Iterate through list provided
    for (let i = 0; i < list.length - 1; i++){
        //Generate random index by flooring random value (0-1) * i+1 (ensuring no multiplying by 0)
        let randomIndex = Math.floor(Math.random() * i + 1);

        //Store value of list at i in temporary variable
        let storedValue = list[i];

        //Change value of list at i to be value from random index
        list[i] = list[randomIndex];

        //Change value of list at random index to be stored value from list at i 
        list[randomIndex] = storedValue;
    }

    //return list back
    return list;
}

//Helper method UpdateCards-

//Update cards to reflect value of handList
function UpdateCards()
{

    for (let i = 0; i < cardList.length; i++)
    {
        //If handlist at i is equal to 1, current card is an attack, set text to reflect that and 
        if (handList[i] == 1)
        {
             cardList[i].text = "\tAttack \n\n Deal 5 Damage";

             //CTD- setup onclick for button to call attack method
             cardList[i].on("pointerup", function(){

                //For now, this just calls the method immediately with no confirmation or checking of 
                //where the player has clicked, that will likely be a stretch goal as of now

                //As of this implementation- the code checks if the player can attack,
                // if so then calls the method to attack, then immediately disables the button,
                //makes it invisible, and decreases the player's energy count
                if (energyCount >= 1)
                {
                    //Disable button here
                    this.visible = false;
                    energyCount--;
                }

             });
        } else
        {
             cardList[i].text = "\tDefend \n\n Gain 5 Block"

             //CTD- setup onclick for button to call defend method
              //CTD- setup onclick for button to call attack method
             cardList[i].on("pointerup", function(){

                //For now, this just calls the method immediately with no confirmation or checking of 
                //where the player has clicked, that will likely be a stretch goal as of now

                //As of this implementation- the code checks if the player can attack,
                // if so then calls the method to attack, then immediately disables the button,
                //makes it invisible, and decreases the player's energy count
                if (energyCount >= 1)
                {
                    //Disable button here
                    this.visible = false;
                    energyCount--;
                }

             });
        }
    }
}

