console.log("Welcome to Javascript Quiz");

function prompt(text) {
  return text;
}


const questions = [
{
prompt: "1. What keyword is used to declare a non-constant variable in Javascript?",
answer: "let"
},
{
prompt: "2. Addition belongs to what family of operators?",
answer: "arithmetic operators"
},
{
prompt: "3. True or False belongs to which data type?",
answer: "boolean"
},
{
prompt: "4. Which statement is used to stop a loop",
answer: "break"
},
{
prompt: "5. Javascript is both frontend and backend language (true or false)",
answer: "true"
}
];

const totalprompt = 5
let score = 0;
let incorrectAnswers = [];

const userInputs = ["let", "arithmetic operators", "boolean", "break", "false"];

for (let i=0; i<questions.length; i++) {
  console.log(questions[i].prompt);
  let userAnswer = prompt(userInputs[i]);

  if (userAnswer.toLowerCase() === questions[i].answer.toLowerCase()){
    console.log(("Correct!\n")); score++;
  } else {
    console.log(`Incorrect! The correct answer is:${questions[i].answer}\n`); incorrectAnswers.push(questions[i].prompt);
  }
}

console.log("Quiz Completed");
console.log("Your final score:" + score + "/" +questions.length);

if (incorrectAnswers.length > 0) {
  console.log("\nYou missed these questions:");
  for (let q of incorrectAnswers){
    console.log("-" + q);
  }
}
