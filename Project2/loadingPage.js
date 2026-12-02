"use strict";

//Method for creating on event for search button and setting up local storage
window.onload = () =>
{
    //These global variables are likely required due to needing to simultaneously exist 
    let storedCategory;
    let storedDifficulty;

    //Set up references to search button and category selection
    let searchBtn = document.querySelector("#search");
    let categorySelect = document.querySelector("#category");
    let difficultySelect = document.querySelector("#difficulty");

    //Create pre-defined prefix for user 
    let prefix = "tar3760-"

    //Create keys for player on start
    let categoryKey = prefix + "category";
    let difficultyKey = prefix + "difficulty";

    //Get item for category and difficulty that is stored
    storedCategory = localStorage.getItem(categoryKey)
    storedDifficulty = localStorage.getItem(difficultyKey);


    //If there exists a value for stored category, set the option to be the value
    if (storedCategory){
        categorySelect.querySelector(`option[value='${storedCategory}']`).selected = true;
    } 
    //Otherwise, no value exists, set to the default of any
    else{
        categorySelect.querySelector(`option[value='any']`).selected = true;
    }

    //If there exists a value for stored difficulty, set the option to be the value
    if (storedDifficulty){
        difficultySelect.querySelector(`option[value='${storedDifficulty}']`).selected = true;
    } 
    //Otherwise, no value exists, set to the default of medium
    else{
        difficultySelect.querySelector(`option[value='medium']`).selected = true;
    }

    //Create onclick method for generate button clicked
    searchBtn.onclick = generateButtonClicked;

    //Setup onchange event for saving to local storage for category key
    categorySelect.onchange = e =>{
        localStorage.setItem(categoryKey, e.target.value);
    }

    //Setup onchange event for saving to local storage for difficulty key
    difficultySelect.onchange = e =>{
        localStorage.setItem(difficultyKey, e.target.value);
    }
}

//Create function for creating values with API 
function generateButtonClicked(){

    const API_URL = "https://opentdb.com/api.php?"

    //Format for API request - 
    // URL + amount=(AmountRequested)&category=(9-32)&difficulty=(easy, medium or hard)&type=(multiple or boolean)
    let url = API_URL;

    //Get value for how many questions (up to 50), and add to url
    let limit = document.querySelector("#amount").value;
    url += "amount=" + limit;


    //Get value for category (listed in index) and add to url
    let category = document.querySelector("#category").value;
    

    if (!(category == "any")){
        url += "&category=" + category;
    }

    //Get value for difficulty (easy, medium or hard) and add to url
    let difficulty = document.querySelector("#difficulty").value;
    url += "&difficulty=" + difficulty;

    //Get value for type (multiple choice or boolean) and add to url
    let type = document.querySelector("#type").value;
    url+= "&type=" + type;

    requestQuestions(url);
}

function requestQuestions(url){
    //Create new request
    let xhr = new XMLHttpRequest();

    //If loading is successful, call questions loaded
    xhr.onload = questionsLoaded;

    //If there is an error, call method to print error message
    xhr.onerror = dataError;

    //Open request for values at URL, and send
    xhr.open("GET", url);
    xhr.send();
}

//Function to load questions and print to menu
function questionsLoaded(e){
    //get value of XHR request
    let xhr = e.target;

    //Parse data to more readable format
    let obj = JSON.parse(xhr.responseText);
    
    //If object 
    if (!obj.results || obj.results.length == 0){
            document.querySelector("#content").innerHTML = "<b> No result found for that search, or your request was too fast, <br> or you have no number of questions to generate, please try again! </b>"
            return;
        }


    let fullList = `<h2> Results for ${obj.results.length} questions! </h2>`;

    for (let i = 0; i < obj.results.length; i++){
        let currentQuestion = obj.results[i];

        //Store values of current question's text, correct answer, incorrect answer and category
        //(other values are just for developing)
        let questionText = currentQuestion.question;

        let questionCategory = currentQuestion.category;

        let questionType = currentQuestion.type;

        //Create new line for adding question, 
        let line = `<div class = 'question'><p><b> Question ${i+1}: ${questionText} </b></p>`

        //If question is multiple choice, call method to randomize answers and create buttons for 
        //multiple choice, and then save value into line
        if (questionType == "multiple"){
            line += randomizeAnswers(currentQuestion, i);
        } 
        else{
            //Otherwise, just add answers, create new ordered list 
            let listResult = ``;

            //Placing true/false answers (check value of correct, then put that at appropriate spot)
            if (currentQuestion.correct_answer == "True"){
                //If correct answer is true, place that first and then false 
                listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${i}-answer1' name = 'question${i}' data-question-index="${i}" value= '${currentQuestion.correct_answer}'> `;
                listResult += `<label for = 'question${i}-answer1'> ${currentQuestion.correct_answer} </label></div>`

                //Creating incorrect answer 
                listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${i}-answer2' name = 'question${i}' data-question-index="${i}" value= '${currentQuestion.incorrect_answers[0]}'>`;
                listResult += `<label for = 'question${i}-answer2'> ${currentQuestion.incorrect_answers[0]} </label> </div>`
            }
            else{
                //Creating incorrect answer
                listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${i}-answer2' name = 'question${i}' data-question-index="${i}" value= '${currentQuestion.incorrect_answers[0]}'>`;
                listResult += `<label for = 'question${i}-answer2'> ${currentQuestion.incorrect_answers[0]} </label> </div>`
                
                //Otherwise, correct must be false, put that second
                listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${i}-answer1' name = 'question${i}' data-question-index="${i}" value= '${currentQuestion.correct_answer}'>`;
                listResult += `<label for = 'question${i}-answer1'> ${currentQuestion.correct_answer} </label> </div>`
            }

            //Add final result of div to line 
            line += listResult;
        }

        //Add spawn for category (to make organization easier)
        line += `<span> Category: ${questionCategory}</span></div>`

        //Add line to full list item 
        fullList += line;
    }

    document.querySelector("#content").innerHTML = fullList;

    //Create variable for all new radio buttons added
    let allButtons =  document.querySelectorAll('input');

    allButtons.forEach(button =>{
        button.addEventListener('change', (event) =>{
            if (event.target.checked){
                //*This needs some way to get the question number, 
                let questionIndex = event.target.dataset.questionIndex;
                checkAnswer(questionIndex, button.name , obj.results);
            }
        });
    });
}

