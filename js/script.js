// --- 数据配置 ---

// 符号映射
const SYMBOLS = { E: '☉', I: '◌', S: '⟁', N: '≈', T: '⊕', F: '♡', J: '⟡', P: '∿' };

// 题目数据
const questions = [
    // D1: 社交取向 (Q1-Q5)
    {
        id: 1, dim: 'D1', text: "火星演唱会开场前 1 小时，你更倾向于？",
        opts: [
            { t: "A 主动找火姐搭话", dir: "E", val: 1 },
            { t: "B 安静听歌等待", dir: "I", val: 1 },
            { t: "C 偶尔交流观察", dir: "I", val: 0.5 },
            { t: "D 整理物品记录", dir: "I", val: 0.5 }
        ]
    },
    {
        id: 2, dim: 'D1', text: "线下路演合唱活动，你会？",
        opts: [
            { t: "A 主动报名参与", dir: "E", val: 1 },
            { t: "B 台下应援", dir: "I", val: 1 },
            { t: "C 有熟人再上", dir: "I", val: 0.5 },
            { t: "D 先观望", dir: "I", val: 0.5 }
        ]
    },
    {
        id: 3, dim: 'D1', text: "花花发新动态时，你会？",
        opts: [
            { t: "A 立刻互动转发", dir: "E", val: 1 },
            { t: "B 默默点赞收藏", dir: "I", val: 1 },
            { t: "C 简短留言", dir: "I", val: 0.5 },
            { t: "D 截图分享给熟人", dir: "I", val: 0.5 }
        ]
    },
    {
        id: 4, dim: 'D1', text: "火姐聚会时，你通常？",
        opts: [
            { t: "A 活跃气氛", dir: "E", val: 1 },
            { t: "B 听别人聊", dir: "I", val: 1 },
            { t: "C 小范围交流", dir: "I", val: 0.5 },
            { t: "D 记录现场", dir: "I", val: 0.5 }
        ]
    },
    {
        id: 5, dim: 'D1', text: "新粉加入群，你会？",
        opts: [
            { t: "A 主动欢迎", dir: "E", val: 1 },
            { t: "B 默默关注", dir: "I", val: 1 },
            { t: "C 视情况回应", dir: "I", val: 0.5 },
            { t: "D 不主动参与", dir: "I", val: 0.5 }
        ]
    },
    // D2: 感知方式 (Q6-Q10)
    {
        id: 6, dim: 'D2', text: "听《好想爱这个世界啊》，你更关注？",
        opts: [
            { t: "A 歌词细节", dir: "S", val: 1 },
            { t: "B 治愈意义", dir: "N", val: 1 },
            { t: "C 旋律变化", dir: "S", val: 0.5 },
            { t: "D 演唱技巧", dir: "N", val: 0.5 }
        ]
    },
    {
        id: 7, dim: 'D2', text: "最难忘的演唱会记忆是？",
        opts: [
            { t: "A 具体画面", dir: "S", val: 1 },
            { t: "B 整体氛围", dir: "N", val: 1 },
            { t: "C 即兴互动", dir: "S", val: 0.5 },
            { t: "D 散场余温", dir: "N", val: 0.5 }
        ]
    },
    {
        id: 8, dim: 'D2', text: "对“白菜牛排理论”的理解？",
        opts: [
            { t: "A 具体含义", dir: "S", val: 1 },
            { t: "B 人生态度", dir: "N", val: 1 },
            { t: "C 个人信条", dir: "S", val: 0.5 },
            { t: "D 查资料来源", dir: "N", val: 0.5 }
        ]
    },
    {
        id: 9, dim: 'D2', text: "看演唱会前，你会？",
        opts: [
            { t: "A 精细规划", dir: "S", val: 1 },
            { t: "B 想象体验", dir: "N", val: 1 },
            { t: "C 简单清单", dir: "S", val: 0.5 },
            { t: "D 问他人经验", dir: "N", val: 0.5 }
        ]
    },
    {
        id: 10, dim: 'D2', text: "看舞台时你更容易？",
        opts: [
            { t: "A 记住细节", dir: "S", val: 1 },
            { t: "B 感受意境", dir: "N", val: 1 },
            { t: "C 注意节奏", dir: "S", val: 0.5 },
            { t: "D 分析表现", dir: "N", val: 0.5 }
        ]
    },
    // D3: 决策方式 (Q11-Q15)
    {
        id: 11, dim: 'D3', text: "被误解花花音乐时，你会？",
        opts: [
            { t: "A 理性科普", dir: "T", val: 1 },
            { t: "B 情绪反驳", dir: "F", val: 1 },
            { t: "C 理解后回应", dir: "T", val: 0.5 },
            { t: "D 选择忽略", dir: "F", val: 0.5 }
        ]
    },
    {
        id: 12, dim: 'D3', text: "没抢到票时，你会？",
        opts: [
            { t: "A 冷静分析", dir: "T", val: 1 },
            { t: "B 情绪低落", dir: "F", val: 1 },
            { t: "C 找人吐槽", dir: "T", val: 0.5 },
            { t: "D 接受现实", dir: "F", val: 0.5 }
        ]
    },
    {
        id: 13, dim: 'D3', text: "听到成长歌词时？",
        opts: [
            { t: "A 分析含义", dir: "T", val: 1 },
            { t: "B 强烈共情", dir: "F", val: 1 },
            { t: "C 收藏回味", dir: "T", val: 0.5 },
            { t: "D 分享讨论", dir: "F", val: 0.5 }
        ]
    },
    {
        id: 14, dim: 'D3', text: "群内分歧时？",
        opts: [
            { t: "A 提方案", dir: "T", val: 1 },
            { t: "B 安抚情绪", dir: "F", val: 1 },
            { t: "C 听后表达", dir: "T", val: 0.5 },
            { t: "D 不参与", dir: "F", val: 0.5 }
        ]
    },
    {
        id: 15, dim: 'D3', text: "公益活动邀约？",
        opts: [
            { t: "A 主动组织", dir: "T", val: 1 },
            { t: "B 默默支持", dir: "F", val: 1 },
            { t: "C 了解后决定", dir: "T", val: 0.5 },
            { t: "D 与人合捐", dir: "F", val: 0.5 }
        ]
    },
    // D4: 行为模式 (Q16-Q20)
    {
        id: 16, dim: 'D4', text: "演唱会散场你会？",
        opts: [
            { t: "A 按计划离开", dir: "J", val: 1 },
            { t: "B 随缘聊天", dir: "P", val: 1 },
            { t: "C 拍照再走", dir: "J", val: 0.5 },
            { t: "D 观察人流", dir: "P", val: 0.5 }
        ]
    },
    {
        id: 17, dim: 'D4', text: "新专辑发布时？",
        opts: [
            { t: "A 当天完整听", dir: "J", val: 1 },
            { t: "B 有空再听", dir: "P", val: 1 },
            { t: "C 先听主打", dir: "J", val: 0.5 },
            { t: "D 等推荐", dir: "P", val: 0.5 }
        ]
    },
    {
        id: 18, dim: 'D4', text: "打卡花花足迹？",
        opts: [
            { t: "A 做好攻略", dir: "J", val: 1 },
            { t: "B 灵活调整", dir: "P", val: 1 },
            { t: "C 只选重点", dir: "J", val: 0.5 },
            { t: "D 跟团", dir: "P", val: 0.5 }
        ]
    },
    {
        id: 19, dim: 'D4', text: "听《向阳而生》时？",
        opts: [
            { t: "A 想起现场", dir: "J", val: 1 },
            { t: "B 想起自己", dir: "P", val: 1 },
            { t: "C 感受力量", dir: "J", val: 0.5 },
            { t: "D 注意舞台", dir: "P", val: 0.5 }
        ]
    },
    {
        id: 20, dim: 'D4', text: "若有互动机会你会说？",
        opts: [
            { t: "A 热情表达", dir: "J", val: 1 },
            { t: "B 温柔祝福", dir: "P", val: 1 },
            { t: "C 理性交流", dir: "J", val: 0.5 },
            { t: "D 简单请求", dir: "P", val: 0.5 }
        ]
    }
];

