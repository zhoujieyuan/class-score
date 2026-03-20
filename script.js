// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    renderStudents();
    renderDorms();
    renderCleaning();
});

// 切换标签页
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// 1. 处理个人考核
function renderStudents() {
    // 初始化每个学生的数据
    let stats = lists.students.map(name => ({
        name: name,
        deduction: 0, // 扣分总计
        bonus: 0,     // 加分总计
        total: 0,     // 净得分
        details: []
    }));

    // 遍历记录计算分数
    logs.forEach(log => {
        let student = stats.find(s => s.name === log.target);
        if (student && (log.type === "学科" || log.type === "纪律")) {
            if (log.score < 0) student.deduction += Math.abs(log.score);
            else student.bonus += log.score;
            student.total += log.score;
            student.details.push(`${log.type}: ${log.reason} (${log.score})`);
        }
    });

    // 排序：扣分最多的排前面（deduction 降序）
    // 如果扣分一样，按净得分低的排前面
    stats.sort((a, b) => {
        if (b.deduction !== a.deduction) return b.deduction - a.deduction;
        return a.total - b.total;
    });

    // 只要有扣分或者加分的才显示，或者显示全班
    const tbody = document.getElementById('student-table-body');
    tbody.innerHTML = '';

    stats.forEach((s, index) => {
        // 仅展示有记录的学生，如果想展示全班，去掉下面这个 if
        if (s.deduction === 0 && s.bonus === 0) return; 

        const row = `<tr>
            <td>${index + 1}</td>
            <td>${s.name}</td>
            <td class="score-red">${s.deduction > 0 ? '-' + s.deduction : 0}</td>
            <td class="score-green">${s.bonus > 0 ? '+' + s.bonus : 0}</td>
            <td>${s.total}</td>
            <td style="font-size:0.8rem; color:#666;">${s.details.slice(-3).join('; ')}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

// 2. 处理寝室
function renderDorms() {
    const container = document.getElementById('dorm-container');
    container.innerHTML = '';

    lists.dorms.forEach(dormName => {
        let score = 0;
        let reasons = [];
        
        logs.forEach(log => {
            if (log.target === dormName && log.type === "寝室") {
                score += log.score;
                reasons.push(`${log.reason} (${log.score})`);
            }
        });

        // 排序逻辑可以加，这里按名单顺序展示
        const card = `<div class="card">
            <h3>${dormName}</h3>
            <p>本周得分: <span class="${score < 0 ? 'score-red' : 'score-green'}">${score}</span></p>
            <ul>
                ${reasons.length > 0 ? reasons.map(r => `<li>${r}</li>`).join('') : '<li>暂无扣分</li>'}
            </ul>
        </div>`;
        container.innerHTML += card;
    });
}

// 3. 处理卫生
function renderCleaning() {
    const tbody = document.getElementById('cleaning-table-body');
    tbody.innerHTML = '';

    lists.cleaningGroups.forEach(group => {
        let score = 10; // 假设满分10分
        let details = [];

        logs.forEach(log => {
            if (log.target === group.name && log.type === "卫生") {
                score += log.score;
                details.push(log.reason);
            }
        });

        const row = `<tr>
            <td>${group.name}</td>
            <td style="font-size:0.8rem">${group.members}</td>
            <td style="font-size:0.8rem; color:red">${details.join(', ') || '无'}</td>
            <td style="font-weight:bold">${score}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}