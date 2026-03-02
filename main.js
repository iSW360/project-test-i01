// 테마 전환 기능
function toggleMode() {
    const html = document.documentElement;
    const btn = document.getElementById('modeBtn');
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    btn.textContent = newTheme === 'light' ? '🌙 다크 모드' : '☀️ 라이트 모드';

    // 선택한 테마 저장
    localStorage.setItem('theme', newTheme);
}

// 페이지 로드 시 저장된 테마 적용
window.onload = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const html = document.documentElement;
    const btn = document.getElementById('modeBtn');

    html.setAttribute('data-theme', savedTheme);
    btn.textContent = savedTheme === 'light' ? '🌙 다크 모드' : '☀️ 라이트 모드';
};

function getColorClass(num) {
    if (num <= 10) return "yellow";
    if (num <= 20) return "blue";
    if (num <= 30) return "red";
    if (num <= 40) return "gray";
    return "green";
}

function generateOneSet() {
    let numbers = [];
    while (numbers.length < 6) {
        let num = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    return numbers.sort((a, b) => a - b);
}

function generateLotto() {
    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    for (let i = 1; i <= 5; i++) {
        let setDiv = document.createElement("div");
        setDiv.className = "set";

        let title = document.createElement("h3");
        title.textContent = i + "세트";
        setDiv.appendChild(title);

        let numbersDiv = document.createElement("div");
        numbersDiv.className = "numbers";

        let numbers = generateOneSet();

        numbers.forEach(function(number) {
            let span = document.createElement("span");
            span.className = "ball " + getColorClass(number);
            span.textContent = number;
            numbersDiv.appendChild(span);
        });

        setDiv.appendChild(numbersDiv);
        resultDiv.appendChild(setDiv);
    }
}
