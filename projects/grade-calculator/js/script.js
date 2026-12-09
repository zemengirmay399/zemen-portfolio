// GET HTML ELEMENTS
const gradeForm = document.getElementById("gradeForm");
const studentName = document.getElementById("studentName");
const htmlMark = document.getElementById("htmlMark");
const cssMark = document.getElementById("cssMark");
const javascriptMark = document.getElementById("javascriptMark");

const result = document.getElementById("result");
const resultName = document.getElementById("resultName");
const totalMarks = document.getElementById("totalMarks");
const average = document.getElementById("average");
const finalGrade = document.getElementById("finalGrade");

// CALCULATE GRADE
gradeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const html = Number(htmlMark.value);
    const css = Number(cssMark.value);
    const javascript = Number(javascriptMark.value);

    // CALCULATE TOTAL AND AVERAGE
    const total = html + css + javascript;
    const avg = total / 3;

    // DETERMINE FINAL GRADE
    let grade;

    if (avg >= 90) {
        grade = "A";
    } else if (avg >= 80) {
        grade = "B";
    } else if (avg >= 70) {
        grade = "C";
    } else if (avg >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    // DISPLAY RESULTS
    resultName.textContent = "Student Name: " + studentName.value;
    totalMarks.textContent = "Total Marks: " + total + " / 300";
    average.textContent = "Average: " + avg.toFixed(2) + "%";
    finalGrade.textContent = "Final Grade: " + grade;

    result.classList.remove("d-none");
});