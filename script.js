// This helper function makes it easier to display output in a selected div.
function showOutput(id, message) {
  document.getElementById(id).innerHTML = message;
}

// This helper function converts comma-separated input into an array.
function getArrayFromInput(inputId) {
  return document.getElementById(inputId).value.split(",").map(item => item.trim());
}

// Task 1: Reverse words in a sentence.
function reverseWords() {
  let sentence = document.getElementById("sentence1").value;
  let reversed = sentence.split(" ").reverse().join(" ");
  showOutput("output1", "Reversed words: " + reversed);
}

// Task 2: Extract first and last character from a string.
function firstLastCharacter() {
  let text = document.getElementById("text2").value;

  if (text.length === 0) {
    showOutput("output2", "Please enter a string.");
    return;
  }

  let first = text.charAt(0);
  let last = text.charAt(text.length - 1);
  showOutput("output2", "First character: " + first + "<br>Last character: " + last);
}

// Task 3: Find the longest word from a sentence.
function findLongestWord() {
  let sentence = document.getElementById("sentence3").value;
  let words = sentence.split(" ");
  let longest = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }

  showOutput("output3", "Longest word: " + longest);
}

// Task 4: Convert a string to Title Case.
function convertTitleCase() {
  let text = document.getElementById("text4").value.toLowerCase();
  let words = text.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    result.push(word.charAt(0).toUpperCase() + word.slice(1));
  }

  showOutput("output4", "Title Case: " + result.join(" "));
}

// Task 5: Replace a word in a string.
function replaceWord() {
  let sentence = document.getElementById("sentence5").value;
  let oldWord = document.getElementById("oldWord5").value;
  let newWord = document.getElementById("newWord5").value;
  let result = sentence.replace(oldWord, newWord);

  showOutput("output5", "Updated sentence: " + result);
}

// Task 6: Count vowels in a string.
function countVowels() {
  let text = document.getElementById("text6").value.toLowerCase();
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    if ("aeiou".includes(text[i])) {
      count++;
    }
  }

  showOutput("output6", "Number of vowels: " + count);
}

// Task 7: Create an array from user popup input.
function arrayFromPopup() {
  let input = prompt("Enter values separated by commas:");

  if (input === null || input.trim() === "") {
    showOutput("output7", "No input entered.");
    return;
  }

  let array = input.split(",").map(item => item.trim());
  showOutput("output7", "Created array: [" + array.join(", ") + "]");
}

// Task 8: Display third element from array.
function displayThirdElement() {
  let array = getArrayFromInput("array8");

  if (array.length < 3) {
    showOutput("output8", "Array must contain at least 3 elements.");
    return;
  }

  showOutput("output8", "Third element: " + array[2]);
}

// Task 9: Find last element from array using popup.
function lastElementPopup() {
  let input = prompt("Enter array values separated by commas:");

  if (input === null || input.trim() === "") {
    showOutput("output9", "No input entered.");
    return;
  }

  let array = input.split(",").map(item => item.trim());
  showOutput("output9", "Last element: " + array[array.length - 1]);
}

// Task 10: Find index of a given element in an array.
function findIndexElement() {
  let array = getArrayFromInput("array10");
  let searchValue = document.getElementById("search10").value.trim();
  let index = array.indexOf(searchValue);

  if (index === -1) {
    showOutput("output10", searchValue + " was not found in the array.");
  } else {
    showOutput("output10", searchValue + " is at index: " + index);
  }
}

// Task 11: Apply map() to square each element.
function squareWithMap() {
  let numbers = getArrayFromInput("array11").map(Number);
  let squared = numbers.map(num => num * num);
  showOutput("output11", "Squared values: [" + squared.join(", ") + "]");
}

// Task 12: Sort array in ascending order.
function sortAscending() {
  let numbers = getArrayFromInput("array12").map(Number);
  numbers.sort(function(a, b) {
    return a - b;
  });

  showOutput("output12", "Ascending order: [" + numbers.join(", ") + "]");
}

// Task 13: Use splice to replace elements.
function spliceReplace() {
  let subjects = ["HTML", "CSS", "Python", "Database"];
  let before = subjects.join(", ");

  // Replace one element at index 2 with JavaScript.
  subjects.splice(2, 1, "JavaScript");

  showOutput("output13", "Before: [" + before + "]<br>After: [" + subjects.join(", ") + "]");
}

// Task 14: Use splice to delete and insert simultaneously.
function spliceDeleteInsert() {
  let skills = ["HTML", "CSS", "Old Skill", "Old Topic", "Git"];
  let before = skills.join(", ");

  // Start at index 2, delete 2 elements, insert JavaScript and React.
  skills.splice(2, 2, "JavaScript", "React");

  showOutput("output14", "Before: [" + before + "]<br>After: [" + skills.join(", ") + "]");
}

// Task 15: Function for arithmetic operations based on user choice.
function arithmeticOperation() {
  let a = Number(document.getElementById("num15a").value);
  let b = Number(document.getElementById("num15b").value);
  let operator = document.getElementById("operator15").value;
  let result;

  if (operator === "+") {
    result = a + b;
  } else if (operator === "-") {
    result = a - b;
  } else if (operator === "*") {
    result = a * b;
  } else if (operator === "/") {
    result = b === 0 ? "Cannot divide by zero" : a / b;
  }

  showOutput("output15", "Result: " + result);
}

// Task 16: Function to calculate factorial.
function calculateFactorial() {
  let number = Number(document.getElementById("number16").value);
  let factorial = 1;

  if (number < 0) {
    showOutput("output16", "Factorial is not possible for negative numbers.");
    return;
  }

  for (let i = 1; i <= number; i++) {
    factorial = factorial * i;
  }

  showOutput("output16", "Factorial of " + number + " is " + factorial);
}

