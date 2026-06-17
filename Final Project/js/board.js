document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // 1. 기본 세팅
    // =========================
    const myTeam =
        localStorage.getItem("recommendTeam") || "서울 SK";

    const teamTitle = document.getElementById("teamTitle");
    const chatArea = document.getElementById("chatArea");
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messageInput");

    if (teamTitle) {
        teamTitle.textContent = myTeam + " Community";
    }

    // =========================
    // 2. 팀 데이터
    // =========================
    const comments = {
        "서울 SK": [
            ["SK팬", "오늘 경기 진짜 재밌다🔥"],
            ["농구덕후", "우승 가자"],
            ["직관러", "오늘 직관 다녀왔어요"],
            ["SK사랑", "MVP 누구 같음?"],
            ["응원러", "끝까지 가보자"]
        ],

        "창원 LG": [
            ["LG팬", "오늘 수비 미쳤다"],
            ["엘지사랑", "LG 화이팅"],
            ["농친자", "이번 시즌 기대됨"],
            ["응원단", "오늘 분위기 좋다"]
        ],

        "수원 KT": [
            ["KT팬", "3점슛 장난 아니다"],
            ["농구팬", "KT 우승 가능?"],
            ["응원러", "오늘 공격 좋다"]
        ]
    };

    const list = comments[myTeam] || [
        ["assist", "즐거운 응원 되세요!"],
        ["농구팬", "오늘도 화이팅!"]
    ];

    // =========================
    // 3. 채팅 생성 (삭제 없음 + 애니메이션 방식)
    // =========================
    function createBubble(name, message) {

        const bubble = document.createElement("div");
        bubble.className = "chat-bubble";

        bubble.innerHTML = `
            <span class="chat-name">${name}</span>
            ${message}
        `;

        // 자연스럽게 퍼지게
        bubble.style.left = Math.random() * 85 + "%";
        bubble.style.bottom = "0px";

        chatArea.appendChild(bubble);
    }

    // =========================
    // 4. shuffle 방식 (중복 최소화)
    // =========================
    let shuffled = [];
    let index = 0;

    function shuffleList() {
        shuffled = [...list].sort(() => Math.random() - 0.5);
        index = 0;
    }

    shuffleList();

    function randomBubble() {

        if (index >= shuffled.length) {
            shuffleList();
        }

        const item = shuffled[index];
        index++;

        createBubble(item[0], item[1]);
    }

    // =========================
    // 5. 초기 생성
    // =========================
    for (let i = 0; i < 4; i++) {
        setTimeout(randomBubble, i * 700);
    }

    // =========================
    // 6. 계속 생성 (속도 자연스럽게)
    // =========================
    setInterval(randomBubble, 3500);

    // =========================
    // 7. 사용자 입력
    // =========================
    function sendMessage() {

        const text = input.value.trim();
        if (!text) return;

        createBubble("나", text);
        input.value = "";
    }

    sendBtn.addEventListener("click", sendMessage);

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });

});