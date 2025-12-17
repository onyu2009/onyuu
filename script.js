// 데이터 리스트 (힌트는 비워둠: 사진 보고 맞히기 컨셉)
const idioms = [
    {
        id: 1,
        title: "지록위마",
        hanja: "指鹿為馬",
        hint: "", // 힌트 없음
        meaning: "윗사람을 농락하여 권세를 마음대로 함",
        desc: "진실을 왜곡하고 거짓말을 일삼는 상황을 비판할 때 쓰입니다.",
        image: "jirok.jpg"
    },
    {
        id: 2,
        title: "새옹지마",
        hanja: "塞翁之馬",
        hint: "", // 힌트 없음
        meaning: "인생의 길흉화복은 예측하기 어렵다",
        desc: "나쁜 일이 좋은 일이 될 수도, 좋은 일이 나쁜 일이 될 수도 있으니 일희일비하지 말라는 뜻입니다.",
        image: "bird.jpg"
    },
    {
        id: 3,
        title: "혼정신성",
        hanja: "昏定晨省",
        hint: "", // 힌트 없음
        meaning: "자식이 부모를 정성껏 모시는 도리",
        desc: "밤에는 편히 주무시는지 살피고, 아침에는 밤새 안녕하셨는지 여쭙는 효도를 뜻합니다.",
        image: "honejeong.jpg"
    },
    {
        id: 4,
        title: "형설지공",
        hanja: "螢雪之功",
        hint: "", // 힌트 없음
        meaning: "어려운 환경 속에서 이뤄낸 학업의 성과",
        desc: "가난해서 등불을 켤 기름조차 없었지만, 자연의 빛을 빌려 공부했다는 감동적인 이야기입니다.",
        image: "hyeongseol.jpg"
    },
    {
        id: 5,
        title: "순망치한",
        hanja: "唇亡齒寒",
        hint: "", // 힌트 없음
        meaning: "서로 밀접한 관계의 한쪽이 망하면 다른 쪽도 위험하다",
        desc: "서로 돕고 의지하는 사이의 중요성을 강조할 때 사용합니다.",
        image: "soonmang.jpg"
    },
    {
        id: 6,
        title: "수주대토",
        hanja: "守株待兔",
        hint: "", // 힌트 없음
        meaning: "융통성 없이 낡은 습관만 고집하는 어리석음",
        desc: "우연한 행운을 다시 기대하며 헛된 노력을 하는 것을 비판합니다.",
        image: "soojoo.jpg"
    },
    {
        id: 7,
        title: "우공이산",
        hanja: "愚公移山",
        hint: "", // 힌트 없음
        meaning: "꾸준히 노력하면 어떤 큰일도 이룰 수 있다",
        desc: "남들이 비웃더라도 묵묵히 자신의 길을 가는 끈기의 중요성을 말합니다.",
        image: "woogong.jpg"
    },
    {
        id: 8,
        title: "화사첨족",
        hanja: "畫蛇添足",
        hint: "", // 힌트 없음
        meaning: "쓸데없는 일을 덧붙여 오히려 일을 망침",
        desc: "완벽한 것에 불필요한 군더더기를 붙이는 것을 경계하는 말입니다.",
        image: "hwasa.jpg"
    }
];

let currentStep = 0;
const mainContent = document.getElementById('main-content');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');

// 초기 화면 렌더링
function renderHome() {
    progressContainer.style.display = 'none';
    mainContent.innerHTML = `
        <div class="home-screen">
            <span class="emoji-icon">🎓</span>
            <h1 class="home-title">그림으로 배우는<br>사자성어 하루 한 줄</h1>
            <p class="home-desc">이미지를 보고 어떤 성어인지 맞혀보세요.<br>총 ${idioms.length}개의 퀴즈가 준비되어 있어요.</p>
            <button class="btn-primary" onclick="startQuiz()">시작하기</button>
        </div>
    `;
}

// 퀴즈 시작
function startQuiz() {
    currentStep = 0;
    progressContainer.style.display = 'block';
    updateProgress();
    renderQuiz();
}

// 퀴즈 화면 렌더링
function renderQuiz() {
    const item = idioms[currentStep];
    
    // 힌트가 비어있으면 기본 문구 출력
    const questionText = item.hint ? `Q. ${item.hint}` : "이 그림은 어떤 성어일까요?";

    // 메인 컨텐츠 교체
    mainContent.innerHTML = `
        <div class="quiz-card">
            <div class="quiz-image-area">
                <img src="${item.image}" alt="Hint Image" onerror="this.src='https://via.placeholder.com/500x300?text=No+Image'">
            </div>
            <div class="quiz-content">
                <span class="quiz-badge">Quiz ${currentStep + 1}</span>
                <h2 class="quiz-question">${questionText}</h2>
                
                <div id="answer-section">
                    <button class="btn-primary" onclick="showAnswer()">정답 확인하기</button>
                </div>
            </div>
        </div>
    `;
}

// 정답 보여주기
function showAnswer() {
    const item = idioms[currentStep];
    const answerSection = document.getElementById('answer-section');
    
    // 버튼을 없애고 정답 내용을 부드럽게 추가
    answerSection.innerHTML = `
        <div class="answer-area">
            <div class="hanja-big">${item.hanja}</div>
            <h3 style="font-size: 24px; margin-bottom: 8px;">${item.title}</h3>
            <p class="answer-meaning">${item.meaning}</p>
            <div class="answer-desc">${item.desc}</div>
            <button class="btn-primary" onclick="nextStep()">
                ${currentStep < idioms.length - 1 ? '다음 문제' : '결과 보기'}
            </button>
        </div>
    `;
}

// 다음 단계로 이동
function nextStep() {
    if (currentStep < idioms.length - 1) {
        currentStep++;
        updateProgress();
        renderQuiz();
    } else {
        renderResult();
    }
}

// 진행바 업데이트
function updateProgress() {
    const percent = ((currentStep + 1) / idioms.length) * 100;
    progressBar.style.width = `${percent}%`;
}

// 결과 화면
function renderResult() {
    progressContainer.style.display = 'none';
    mainContent.innerHTML = `
        <div class="home-screen">
            <span class="emoji-icon">🎉</span>
            <h1 class="home-title">모든 퀴즈를<br>완료했어요!</h1>
            <p class="home-desc">앞으로도 한문 공부 열심히 하세요!</p>
            <button class="btn-primary" onclick="location.reload()">다시 하기</button>
        </div>
    `;
}

// 앱 실행
window.onload = renderHome;