// 结果映射
const results = {
    "INFP": { name: "火星拾光者", core: "在红海里听懂他的沉默", words: "柔软而坚定的守护者。" },
    "ISFJ": { name: "火星守梦人", core: "维护每一份微小的温暖", words: "秩序与温柔并存。" },
    "ENFP": { name: "火星甜焰星", core: "燃烧自己照亮彼此", words: "永远热泪盈眶。" },
    "ESFJ": { name: "火星暖融星", core: "连接每一颗孤单星球", words: "给予即是获得。" },
    "INTP": { name: "火星解构者", core: "透过现象洞察音乐本质", words: "清醒的狂热者。" },
    "INTJ": { name: "火星创世者", core: "构建宏大的内心宇宙", words: "预见未来的回响。" },
    "ENTP": { name: "火星玩趣星", core: "在音符中寻找无限可能", words: "不被定义的自由。" },
    "ENTJ": { name: "火星领航星", core: "引领方向的绝对力量", words: "为了极致而生。" },
    "ISTJ": { name: "火星执炬者", core: "沉默中坚守誓言", words: "时间会证明一切。" },
    "ISFP": { name: "火星织海者", core: "编织细腻的情感波纹", words: "感知万物的呼吸。" },
    "ESTP": { name: "火星擎旗者", core: "冲在最前方的行动派", words: "此刻即是永恒。" },
    "ESFP": { name: "火星燃动星", core: "点燃全场的热情花火", words: "生而为舞台。" },
    "INFJ": { name: "火星拾焰者", core: "洞悉灵魂深处的共鸣", words: "孤独是高级的陪伴。" },
    "ISTP": { name: "火星独行者", core: "冷静的技术流", words: "用行动打破常规。" },
    "ESTJ": { name: "火星秩序官", core: "高效的组织管理者", words: "构建完美结构。" },
    "ENFJ": { name: "火星向阳星", core: "温暖众人的光源", words: "爱是唯一的答案。" },
    "HIDDEN": { name: "火星共生体", core: "红海的终极回响", words: "你即是火星本身。" }
};

