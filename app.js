// HTML கூறுகளைத் தேர்ந்தெடுத்தல்
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskCategory = document.getElementById('taskCategory');
const taskDeadline = document.getElementById('taskDeadline');
const taskList = document.getElementById('taskList');

// ஆப் லோடானதும் ஏற்கனவே இருக்கும் டாஸ்க்குகளைக் காட்டுதல்
document.addEventListener('DOMContentLoaded', loadTasks);

// ஃபார்ம் சப்மிட் ஆகும் போது நடக்கும் செயல்
taskForm.addEventListener('submit', function(e) {
    e.preventDefault(); // பக்கம் ரீலோட் ஆவதைத் தடுக்க

    const task = {
        id: Date.now(),
        title: taskTitle.value,
        category: taskCategory.value,
        deadline: taskDeadline.value,
        completed: false
    };

    saveTask(task);
    taskForm.reset(); // இன்புட் பாக்ஸ்களை கிளியர் செய்ய
    renderTasks();
});

// டேட்டாவை LocalStorage-ல் சேமிக்க
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// லோக்கல் ஸ்டோரேஜில் இருந்து எடுத்து ஸ்கிரீனில் காட்டுதல்
function renderTasks() {
    taskList.innerHTML = '';
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    if (tasks.length === 0) {
        taskList.innerHTML = `<p class="text-gray-400 text-center text-sm py-4">இப்போதைக்கு எந்த வேலைகளும் இல்லை!</p>`;
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        
        // பிரிவுக்கு ஏற்ற நிறங்களை முடிவு செய்தல்
        let catColor = 'border-blue-500';
        let catName = 'பள்ளி';
        if (task.category === 'Design') { catColor = 'border-pink-500'; catName = 'டிசைன்'; }
        if (task.category === 'Personal') { catColor = 'border-green-500'; catName = 'தனிப்பட்டவை'; }

        // HTML கூறுகளைத் தேர்ந்தெடுத்தல்
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskCategory = document.getElementById('taskCategory');
const taskDeadline = document.getElementById('taskDeadline');
const taskList = document.getElementById('taskList');

// அலாரம் சத்தத்திற்கான ஆடியோ (Mixkit-ல் உள்ள இலவச டிஜிட்டல் அலாரம் சத்தம்)
const alarmSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-500.wav');
alarmSound.loop = false; // சத்தம் தொடர்ந்து கேட்க வேண்டுமானால் true என மாற்றலாம்

// ஆப் லோடானதும் ஏற்கனவே இருக்கும் டாஸ்க்குகளைக் காட்டுதல் மற்றும் அலாரம் செக் செய்யத் தொடங்குதல்
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
    requestNotificationPermission();
    // ஒவ்வொரு 10 வினாடிக்கும் ஒருமுறை பேக்கிரவுண்டில் நேரத்தைச் செக் செய்யும் (Interval)
    setInterval(checkDeadlines, 10000);
});

// நோட்டிபிகேஷன் அனுமதி கேட்டல்
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission();
    }
}

// ஃபார்ம் சப்மிட் ஆகும் போது நடக்கும் செயல்
taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const task = {
        id: Date.now(),
        title: taskTitle.value,
        category: taskCategory.value,
        deadline: taskDeadline.value,
        completed: false,
        alarmTriggered: false // அலாரம் ஒருமுறை அடித்த பின் மீண்டும் அடிக்காமல் இருக்க
    };

    saveTask(task);
    taskForm.reset();
    renderTasks();
});

// டேட்டாவை LocalStorage-ல் சேமிக்க
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// லோக்கல் ஸ்டோரேஜில் இருந்து எடுத்து ஸ்கிரீனில் காட்டுதல்
function renderTasks() {
    taskList.innerHTML = '';
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    if (tasks.length === 0) {
        taskList.innerHTML = `<p class="text-gray-400 text-center text-sm py-4">இப்போதைக்கு எந்த வேலைகளும் இல்லை!</p>`;
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        
        let catColor = 'border-blue-500';
        let catName = 'பள்ளி';
        if (task.category === 'Design') { catColor = 'border-pink-500'; catName = 'டிசைன்'; }
        if (task.category === 'Personal') { catColor = 'border-green-500'; catName = 'தனிப்பட்டவை'; }

        let dateDisplay = task.deadline ? `⏰ ${task.deadline.replace('T', ' ')}` : 'நேரம் குறிப்பிடப்படவில்லை';

        li.className = `task-card flex justify-between items-center bg-gray-50 p-4 border-l-4 ${catColor} rounded-xl shadow-sm`;
        li.innerHTML = `
            <div>
                <h3 class="font-semibold text-gray-800">${task.title}</h3>
                <div class="flex space-x-3 text-xs text-gray-500 mt-1">
                    <span>📂 ${catName}</span>
                    <span>${dateDisplay}</span>
                </div>
            </div>
            <button onclick="deleteTask(${task.id})" class="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg text-xs font-bold transition">
                நீக்கு
            </button>
        `;
        taskList.appendChild(li);
    });
}

// ⏰ நேரத்தைச் சரிபார்த்து அலாரம் அடிக்கும் முக்கிய லாஜிக்
function checkDeadlines() {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const now = new Date();
    
    // தற்போதைய நேரத்தை 'YYYY-MM-DDTHH:MM' வடிவத்திற்கு மாற்றுதல்
    const nowString = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0') + 'T' +
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0');

    let updated = false;

    tasks.forEach(task => {
        // நேரம் வந்துவிட்டதா மற்றும் ஏற்கனவே அலாரம் அடிக்கவில்லையா என்று செக் செய்தல்
        if (task.deadline && task.deadline <= nowString && !task.alarmTriggered) {
            
            // 1. அலாரம் சத்தத்தை இயக்கு
            alarmSound.play().catch(err => console.log("சத்தம் இயக்க பயனரின் கிளிக் தேவைப்படலாம்: ", err));
            
            // 2. போன்/கணினியில் நோட்டிபிகேஷன் காட்டு
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification("⏰ DNP டாஸ்க் அலர்ட்!", {
                    body: `நேரமாகிவிட்டது: ${task.title}`,
                    icon: 'https://cdn-icons-png.flaticon.com/512/906/906334.png'
                });
            } else {
                // நோட்டிபிகேஷன் வேலை செய்யாவிட்டால் அலர்ட் பாக்ஸ் காட்டும்
                alert(`⏰ நேரம் முடிந்தது: ${task.title}`);
            }

            task.alarmTriggered = true;
            updated = true;
        }
    });

    if (updated) {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
}

// டாஸ்க்கை நீக்குதல்
function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}