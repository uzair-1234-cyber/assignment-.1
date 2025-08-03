let username = prompt("Enter your username:");
if (username === "admin"){

    alert ("Welcome, 'admin'");
}
 else{ 
    alert("Access denied. You are not an admin.");
    
}

let password = prompt("Enter your password:");
if (password === "1234") {
    alert("Password accepted.");
}
else{
    alert("Incorrect password. Please try again.");
}








let marks1 = parseInt(prompt("Subject 1 ke marks dijiye (out of 100):"));
let marks2 = parseInt(prompt("Subject 2 ke marks dijiye (out of 100):"));
let marks3 = parseInt(prompt("Subject 3 ke marks dijiye (out of 100):"));
let marks4 = parseInt(prompt("Subject 4 ke marks dijiye (out of 100):"));
let marks5 = parseInt(prompt("Subject 5 ke marks dijiye (out of 100):"));   
let marks6 = parseInt(prompt("Subject 6 ke marks dijiye (out of 100):"));
let marks7 = parseInt(prompt("Subject 7 ke marks dijiye (out of 100):"));


let strem= prompt("Aapka stream kya hai? (Science/Commerce/Arts):").toLowerCase();
let totalMarks = marks1 + marks2 + marks3 + marks4 + marks5 + marks6 + marks7;
let percentage = (totalMarks / 700) * 100;

if (percentage >= 90) {
   grade = "A+";
}
if (percentage >= 75 && percentage < 89) {
   grade = "A";
}
if (percentage >= 50 && percentage < 74) {
   grade = "B";
}
if (percentage >= 35 && percentage < 49) {
   grade = "fail";
}



document.write("<h1>Student Report Card</h1>");
document.write("<p>Stream: " + strem + "</p>"); 
document.write("<p>Total Marks: " + totalMarks + " out of 700</p>");
document.write("<p>Percentage: " + percentage.toFixed(2) + "%</p>");
document.write("<p>Grade: " + grade + "</p>");


console.log("Stream: " + strem);
console.log("Total Marks: " + totalMarks + " out of 700");  
console.log("Percentage: " + percentage.toFixed(2) + "%");
console.log("Grade: " + grade);


if (grade === "A+" || grade === "A") {
       message = "🎉 Congratulations!";
    headline = "You have truly mastered your subjects!";
}
else if (grade === "B") {
    console.log("Good job! You have passed.");
}
else if (grade === "fail") {
    console.log("Unfortunately, you have failed. Please try again.");
}
  let resultBox = document.getElementById("result");
  resultBox.innerHTML = `
    Subject 1 Marks: ${marks1}<br>
    Subject 2 Marks: ${marks2}<br>
    Subject 3 Marks: ${marks3}<br>
    subject 4 Marks: ${marks4}<br>
    Subject 5 Marks: ${marks5}<br>
    subject 6 Marks: ${marks6}<br>
    Subject 7 Marks: ${marks7}<br>
    Stream: ${stream}<br>
    <strong>Total Marks:</strong> ${total}/300<br>
    <strong>Percentage:</strong> ${percentage.toFixed(2)}%<br>
    <strong>Grade:</strong> ${grade}<br>
  `;
    if (grade === "A+") {
    resultBox.innerHTML += `
      <div class="congrats">${message}</div>
      <div class="headline">${headline}</div>
    `;
  }





