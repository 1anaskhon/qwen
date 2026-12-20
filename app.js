class AlgortaApp {
    constructor() {
        this.state = { xp: 0, streak: 0, hearts: 5, currentLessonIndex: 0, lastActiveDate: new Date().toDateString(), darkMode: false };
        this.audioCtx = null;
        this.selectedOptionIndex = null;
        this.init();
    }
    init() { this.loadState(); this.checkStreak(); this.setupTheme(); this.setupAudio(); this.navigate('home'); this.updateHeader(); }
    setupAudio() { window.addEventListener('click', () => { if (!this.audioCtx) { this.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } }, { once: true }); }
    playSound(type) {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain); gain.connect(this.audioCtx.destination);
        if (type === 'success') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, this.audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1046.5, this.audioCtx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.3);
            osc.start(); osc.stop(this.audioCtx.currentTime + 0.3);
        } else {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, this.audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, this.audioCtx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.3);
            osc.start(); osc.stop(this.audioCtx.currentTime + 0.3);
        }
    }
    loadState() { const saved = localStorage.getItem('algora_state'); if (saved) { this.state = { ...this.state, ...JSON.parse(saved) }; } if (this.state.darkMode) { document.documentElement.classList.add('dark'); } }
    saveState() { localStorage.setItem('algora_state', JSON.stringify(this.state)); this.updateHeader(); }
    checkStreak() {
        const today = new Date().toDateString();
        if (this.state.lastActiveDate !== today) {
            const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
            if (this.state.lastActiveDate === yesterday.toDateString()) { this.state.streak += 1; } else { this.state.streak = 1; }
            this.state.lastActiveDate = today; this.saveState();
        }
    }
    updateHeader() { document.getElementById('xp-display').textContent = this.state.xp; document.getElementById('streak-display').textContent = this.state.streak; document.getElementById('hearts-display').textContent = this.state.hearts; }
    setupTheme() { document.getElementById('theme-toggle').addEventListener('click', () => { this.state.darkMode = !this.state.darkMode; document.documentElement.classList.toggle('dark'); this.saveState(); }); }
    navigate(view) {
        const container = document.getElementById('app-container');
        document.querySelectorAll('.nav-btn').forEach(btn => { btn.classList.remove('text-primary'); btn.classList.add('text-gray-400'); });
        if (view === 'home') { document.querySelectorAll('.nav-btn')[0].classList.add('text-primary'); document.querySelectorAll('.nav-btn')[0].classList.remove('text-gray-400'); this.renderHome(container); }
        else if (view === 'profile') { document.querySelectorAll('.nav-btn')[1].classList.add('text-primary'); document.querySelectorAll('.nav-btn')[1].classList.remove('text-gray-400'); this.renderProfile(container); }
        else if (view === 'achievements') { document.querySelectorAll('.nav-btn')[2].classList.add('text-primary'); document.querySelectorAll('.nav-btn')[2].classList.remove('text-gray-400'); this.renderAchievements(container); }
        else if (view === 'lesson') { this.renderLesson(container); }
    }
    getMascotSVG(mood) {
        const moodClass = mood === 'happy' ? 'mascot-happy' : mood === 'sad' ? 'mascot-sad' : '';
        return '<svg class="w-32 h-32 mx-auto mascot-float ' + moodClass + '" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M30 40 Q50 10 70 40" fill="#fff" stroke="#0f172a" stroke-width="2"/><path d="M35 38 Q50 20 65 38" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="2,2"/><circle cx="50" cy="25" r="3" fill="#f59e0b"/><circle cx="50" cy="55" r="22" fill="#334155"/><circle class="mascot-eye" cx="42" cy="52" r="4" fill="#fff"/><circle class="mascot-eye" cx="58" cy="52" r="4" fill="#fff"/><circle cx="43" cy="52" r="1.5" fill="#0f172a"/><circle cx="59" cy="52" r="1.5" fill="#0f172a"/><path d="M45 62 L55 62 L50 70 Z" fill="#f59e0b"/><path d="M42 68 Q50 72 58 68" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M28 72 Q50 95 72 72 L62 58 Q50 68 38 58 Z" fill="#0f172a"/></svg>';
    }
    renderHome(container) {
        let unitsHtml = '';
        const units = [
            { id: 1, title: "Python asoslari", icon: "🐍", color: "bg-green-500" },
            { id: 2, title: "O'zgaruvchilar", icon: "📦", color: "bg-blue-500" },
            { id: 3, title: "Shart operatorlari", icon: "🔀", color: "bg-purple-500" },
            { id: 4, title: "Sikllar", icon: "🔄", color: "bg-orange-500" },
            { id: 5, title: "Ro'yxatlar va Funksiyalar", icon: "📋", color: "bg-pink-500" }
        ];
        units.forEach(u => {
            unitsHtml += '<div class="flex flex-col items-center mb-6 relative"><button onclick="app.startUnit(' + u.id + ')" class="' + u.color + ' w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-lg border-b-4 border-black/20 active:border-b-0 active:translate-y-1 transition-all">' + u.icon + '</button><span class="mt-2 font-bold text-sm text-gray-700 dark:text-gray-300">' + u.title + '</span></div>';
        });
        container.innerHTML = '<div class="text-center mb-6 pop-anim">' + this.getMascotSVG('happy') + '<h1 class="text-2xl font-bold mt-4 text-primary">Xush kelibsiz, Dasturchi!</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Bugun yangi narsalarni o'rganishga tayyormisiz?</p></div><div class="flex flex-col items-center pb-4">' + unitsHtml + '</div>';
    }
    startUnit(unitId) {
        if (this.state.hearts <= 0) { this.showModal('Jonlar tugadi!', 'Qayta urinish uchun jonlaringizni to'ldiring.', '🔴', () => { this.state.hearts = 5; this.saveState(); this.hideModal(); }); return; }
        const firstLessonIndex = LESSONS.findIndex(l => l.unit === unitId);
        if (firstLessonIndex !== -1) { this.state.currentLessonIndex = firstLessonIndex; this.navigate('lesson'); }
    }
    renderLesson(container) {
        const lesson = LESSONS[this.state.currentLessonIndex];
        if (!lesson) { this.showModal('Tabriklaymiz!', 'Siz barcha darslarni tugatdingiz! 🏆', '👑', () => { this.hideModal(); this.navigate('home'); }); return; }
        let optionsHtml = '<div class="grid gap-3 mt-4">';
        lesson.options.forEach((opt, idx) => {
            optionsHtml += '<button onclick="app.selectOption(this, ' + idx + ')" class="option-btn w-full p-4 text-left border-2 border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center gap-3"><span class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-600 flex items-center justify-center font-bold text-sm border-b-2 border-gray-300 dark:border-gray-500">' + String.fromCharCode(65 + idx) + '</span><span class="font-medium">' + opt + '</span></button>';
        });
        optionsHtml += '</div>';
        container.innerHTML = '<div class="max-w-md mx-auto w-full"><div class="flex items-center gap-4 mb-6"><button onclick="app.navigate('home')" class="text-gray-400 hover:text-gray-600">✕</button><div class="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"><div class="h-full bg-warning transition-all duration-500" style="width: ' + ((this.state.currentLessonIndex % 5 + 1) / 5) * 100 + '%"></div></div></div><div class="flex items-start gap-4 mb-6"><div class="w-20 flex-shrink-0" id="mascot-container">' + this.getMascotSVG('neutral') + '</div><div class="bg-white dark:bg-darkcard p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 dark:border-gray-700 relative"><p class="font-medium text-lg">' + lesson.question + '</p></div></div>' + (lesson.code ? '<div class="code-block mb-4 text-sm">' + this.highlightCode(lesson.code) + '</div>' : '') + '<div id="options-container">' + optionsHtml + '</div><div id="feedback-area" class="hidden mt-4 p-4 rounded-xl border-l-4"></div><button id="check-btn" onclick="app.checkAnswer()" class="w-full mt-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-bold text-lg shadow-sm cursor-not-allowed" disabled>Tekshirish</button></div>';
        this.selectedOptionIndex = null;
    }
    highlightCode(code) {
        return code.replace(/(print|if|else|elif|for|while|def|return|True|False)/g, '<span class="code-keyword">$1</span>').replace(/('.*?'|".*?")/g, '<span class="code-string">$1</span>').replace(/
/g, '<br>');
    }
    selectOption(btn, index) {
        document.querySelectorAll('.option-btn').forEach(b => { b.classList.remove('option-selected', 'border-primary'); b.classList.add('border-gray-200', 'dark:border-gray-600'); });
        btn.classList.remove('border-gray-200', 'dark:border-gray-600'); btn.classList.add('option-selected', 'border-primary');
        this.selectedOptionIndex = index;
        const checkBtn = document.getElementById('check-btn');
        checkBtn.disabled = false;
        checkBtn.classList.remove('bg-gray-300', 'text-gray-500', 'cursor-not-allowed');
        checkBtn.classList.add('bg-primary', 'text-white', 'hover:bg-sky-600', 'active:scale-95');
    }
    checkAnswer() {
        const lesson = LESSONS[this.state.currentLessonIndex];
        const feedbackArea = document.getElementById('feedback-area');
        const checkBtn = document.getElementById('check-btn');
        const mascotContainer = document.getElementById('mascot-container');
        if (this.selectedOptionIndex === lesson.correct) {
            this.playSound('success');
            mascotContainer.innerHTML = this.getMascotSVG('happy');
            document.querySelectorAll('.option-btn')[this.selectedOptionIndex].classList.add('option-correct');
            feedbackArea.className = "mt-4 p-4 rounded-xl border-l-4 bg-green-50 dark:bg-green-900/20 border-success text-green-800 dark:text-green-200 pop-anim";
            feedbackArea.innerHTML = '<p class="font-bold">Ajoyib! 🎉</p><p class="text-sm">' + lesson.explanation + '</p>';
            checkBtn.textContent = "Davom etish";
            checkBtn.onclick = () => this.nextLesson();
            this.state.xp += 10; this.saveState();
            checkBtn.classList.remove('bg-primary'); checkBtn.classList.add('bg-success');
        } else {
            this.playSound('error');
            mascotContainer.innerHTML = this.getMascotSVG('sad');
            document.querySelectorAll('.option-btn')[this.selectedOptionIndex].classList.add('option-wrong');
            document.querySelectorAll('.option-btn')[lesson.correct].classList.add('option-correct');
            feedbackArea.className = "mt-4 p-4 rounded-xl border-l-4 bg-red-50 dark:bg-red-900/20 border-danger text-red-800 dark:text-red-200 pop-anim";
            feedbackArea.innerHTML = '<p class="font-bold">Xato ketdi.</p><p class="text-sm">' + lesson.explanation + '</p>';
            this.state.hearts -= 1; this.saveState();
            checkBtn.classList.remove('bg-primary'); checkBtn.classList.add('bg-danger');
            if (this.state.hearts <= 0) { checkBtn.textContent = "Qayta boshlash"; checkBtn.onclick = () => { this.state.hearts = 5; this.saveState(); this.navigate('home'); }; }
            else { checkBtn.textContent = "Davom etish"; checkBtn.onclick = () => this.nextLesson(); }
        }
        feedbackArea.classList.remove('hidden');
    }
    nextLesson() { this.state.currentLessonIndex++; this.navigate('lesson'); }
    showModal(title, message, icon, callback) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;
        document.getElementById('modal-icon').textContent = icon;
        const modal = document.getElementById('modal');
        const content = document.getElementById('modal-content');
        modal.classList.remove('hidden');
        setTimeout(() => { content.classList.remove('scale-95', 'opacity-0'); content.classList.add('scale-100', 'opacity-100'); }, 10);
        const btn = document.getElementById('modal-btn');
        btn.onclick = () => { this.hideModal(); if (callback) callback(); };
    }
    hideModal() {
        const modal = document.getElementById('modal');
        const content = document.getElementById('modal-content');
        content.classList.remove('scale-100', 'opacity-100'); content.classList.add('scale-95', 'opacity-0');
        setTimeout(() => { modal.classList.add('hidden'); }, 300);
    }
    renderProfile(container) {
        container.innerHTML = '<div class="max-w-md mx-auto w-full text-center pop-anim">' + this.getMascotSVG('happy') + '<h2 class="text-2xl font-bold mt-4">Sizning profilingiz</h2><div class="mt-6 grid grid-cols-2 gap-4"><div class="bg-white dark:bg-darkcard p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"><div class="text-3xl mb-2">⭐</div><div class="text-2xl font-bold text-primary">' + this.state.xp + '</div><div class="text-sm text-gray-500">Jami Tajriba</div></div><div class="bg-white dark:bg-darkcard p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"><div class="text-3xl mb-2">🔥</div><div class="text-2xl font-bold text-warning">' + this.state.streak + '</div><div class="text-sm text-gray-500">Kunlik Seriya</div></div></div><button onclick="localStorage.clear(); location.reload();" class="mt-8 w-full py-3 border-2 border-danger text-danger rounded-xl font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition">Barcha ma'lumotlarni tozalash</button></div>';
    }
    renderAchievements(container) {
        container.innerHTML = '<div class="max-w-md mx-auto w-full pop-anim"><h2 class="text-2xl font-bold mb-6 text-center">Yutuqlar</h2><div class="space-y-4"><div class="flex items-center gap-4 bg-white dark:bg-darkcard p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 opacity-50"><div class="text-4xl">🐣</div><div><h3 class="font-bold">Boshlovchi</h3><p class="text-sm text-gray-500">Birinchi darsni tugating</p></div></div><div class="flex items-center gap-4 bg-white dark:bg-darkcard p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 ' + (this.state.xp >= 50 ? '' : 'opacity-50') + '"><div class="text-4xl">🔥</div><div><h3 class="font-bold">Olovli Seriya</h3><p class="text-sm text-gray-500">50 XP to'plang</p></div></div><div class="flex items-center gap-4 bg-white dark:bg-darkcard p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 ' + (this.state.streak >= 3 ? '' : 'opacity-50') + '"><div class="text-4xl">👑</div><div><h3 class="font-bold">Sodiq o'rganuvchi</h3><p class="text-sm text-gray-500">3 kunlik seriya</p></div></div></div></div>';
    }
}
const app = new AlgortaApp();
if ('serviceWorker' in navigator) { window.addEventListener('load', () => { navigator.serviceWorker.register('./service-worker.js').catch(err => console.log('SW xato:', err)); }); }