//Method to organize questions randomly
function randomizeAnswers(currentQuestion, questionNumber){

    //Create variable to store string of list result
    let listResult = "";

    //Get radom value for 0-3
    let randomValue = getRandomInteger(0,3);

    //Create new value for count of incorrect answers placed
    let incorrectCount = 0;

    //For loop to insert values
    for (let i = 0; i < 4; i++ ){
        //if current value of i is equal to random value generated, put correct answer at this point
        if (i == randomValue){
            listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${questionNumber}-answer${i}' name = 'question${questionNumber}' data-question-index="${questionNumber}" value= '${currentQuestion.correct_answer}'>`;
            listResult += `<label for = 'question${questionNumber}-answer${i}'> ${currentQuestion.correct_answer} </label></div>`
        } 
        //Otherwise, put incorrect answer
        else{

            listResult += `<div class = "answerOption"> <input type = 'radio' id = 'question${questionNumber}-answer${i}' name = 'question${questionNumber}' data-question-index="${questionNumber}" value= '${currentQuestion.incorrect_answers[incorrectCount]}'>`;
            listResult += `<label for = 'question${questionNumber}-answer${i}'> ${currentQuestion.incorrect_answers[incorrectCount]} </label></div>`
            //Add incorrect answer at index of incorrectCount

            //Increase count of incorrect answers
            incorrectCount++;
        }
    }
    return listResult;
}


//Function to check answers upon submission
function checkAnswer(questionIndex, questionNumber, questionList)
{
    //Get all the elements in the document with the question number name
    let questionElements = document.getElementsByName(`${questionNumber}`);

    //Save index of correct answer
    let correctAnswerIndex;

    /*Attempt at Short method to remove special characters from string of correct answer (found through online research)*/
    //Replace values in the string input that are not a-z, A-Z (capitalized), or 0-9 with blank space 
    let cleanStringMethod = (str) => str.replace(/[^a-zA-Z0-9 ]/g, '');

    //Iterate through all elements to find correct answer first
    for (let i = 0; i < questionElements.length; i++){

        //Create new variables to store cleaned string for current value and correct answer
        let questionStringCleaned = cleanStringMethod(questionElements[i].value);

        let answerStringCleaned = cleanStringMethod(questionList[questionIndex].correct_answer);

        //If current value is equal to correct answer, then save as correct Answer, 
        if (questionStringCleaned == answerStringCleaned)
        {
            //Save index in correctAnswerIndex
            correctAnswerIndex = i;
        }
    }

    //Iterate through elements with shared name
    for (let i = 0; i < questionElements.length; i++){

        //If current index is equal to correctAnswerIndex and checked, player has selected correct answer,
        if (questionElements[i].checked && correctAnswerIndex == i)
        {
            //Go through buttons and disable input (to stop changing answers)
            questionElements.forEach(button =>{
                button.disabled = true;
            });

            //Get label with current value, and change its text to be bold with correct text next to it, and have a background color of green
            let currentLabel = document.querySelector(`label[for="${questionElements[i].id}"]`)
            currentLabel.style.backgroundColor = "#00ce2d";
            currentLabel.innerHTML = `<strong>${currentLabel.textContent} (Correct!)</strong>`

            return;

        }
        //Otherwise, if player has chosen answer and it is not correct, player has selected wrong answer
        else if (questionElements[i].checked && correctAnswerIndex != i)
        {
            //Go through buttons and disable input (to stop changing answers)
            questionElements.forEach(button =>{
                button.disabled = true;
            });

            //Get label with correct value, and change its text to be bold with correct text next to it, and have a background color of green
            let correctLabel = document.querySelector(`label[for="${questionElements[correctAnswerIndex].id}"]`)
            correctLabel.style.backgroundColor = "#00ce2d";
            correctLabel.innerHTML = `<strong>${correctLabel.textContent} (Corect Answer)</strong>`

            //Get current label, change its text to be bold with incorrect text next to it, and have a background color of red
            let currentLabel =  document.querySelector(`label[for="${questionElements[i].id}"]`)
            currentLabel.style.backgroundColor = "#ce0000";
            currentLabel.innerHTML = `<strong>${currentLabel.textContent} (Incorrect!)</strong>`

            return;
        }
    }
}

//Function to create random value between min and max value (for randomizing question order) ** this no work ** 
function getRandomInteger(minValue, maxValue){

    //create variable to store final value, floored to nearest integer
    let finalValue = Math.floor(Math.random() 
        * (maxValue - minValue + 1) 
        //Setting minimum value to be lowest point (eg, generated values can be 0-upperEnd of range, then add min)
        //{ex, range from 4-9 = 0-5 + 4}
        + minValue);

    return finalValue; 
}

//If there is data error, print message to console
function dataError(e){
    console.log("An error occurred")
}