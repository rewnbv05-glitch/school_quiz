from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

QUESTIONS = [
    {"id": 1, "text": "Что такое алгоритм?", "options": ["Рисунок", "Последовательность действий", "Текст"], "correct": 1},
    {"id": 2, "text": "Какой цикл выполняется хотя бы один раз?", "options": ["While", "For", "Do-While"], "correct": 2},
    {"id": 3, "text": "Какой тип данных хранит целые числа?", "options": ["String", "Int", "Float"], "correct": 1}
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/check_answers', methods=['POST'])
def check_answers():
    user_answers = request.json.get('answers', [])
    score = 0
    for i, answer in enumerate(user_answers):
        if answer == QUESTIONS[i]['correct']:
            score += 1
    
    total = len(QUESTIONS)
    grade = 5 if score == total else 4 if score >= total * 0.7 else 3 if score >= total * 0.5 else 2
    
    return jsonify({"score": score, "total": total, "grade": grade})

if __name__ == '__main__':
    app.run(debug=True)