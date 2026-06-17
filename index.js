const questions=document.getElementById("questions")
const options=document.getElementById("options")
const score=document.getElementById("score")
let currentquestion=0
let currentscore=0
let percentage=0

const quest = [
  {
    question: "What is JavaScript?",
    options: ["Language", "Database", "Browser", "OS"],
    answer: "Language"
  },
  {
    question: "Which keyword declares a variable?",
    options: ["for", "let", "while", "if"],
    answer: "let"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "#", "<!--", "**"],
    answer: "//"
  },
  {
    question: "Which method displays a message in the console?",
    options: ["alert()", "prompt()", "console.log()", "print()"],
    answer: "console.log()"
  },
  {
    question: "What is the result of 2 + 2?",
    options: ["3", "4", "5", "22"],
    answer: "4"
  },
  {
    question: "Which HTML tag is used for a button?",
    options: ["<btn>", "<button>", "<input>", "<click>"],
    answer: "<button>"
  },
  {
    question: "Which CSS property changes text color?",
    options: ["background", "font-size", "color", "text-align"],
    answer: "color"
  },
  {
    question: "Which loop runs while a condition is true?",
    options: ["for", "while", "switch", "if"],
    answer: "while"
  },
  {
    question: "Which operator checks equality in JavaScript?",
    options: ["=", "==", "+", "*"],
    answer: "=="
  }
];

function showquestion(){
  if(currentquestion>=quest.length){
    options.innerHTML = ""; 
    questions.textContent="Quiz Finished"
    percentage=(currentscore/quest.length)*100
    score.textContent=`Your Score: ${currentscore} | Percent: ${percentage} %`

    return
  }
  options.innerHTML = "";
  questions.textContent=quest[currentquestion].question;
  quest[currentquestion].options.forEach(option=>{
    const button= document.createElement("button")
    button.textContent=option;
    options.append(button)
    button.addEventListener("click",function(){
      if(button.textContent===quest[currentquestion].answer){
      currentquestion++
      currentscore++
      score.textContent = `Score: ${currentscore}`;
      showquestion()
  }else{
    currentquestion++
    showquestion()
  } 
  })}
)}

showquestion()
