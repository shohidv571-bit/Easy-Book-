const questions = [
    { q: "১) কাজী নজরুল ইসলাম কত খ্রিস্টাব্দে জন্মগ্রহণ করেন?", options: ["১৮৯৯ খ্রিস্টাব্দ", "১৯০০ খ্রিস্টাব্দ", "১৮৯৮ খ্রিস্টাব্দ", "১৮৯৭ খ্রিস্টাব্দ"], ans: "১৮৯৯ খ্রিস্টাব্দ", img: "IMAGES/nazrul_birth.png" },
    { q: "২) কাজী নজরুল ইসলামকে কখন বাংলাদেশে আনা হয়?", options: ["১৯৭১ সাল", "১৯৭২ সাল", "১৯৭৫ সাল", "১৯৮০ সাল"], ans: "১৯৭২ সাল", img: "IMAGES/nazrul_bd.png" },
    { q: "৩) নিচের কোনটি নজরুলের লেখা উপন্যাস?", options: ["অগ্নি-বীণা", "বিষের বাঁশী", "বাঁধন-হারা", "রিক্তের বেদন"], ans: "বাঁধন-হারা", img: "IMAGES/nazrul_books.png" },
    { q: "৪) 'উপেক্ষিত শক্তির উদ্বোধন' নিবন্ধটি নজরুলের কোন গ্রন্থ থেকে নেওয়া?", options: ["বিষের বাঁশী", "যুগ-বাণী", "রিক্তের বেদন", "অগ্নি-বীণা"], ans: "যুগ-বাণী", img: "IMAGES/nazrul_probandha.png" },
    { q: "৫) লেখক 'চান্ডাল' বলতে কাদের বুঝিয়েছেন?", options: ["ধনী সমাজ", "শিক্ষিত সমাজ", "কথিত নিচুতলার মানুষ", "বিদেশী শক্তি"], ans: "কথিত নিচুতলার মানুষ", img: "IMAGES/nazrul_chandal.png" },
    { q: "৬) কাজী নজরুল ইসলামকে কোথায় সমাহিত করা হয়?", options: ["বনানী গোরস্থান", "ঢাকা বিশ্ববিদ্যালয় মসজিদ সংলগ্ন", "মিরপুর বুদ্ধিজীবী", "চুরুলিয়া গ্রাম"], ans: "ঢাকা বিশ্ববিদ্যালয় মসজিদ সংলগ্ন", img: "IMAGES/nazrul_samadhi.png" }
];

let currentQ = 0;
let score = 0;
let wrongQuestions = []; 
let isReviewing = false; 

function startGame() {
    // ওয়েলকাম স্ক্রিন লুকানো এবং কুইজ স্ক্রিন দেখানো
    document.getElementById("welcome-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    
    // ব্যাকগ্রাউন্ড মিউজিক চালু
    document.getElementById("bg-music").play().catch(() => {});
    
    loadQuestion();
}

function loadQuestion() {
    let list = isReviewing ? wrongQuestions : questions;
    const qData = list[currentQ];
    
    const quizBox = document.querySelector(".quiz-box");
    quizBox.innerHTML = `
        <img id="q-image" src="${qData.img}" alt="Question Image" class="question-img">
        <p id="question">${qData.q}</p>
        <div id="options-container"></div>
        <p id="feedback"></p>
    `;

    const container = document.getElementById("options-container");
    qData.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt, list);
        container.appendChild(btn);
    });
}

function checkAnswer(selected, list) {
    const qData = list[currentQ];
    const feedback = document.getElementById("feedback");

    if(selected === qData.ans) {
        score++;
        feedback.innerText = "সঠিক হয়েছে! 🎉";
        feedback.style.color = "green";
        document.getElementById("correct-sound").play().catch(() => {});
    } else {
        if(!isReviewing && !wrongQuestions.includes(qData)) wrongQuestions.push(qData);
        feedback.innerText = "ভুল উত্তর! ❌";
        feedback.style.color = "red";
        document.getElementById("wrong-sound").play().catch(() => {});
    }
    
    currentQ++;
    setTimeout(() => {
        if(currentQ < list.length) {
            updateStats();
            loadQuestion();
        } else {
            showFinalResult();
        }
    }, 1200);
}

function updateStats() {
    document.getElementById("score").innerText = score;
    document.getElementById("level").innerText = isReviewing ? "Review" : Math.floor(currentQ / 2) + 1;
}

function showFinalResult() {
    const quizBox = document.querySelector(".quiz-box");
    let resultHTML = `
        <h2>গেম শেষ!</h2>
        <p>তোমার স্কোর: ${score} / ${isReviewing ? wrongQuestions.length : questions.length}</p>
    `;
    
    if(!isReviewing && wrongQuestions.length > 0) {
        resultHTML += `<button id="start-btn" onclick="startReview()">ভুলগুলো আবার খেলো 🔄</button>`;
    }
    
    resultHTML += `<br><button id="start-btn" style="background:#ccd5ae; color:#333;" onclick="location.reload()">প্রথম থেকে শুরু করো 🏠</button>`;
    quizBox.innerHTML = resultHTML;
}

function startReview() {
    isReviewing = true;
    currentQ = 0;
    score = 0;
    loadQuestion();
}