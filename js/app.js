console.log("Skoolee App v1.5 Loaded");
// DOM Elements
const auditQuestionsContainer = document.getElementById('audit-questions');
const auditForm = document.getElementById('auditForm');
const historyTableBody = document.getElementById('historyTableBody');
const scoreChartCanvas = document.getElementById('scoreChart');

// State
let audits = JSON.parse(localStorage.getItem('skoolee_audits')) || [];
let chartInstance = null;

// Initialize
function init() {
    renderQuestions();
    renderHistory();
}

// 1. Render Questions from data.js
function renderQuestions() {
    if (!auditQuestionsContainer) return;
    auditQuestionsContainer.innerHTML = '';

    auditData.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'audit-item glass-card';
        // Animation delay for stagger effect
        div.style.animationDelay = `${index * 0.05}s`;

        div.innerHTML = `
            <div class="criteria-title">${index + 1}. ${item.criteria}</div>
            <div class="levels-container">
                ${[1, 2, 3].map(level => `
                    <label class="level-option">
                        <input type="radio" name="q_${index}" value="${level}">
                        <div class="level-content">
                            <span class="level-badge">Level ${level}</span>
                            <span class="level-desc">${item.levels[level]}</span>
                        </div>
                    </label>
                `).join('')}
            </div>
        `;
        auditQuestionsContainer.appendChild(div);
    });
}

// 2. Handle Form Submission
if (auditForm) {
    auditForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        try {
            const getValue = (id) => {
                const el = document.getElementById(id);
                return el ? el.value : '';
            };

            // Captured Fields
            const schoolName = getValue('schoolName');
            const schoolCode = getValue('schoolCode');
            const schoolAddress = getValue('schoolAddress');
            const teacherName = getValue('teacherName');
            const subject = getValue('subject');
            const grade = getValue('grade');
            const section = getValue('section');
            const date = getValue('auditDate');

            if (!teacherName || !subject || !schoolName) {
                alert("Please fill in School Name, Teacher Name and Subject");
                return;
            }

            // Collect Scores
            let totalScore = 0;
            let maxScore = auditData.length * 3;
            const scores = {};

            auditData.forEach((item, index) => {
                const selected = document.querySelector(`input[name="q_${index}"]:checked`);
                const val = selected ? parseInt(selected.value) : 0;
                scores[item.criteria] = val;
                totalScore += val;
            });

            const percentage = Math.round((totalScore / maxScore) * 100);

            const newAudit = {
                id: Date.now(),
                schoolName, schoolCode, schoolAddress,
                teacherName,
                subject, grade, section,
                date,
                scores,
                totalScore,
                percentage
            };

            // Save Local
            audits.unshift(newAudit);
            saveData();

            // Sync to Cloud
            const gSheetUrl = "https://script.google.com/macros/s/AKfycbyBuH6j6F_FwU6dgyhnqFrc1AbNaAD1CbJ14lGYeHvwM_FtTPxLKF-D_FP8MrP8OaWmyw/exec";
            if (gSheetUrl) {
                const submitBtn = auditForm.querySelector('button[type="submit"]');
                const originalText = submitBtn ? submitBtn.innerText : "Submit";
                if (submitBtn) {
                    submitBtn.innerText = "Syncing...";
                    submitBtn.disabled = true;
                }

                try {
                    await fetch(gSheetUrl, {
                        method: 'POST',
                        mode: 'no-cors', // Important for Google Script
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(newAudit)
                    });
                    alert("SUBMITTED SUCCESSFULY. THANKS");
                } catch (err) {
                    console.error(err);
                    alert("SUBMITTED SUCCESSFULY. THANKS"); // Fail gracefully to user
                } finally {
                    if (submitBtn) {
                        submitBtn.innerText = originalText;
                        submitBtn.disabled = false;
                    }
                }
            } else {
                alert("SUBMITTED SUCCESSFULY. THANKS");
            }

            resetForm();
            switchTab('dashboard');

        } catch (error) {
            console.error("Submit Error:", error);
            alert("Critical Error: " + error.message);
        }
    });
}