// --- 逻辑状态 ---
let currentQIndex = 0;
let scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
const totalQ = questions.length;

// --- 核心函数 ---

function goToPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function startQuiz() {
    currentQIndex = 0;
    scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
    renderQuestion();
    goToPage('page-question');
}

function renderQuestion() {
    const q = questions[currentQIndex];
    
    // Update Text
    document.getElementById('q-meta').innerText = `Q${q.id} | ${getDimName(q.dim)}`;
    document.getElementById('q-text').innerText = q.text;
    
    // Update Progress
    const pct = ((currentQIndex) / totalQ) * 100;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // Render Options
    const box = document.getElementById('options-box');
    box.innerHTML = '';
    q.opts.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.t;
        // Animation delay
        btn.style.animation = `fadeIn 0.5s ease ${idx * 0.1}s forwards`;
        btn.style.opacity = '0'; // Initial state for animation
        
        btn.onclick = () => handleOptionClick(opt);
        box.appendChild(btn);
    });
}

function getDimName(dim) {
    const map = { 'D1': '社交取向', 'D2': '感知方式', 'D3': '决策方式', 'D4': '行为模式' };
    return map[dim] || dim;
}

function handleOptionClick(opt) {
    // Add Score
    scores[opt.dir] += opt.val;

    // Next Question
    if (currentQIndex < totalQ - 1) {
        currentQIndex++;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    goToPage('page-loading');
    
    // 模拟计算延迟
    const msgs = ["正在解析你的火星频率...", "红海数据同步中...", "火星人格生成中..."];
    let step = 0;
    const msgEl = document.getElementById('loading-msg');
    
    const interval = setInterval(() => {
        step++;
        if (step < msgs.length) {
            msgEl.innerText = msgs[step];
        } else {
            clearInterval(interval);
            calculateResult();
        }
    }, 800);
}

function calculateResult() {
    // 判定逻辑
    let d1 = scores.E >= 2.5 ? 'E' : 'I';
    let d2 = scores.S >= 2.5 ? 'S' : 'N';
    let d3 = scores.T >= 2.5 ? 'T' : 'F';
    let d4 = scores.J >= 2.5 ? 'J' : 'P';

    // 隐藏人格判定
    const diff1 = Math.abs(scores.E - scores.I);
    const diff2 = Math.abs(scores.S - scores.N);
    const diff3 = Math.abs(scores.T - scores.F);
    const diff4 = Math.abs(scores.J - scores.P);

    let finalType = d1 + d2 + d3 + d4;
    let isHidden = false;

    if (diff1 <= 0.5 && diff2 <= 0.5 && diff3 <= 0.5 && diff4 <= 0.5) {
        isHidden = true;
        finalType = "HIDDEN";
    }

    renderResult(finalType);
}

function renderResult(type) {
    const data = results[type] || results["INFP"]; // Fallback
    
    document.getElementById('res-type').innerText = type === "HIDDEN" ? "???" : type;
    document.getElementById('res-name').innerText = data.name;
    document.getElementById('res-desc').innerText = `"${data.core}"`;
    document.getElementById('res-core').innerText = data.core;
    document.getElementById('res-words').innerText = data.words;

    // Update Image
    const imgEl = document.getElementById('res-img');
    let imgName = type.toLowerCase();
    if (type === "HIDDEN") {
        imgName = "logo"; 
    }
    imgEl.src = `resources/${imgName}.png`;

    // Generate Symbols String
    let symStr = "";
    if (type === "HIDDEN") {
        symStr = "∞ ♾ ∅ ∇"; // Special symbols
    } else {
        const chars = type.split('');
        symStr = `${SYMBOLS[chars[0]]} ${SYMBOLS[chars[1]]} ${SYMBOLS[chars[2]]} ${SYMBOLS[chars[3]]}`;
    }
    document.getElementById('res-symbols').innerText = symStr;

    goToPage('page-result');
}

// --- Music Control ---
function toggleMusic() {
    const bgm = document.getElementById('bgm');
    const btn = document.getElementById('music-btn');
    
    if (bgm.paused) {
        bgm.play().catch(e => console.error("Playback failed", e));
        btn.classList.remove('muted');
    } else {
        bgm.pause();
        btn.classList.add('muted');
    }
}

// Auto-play on first interaction
document.addEventListener('click', function initAudio() {
    const bgm = document.getElementById('bgm');
    if (bgm && bgm.paused) {
        bgm.play().then(() => {
            const btn = document.getElementById('music-btn');
            if(btn) btn.classList.remove('muted');
        }).catch(() => {
            // Autoplay prevented
        });
    }
    document.removeEventListener('click', initAudio);
}, { once: true });

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Buttons
    const musicBtn = document.getElementById('music-btn');
    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);

    const btnStartIntro = document.getElementById('btn-start-intro');
    if (btnStartIntro) btnStartIntro.addEventListener('click', () => goToPage('page-intro'));

    const btnStartQuiz = document.getElementById('btn-start-quiz');
    if (btnStartQuiz) btnStartQuiz.addEventListener('click', startQuiz);

    const btnSavePoster = document.getElementById('btn-save-poster');
    if (btnSavePoster) btnSavePoster.addEventListener('click', () => alert('已生成海报 (模拟)'));

    const btnRetry = document.getElementById('btn-retry');
    if (btnRetry) btnRetry.addEventListener('click', () => location.reload());

    // Result Image Load Handler
    const resImg = document.getElementById('res-img');
    if (resImg) {
        resImg.onload = function() {
            this.style.display = 'block';
        };
    }
});