// Task 17: Function to check even or odd.
function checkEvenOdd() {
  let number = Number(document.getElementById("number17").value);

  if (number % 2 === 0) {
    showOutput("output17", number + " is even.");
  } else {
    showOutput("output17", number + " is odd.");
  }
}

// Task 18: Function to find the maximum of 3 numbers.
function findMaxOfThree() {
  let a = Number(document.getElementById("num18a").value);
  let b = Number(document.getElementById("num18b").value);
  let c = Number(document.getElementById("num18c").value);
  let max = Math.max(a, b, c);

  showOutput("output18", "Maximum number: " + max);
}

// Task 19: Function to sum array values.
function sumArrayValues() {
  let numbers = getArrayFromInput("array19").map(Number);
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  showOutput("output19", "Sum of array values: " + sum);
}

// Task 20: Popup allows only 10 digits input.
function tenDigitsPopup() {
  let input = prompt("Enter exactly 10 digits:");

  if (input === null) {
    showOutput("output20", "Input cancelled.");
    return;
  }

  if (/^\d{10}$/.test(input)) {
    showOutput("output20", "Valid input: " + input);
  } else {
    showOutput("output20", "Invalid input. You must enter exactly 10 digits.");
  }
}

// Task 21: Detect numeric vs string and apply allowed operations.
function detectNumericString() {
  let valueA = document.getElementById("value21a").value;
  let valueB = document.getElementById("value21b").value;
  let operator = document.getElementById("operator21").value;
  let aIsNumber = valueA.trim() !== "" && !isNaN(valueA);
  let bIsNumber = valueB.trim() !== "" && !isNaN(valueB);
  let result;

  if (aIsNumber && bIsNumber) {
    let a = Number(valueA);
    let b = Number(valueB);

    if (operator === "+") result = a + b;
    else if (operator === "-") result = a - b;
    else if (operator === "*") result = a * b;
    else if (operator === "/") result = b === 0 ? "Cannot divide by zero" : a / b;
  } else {
    if (operator === "+") {
      result = valueA + valueB;
    } else {
      result = "For strings, only addition/concatenation is allowed.";
    }
  }

  showOutput("output21", "Result: " + result);
}

// Task 22: Validate password minimum length rule.
function validatePassword() {
  let password = document.getElementById("password22").value;

  if (password.length >= 8) {
    showOutput("output22", "Password is valid.");
  } else {
    showOutput("output22", "Password must be at least 8 characters long.");
  }
}

// Task 23: Validate required field is not empty.
function validateRequiredField() {
  let value = document.getElementById("required23").value.trim();

  if (value === "") {
    showOutput("output23", "This field is required. Please enter a value.");
  } else {
    showOutput("output23", "Valid input: " + value);
  }
}

// Task 24, 25, 26: Signup form submit/reset, table output, and clear output.
let signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  let table = `
    <table>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Password Length</th>
      </tr>
      <tr>
        <td>${name}</td>
        <td>${email}</td>
        <td>${password.length} characters</td>
      </tr>
    </table>
  `;

  showOutput("output24", "Form submitted successfully.");
  showOutput("output25", table);
  showOutput("output26", "Output is currently visible. Click Reset in Task 24 to clear it.");
});

signupForm.addEventListener("reset", function() {
  showOutput("output24", "Form was reset.");
  showOutput("output25", "Output table was cleared.");
  showOutput("output26", "Output cleared on reset.");
});

// Task 27 and 28: Create person object and update/display it.
let person = {
  name: "Kira",
  group: "4430",
  age: 20,
  interest: "Cybersecurity and Web Technologies"
};

function updatePersonAge() {
  let newAge = Number(document.getElementById("age27").value);
  person.age = newAge;

  showOutput("output27", "Person age updated to: " + person.age);
}

function displayPersonObject() {
  let result = "Name: " + person.name + "<br>" +
               "Group: " + person.group + "<br>" +
               "Age: " + person.age + "<br>" +
               "Interest: " + person.interest;

  showOutput("output28", result);
}

// Task 29: Countdown timer using setInterval with Start/Pause/Reset.
let timer;
let timeLeft = 10;
let isRunning = false;

function startTimer() {
  if (isRunning) {
    return;
  }

  let inputValue = Number(document.getElementById("timerInput").value);

  if (timeLeft <= 0) {
    timeLeft = inputValue;
  }

  document.getElementById("timerDisplay").textContent = timeLeft;
  isRunning = true;

  timer = setInterval(function() {
    if (timeLeft > 0) {
      timeLeft--;
      document.getElementById("timerDisplay").textContent = timeLeft;
      showOutput("output29", "Timer is running...");
    } else {
      clearInterval(timer);
      isRunning = false;
      showOutput("output29", "Countdown finished.");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
  showOutput("output29", "Timer paused at: " + timeLeft);
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  timeLeft = Number(document.getElementById("timerInput").value);
  document.getElementById("timerDisplay").textContent = timeLeft;
  showOutput("output29", "Timer reset to: " + timeLeft);
}

// Task 30: Hover event changes button style on mouse over.
let hoverButton = document.getElementById("hoverButton");

hoverButton.addEventListener("mouseover", function() {
  hoverButton.style.background = "#16a34a";
  hoverButton.style.transform = "scale(1.1)";
  hoverButton.textContent = "Mouse Is Over Me!";
  showOutput("output30", "Mouseover event worked. Button style changed.");
});

hoverButton.addEventListener("mouseout", function() {
  hoverButton.style.background = "#2563eb";
  hoverButton.style.transform = "scale(1)";
  hoverButton.textContent = "Hover Over Me";
  showOutput("output30", "Mouse left the button. Style returned to normal.");
});