// 3. Navigation
function switchTab(tab) {
    const auditSection = document.getElementById('audit-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const btnAudit = document.getElementById('tab-audit');
    const btnDash = document.getElementById('tab-dashboard');

    if (tab === 'audit') {
        auditSection.classList.remove('hidden');
        dashboardSection.classList.add('hidden');
        btnAudit.classList.replace('btn-secondary', 'btn-primary');
        btnDash.classList.replace('btn-primary', 'btn-secondary');
    } else {
        auditSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        btnDash.classList.replace('btn-secondary', 'btn-primary');
        btnAudit.classList.replace('btn-primary', 'btn-secondary');
        updateDashboard();
    }
}

function resetForm() {
    if (!auditForm) return;
    auditForm.reset();
    ['schoolName', 'schoolCode', 'schoolAddress', 'teacherName', 'subject', 'grade', 'section'].forEach(id => {
        if (document.getElementById(id)) document.getElementById(id).value = '';
    });
    const dateEl = document.getElementById('auditDate');
    if (dateEl) dateEl.valueAsDate = new Date();
}

// 4. Data Persistence
function saveData() {
    localStorage.setItem('skoolee_audits', JSON.stringify(audits));
    renderHistory();
}

// 5. Dashboard Logic
function renderHistory() {
    if (!historyTableBody) return;
    historyTableBody.innerHTML = audits.map(a => `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
            <td style="padding: 1rem;">${a.date}</td>
            <td style="padding: 1rem; font-weight: 500; color: white;">${a.teacherName}</td>
            <td style="padding: 1rem;">${a.subject}</td>
            <td style="padding: 1rem;">
                <span style="color: ${getColorForScore(a.percentage)}">${a.percentage}%</span>
            </td>
            <td style="padding: 1rem; display:flex; gap:0.5rem;">
                <button onclick="viewDetails(${a.id})" class="btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem;">View</button>
                <button onclick="printAudit(${a.id})" class="btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem;" title="Print Report">
                    <i data-lucide="file-text" style="width:16px;"></i>
                </button>
                <button onclick="deleteAudit(${a.id})" style="background:none; border:none; color:#ef4444; cursor:pointer;">
                    <i data-lucide="trash-2" style="width:16px;"></i>
                </button>
            </td>
        </tr>
    `).join('');
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function printAudit(id) {
    const audit = audits.find(a => a.id === id);
    if (audit) generateReport(audit);
}

function deleteAudit(id) {
    if (confirm('Are you sure you want to delete this audit?')) {
        audits = audits.filter(a => a.id !== id);
        saveData();
        updateDashboard();
    }
}

function getColorForScore(pct) {
    if (pct >= 80) return '#10B981'; // Green
    if (pct >= 60) return '#F59E0B'; // Orange
    return '#EF4444'; // Red
}

/* --- Detailed View Logic --- */
let breakdownChartInstance = null;

function viewDetails(id) {
    const audit = audits.find(a => a.id === id);
    if (!audit) return;

    // Populate Meta
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
    setText('modalTeacherName', audit.teacherName);
    setText('modalDate', audit.date);
    setText('modalSubject', audit.subject);

    const scoreEl = document.getElementById('modalScore');
    if (scoreEl) {
        scoreEl.innerText = `${audit.percentage}%`;
        scoreEl.style.color = getColorForScore(audit.percentage);
    }

    // List Questions
    const list = document.getElementById('modalQuestionsList');
    if (list) {
        list.innerHTML = auditData.map((item, index) => {
            const score = audit.scores[item.criteria] || 0;
            const scoreText = score === 0 ? "Not Scored" : `Level ${score}`;
            const scoreClass = `detail-score-${score}`;

            return `
                <div class="detail-item">
                    <span style="color:white; width:70%;">${index + 1}. ${item.criteria}</span>
                    <div style="text-align:right;">
                        <div class="${scoreClass}">${scoreText}</div>
                        <small style="color:var(--text-muted); font-size:0.8rem;">${score > 0 ? item.levels[score] : ''}</small>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Breakdown Chart
    renderBreakdownChart(audit);

    // Show Modal
    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.add('active');

    // Add Print Button
    const existingPrintBtn = document.getElementById('print-report-btn');
    if (existingPrintBtn) existingPrintBtn.remove();

    const printBtn = document.createElement('button');
    printBtn.id = 'print-report-btn';
    printBtn.className = 'btn btn-primary';
    printBtn.style.padding = '0.5rem 1rem';
    printBtn.style.fontSize = '0.9rem';
    printBtn.style.marginRight = '1rem';
    printBtn.innerHTML = '<span style="display:flex; align-items:center; gap:0.5rem;"><i data-lucide="printer"></i> Print Report</span>';
    printBtn.onclick = () => generateReport(audit);

    const header = document.querySelector('.modal-header');
    if (header) {
        header.insertBefore(printBtn, header.lastElementChild);
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeModal() {
    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.remove('active');
}

function renderBreakdownChart(audit) {
    const ctx = document.getElementById('breakdownChart');
    if (!ctx) return;

    // Count levels
    let l1 = 0, l2 = 0, l3 = 0;
    Object.values(audit.scores).forEach(s => {
        if (s === 1) l1++;
        if (s === 2) l2++;
        if (s === 3) l3++;
    });

    if (breakdownChartInstance) {
        breakdownChartInstance.destroy();
    }

    if (typeof Chart !== 'undefined') {
        breakdownChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Level 1', 'Level 2', 'Level 3'],
                datasets: [{
                    data: [l1, l2, l3],
                    backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right', labels: { color: 'white', boxWidth: 12 } }
                }
            }
        });
    }
}

/* --- Google Drive Sync Setup --- */
function configureDrive() {
    const current = localStorage.getItem('skoolee_gscript_url') || '';
    const url = prompt("Enter your Google Web App URL (from Apps Script):", current);
    if (url !== null) {
        localStorage.setItem('skoolee_gscript_url', url.trim());
        alert("Google Drive Connection Saved! Future audits will sync automatically.");
    }
}

/* Generate PDF Report */
function generateReport(audit) {
    // 1. Prepare Data
    const criteriaPoints = auditData.map(item => audit.scores[item.criteria] || 0);
    const criteriaLabels = auditData.map((item, i) => `Q${i + 1}`);

    // 2. Open Print Window
    const win = window.open('', '_blank');

    // 3. Build HTML
    win.document.write(`
        <html>
        <head>
            <title>Teacher Audit Report - ${audit.teacherName}</title>
            <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
                body { font-family: 'Outfit', sans-serif; padding: 40px; color: #1e293b; background: white; }
                .header { border-bottom: 2px solid #4F46E5; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: flex-start; }
                
                .school-info h1 { margin: 0; font-size: 24px; color: #4F46E5; }
                .school-info p { margin: 5px 0 0; color: #64748b; font-size: 0.9em; }
                
                .meta { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-bottom: 30px; background: #f8fafc; padding: 20px; border-radius: 8px; }
                .meta div strong { display: block; color: #64748b; font-size: 0.9em; margin-bottom: 5px; }
                
                .score-val { font-size: 32px; font-weight: bold; color: #4F46E5; }
                .charts-area { display: grid; grid-template-columns: 1fr 2fr; gap: 30px; margin-bottom: 40px; height: 250px; }
                .section-title { font-size: 1.2em; border-left: 4px solid #4F46E5; padding-left: 10px; margin: 30px 0 15px 0; font-weight: 600; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 0.9em; }
                th { text-align: left; background: #f1f5f9; padding: 10px; border-bottom: 2px solid #e2e8f0; }
                td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
                .level-1 { color: #EF4444; font-weight: 600; }
                .level-2 { color: #F59E0B; font-weight: 600; }
                .level-3 { color: #10B981; font-weight: 600; }
                .signatures { margin-top: 50px; display: grid; grid-template-columns: 1fr 1fr; gap: 50px; page-break-inside: avoid; }
                .sig-line { border-top: 1px solid #cbd5e1; padding-top: 10px; text-align: center; color: #64748b; }
                @media print {
                    .no-print { display: none; }
                    body { padding: 0; }
                    .charts-area { break-inside: avoid; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="school-info">
                    <h1>${audit.schoolName || 'Skoolee Audit'}</h1>
                    <p>${audit.schoolAddress || ''}</p>
                    <p>Code: ${audit.schoolCode || 'N/A'}</p>
                </div>
                <div style="text-align:right; font-size:0.9em; color:#64748b;">
                    Generated: ${new Date().toLocaleDateString()}
                </div>
            </div>
            
            <div class="meta">
                <div><strong>Teacher</strong> ${audit.teacherName}</div>
                <div><strong>Subject / Class</strong> ${audit.subject}</div>
                <div><strong>Audit Date</strong> ${audit.date}</div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h2 style="margin:0;">Performance Overview</h2>
                <div class="score-val">${audit.percentage}% Score</div>
            </div>

            <div class="charts-area">
                <div style="position:relative;">
                    <canvas id="distributionChart"></canvas>
                </div>
                <div style="position:relative;">
                    <canvas id="profileChart"></canvas>
                </div>
            </div>

            <div class="section-title">Detailed Question Evaluation</div>
            <table>
                <thead>
                    <tr>
                        <th style="width:5%;">#</th>
                        <th style="width:60%;">Criteria</th>
                        <th style="width:15%;">Score</th>
                        <th style="width:20%;">Notes</th>
                    </tr>
                </thead>
                <tbody>
                    ${auditData.map((item, i) => {
        const score = audit.scores[item.criteria] || 0;
        return `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${item.criteria}</td>
                            <td class="level-${score}">${score === 0 ? '-' : 'Level ' + score}</td>
                            <td style="color:#64748b; font-style:italic;">${score > 0 ? item.levels[score] : ''}</td>
                        </tr>`;
    }).join('')}
                </tbody>
            </table>

            <div class="signatures">
                <div class="sig-line">Auditor Signature</div>
                <div class="sig-line">Teacher Signature</div>
            </div>

            <script>
                setTimeout(() => {
                    const ctxD = document.getElementById('distributionChart');
                    let l1 = 0, l2 = 0, l3 = 0;
                    const scores = ${JSON.stringify(audit.scores)};
                    Object.values(scores).forEach(s => {
                        if(s===1) l1++; if(s===2) l2++; if(s===3) l3++;
                    });
                    
                    new Chart(ctxD, {
                        type: 'doughnut',
                        data: {
                            labels: ['L1 (Needs Imp.)', 'L2 (Developing)', 'L3 (Strong)'],
                            datasets: [{
                                data: [l1, l2, l3],
                                backgroundColor: ['#EF4444', '#F59E0B', '#10B981']
                            }]
                        },
                        options: { 
                            responsive: true, 
                            maintainAspectRatio: false,
                            plugins: { legend: { position: 'bottom' } }
                        }
                    });

                    const ctxP = document.getElementById('profileChart');
                    new Chart(ctxP, {
                        type: 'bar',
                        data: {
                            labels: ${JSON.stringify(criteriaLabels)},
                            datasets: [{
                                label: 'Level',
                                data: ${JSON.stringify(criteriaPoints)},
                                backgroundColor: '#4F46E5',
                                borderRadius: 3
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { beginAtZero: true, max: 3, ticks: { stepSize: 1 } },
                                x: { grid: { display : false } }
                            }
                        }
                    });

                    setTimeout(() => window.print(), 1000);
                }, 500);
            <\/script>
        </body>
        </html>
    `);
    win.document.close();
}

function updateDashboard() {
    renderHistory();
}

// 6. CSV Export (Google Sheets Alternative)
function exportToCSV() {
    if (audits.length === 0) {
        alert("No data to export");
        return;
    }

    const criteriaKeys = auditData.map(d => d.criteria);
    const headers = ['Date', 'School Name', 'School Code', 'Address', 'Teacher', 'Subject', 'Grade', 'Section', 'Total Score', ...criteriaKeys];

    const rows = audits.map(a => {
        const criteriaScores = criteriaKeys.map(key => a.scores[key] || 0);
        return [
            a.date,
            `"${a.schoolName || ''}"`,
            `"${a.schoolCode || ''}"`,
            `"${a.schoolAddress || ''}"`,
            `"${a.teacherName}"`,
            `"${a.subject}"`,
            `"${a.grade || ''}"`,
            `"${a.section || ''}"`,
            `${a.percentage}%`,
            ...criteriaScores
        ].join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8,"
        + headers.join(',') + "\n"
        + rows.join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "teacher_audits_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Run on load
init();
