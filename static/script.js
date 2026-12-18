const questions = [
    {text: "Что такое алгоритм?", options: ["Рисунок", "Последовательность действий", "Текст"]},
    {text: "Какой цикл выполняется хотя бы один раз?", options: ["While", "For", "Do-While"]},
    {text: "Какой тип данных хранит целые числа?", options: ["String", "Int", "Float"]}
];

const quizContainer = document.getElementById('quiz-container');
const submitBtn = document.getElementById('submit-btn');
const resultDiv = document.getElementById('result');
let userAnswers = [];

questions.forEach((q, index) => {
    const qDiv = document.createElement('div');
    qDiv.classList.add('question');
    qDiv.innerHTML = `<p>${index + 1}. ${q.text}</p>`;
    
    q.options.forEach((opt, optIndex) => {
        const label = document.createElement('label');
        label.classList.add('option');
        label.innerHTML = `<input type="radio" name="q${index}" value="${optIndex}"> ${opt}`;
        qDiv.appendChild(label);
    });
    quizContainer.appendChild(qDiv);
});

submitBtn.style.display = 'block';

submitBtn.addEventListener('click', () => {
    userAnswers = [];
    questions.forEach((_, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        userAnswers.push(selected ? parseInt(selected.value) : -1);
    });

    fetch('/check_answers', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({answers: userAnswers})
    })
    .then(response => response.json())
    .then(data => {
        quizContainer.style.display = 'none';
        submitBtn.style.display = 'none';
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<h2>Ваш результат:</h2><p>Правильных ответов: ${data.score} из ${data.total}</p><p>Оценка: <b>${data.grade}</b></p>`;
    });
});