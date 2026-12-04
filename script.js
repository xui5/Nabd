document.addEventListener('DOMContentLoaded', () => {

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

const page = document.body.dataset.page;

let lang = localStorage.getItem('nabd.lang') || 'en';
let company = Number(localStorage.getItem('nabd.co') || 0);
let period = localStorage.getItem('nabd.period.' + page) ||
    (page === 'analyze' ? '30d' : '3m');

const companies = [
    'Masar Company',
    'Nour Group',
    'Falcon Tech'
];

const companyArabic = [
    'شركة مسار',
    'مجموعة نور',
    'فالكون تك'
];

/* ================= TRANSLATIONS ================= */

const translations = {

'Dashboard':['لوحة التحكم','Dashboard'],
'Analyze':['التحليل','Analyze'],
'Reports':['التقارير','Reports'],
'Settings':['الإعدادات','Settings'],
'Company Account':['حساب الشركة','Company Account'],
'Welcome to NABD':['مرحباً بك في نبض','Welcome to NABD'],
'DashboardSubtitle':['حوّل ملاحظات الموظفين إلى رؤى عملية للموارد البشرية.','Turn employee feedback into actionable HR insights.'],
'AnalyzeSubtitle':['حلّل ملاحظات الموظفين لتحديد مشكلات بيئة العمل والرؤى المهمة.','Analyze employee feedback to identify key workplace issues and insights.'],
'ReportSubtitle':['تقرير تحليل الموارد البشرية والتوصيات','HR Analysis Report & Recommendations'],
'SettingsSubtitle':['أدر حسابك وشركتك وتفضيلات الإشعارات.','Manage your account, company and notification preferences.'],

'Employee Satisfaction':['رضا الموظفين','Employee Satisfaction'],
'Retention Rate':['معدل الاحتفاظ','Retention Rate'],
'Total Feedback':['إجمالي الملاحظات','Total Feedback'],
'Identified Issues':['المشكلات المحددة','Identified Issues'],
'Employee Satisfaction Trend':['اتجاه رضا الموظفين','Employee Satisfaction Trend'],
'Feedback Sentiment':['تحليل مشاعر الملاحظات','Feedback Sentiment'],
'Feedback':['الملاحظات','Feedback'],
'Positive':['إيجابي','Positive'],
'Negative':['سلبي','Negative'],
'Neutral':['محايد','Neutral'],
'Top Workplace Issues':['أبرز مشكلات بيئة العمل','Top Workplace Issues'],
'Workload':['ضغط العمل وحجم المهام','Workload & Pressure'],
'Workload Pressure':['ضغط العمل','Workload Pressure'],
'Communication':['التواصل','Communication'],
'Task Fairness':['عدالة توزيع المهام','Task Fairness'],
'Fair Task Distribution':['عدالة توزيع المهام','Fair Task Distribution'],
'Career Growth':['النمو الوظيفي','Career Growth'],
'Key Insights':['أهم الرؤى','Key Insights'],
'Analyze employee feedback to identify key workplace issues and insights.':['حلّل ملاحظات الموظفين لتحديد مشكلات بيئة العمل والرؤى المهمة.','Analyze employee feedback to identify key workplace issues and insights.'],
'Responses':['الردود','Responses'],
'Satisfaction Rate':['نسبة الرضا','Satisfaction Rate'],
'Key Issues Detected':['المشكلات الرئيسية المكتشفة','Key Issues Detected'],
'Analysis Coverage':['نسبة تغطية التحليل','Analysis Coverage'],
'Sentiment Analysis':['تحليل المشاعر','Sentiment Analysis'],
'Recurring Workplace Topics':['المواضيع المتكررة في بيئة العمل','Recurring Workplace Topics'],
'Recognition Rewards':['التقدير والمكافآت','Recognition & Rewards'],
'Work Life Balance':['التوازن بين العمل والحياة','Work-Life Balance'],
'Career Development':['التطوير الوظيفي','Career Development'],
'Keyword Insights':['رؤى الكلمات المفتاحية','Keyword Insights'],
'Sentiment Trend':['اتجاه المشاعر','Sentiment Trend'],
'Support':['الدعم','Support'],
'Balance':['التوازن','Balance'],
'Management':['الإدارة','Management'],
'Deadlines':['المواعيد النهائية','Deadlines'],
'Recognition':['التقدير','Recognition'],
'Growth':['التطور','Growth'],
'Team':['الفريق','Team'],
'Tasks':['المهام','Tasks'],
'Flexibility':['المرونة','Flexibility'],
'Key Findings Recommendations':['أهم النتائج والتوصيات','Key Findings & Recommendations'],
'Key Findings':['أهم النتائج','Key Findings'],
'Recommendations':['التوصيات','Recommendations'],
'View Full Report':['عرض التقرير الكامل','View Full Report'],
'Export Report':['تصدير التقرير','Export Report'],
'Download Report':['تنزيل التقرير','Download Report'],
'Company':['الشركة','Company:'],
'Period':['الفترة','Period:'],
'HR Analytics Report':['تقرير تحليلات الموارد البشرية','HR Analytics Report'],
'Report Period':['فترة التقرير','Report Period:'],
'Respondents':['المشاركون','Respondents:'],
'Employees':['موظفاً','Employees'],
'Response Rate':['نسبة الاستجابة','Response Rate'],
'Turnover Rate':['معدل الدوران الوظيفي','Turnover Rate'],
'Survey Responses':['ردود الاستبيان','Survey Responses'],
'Engagement Score':['مؤشر المشاركة','Engagement Score'],

'Account':['الحساب','Account'],
'Full name':['الاسم الكامل','Full name'],
'Email':['البريد الإلكتروني','Email'],
'Password':['كلمة المرور','Password'],
'Company name':['اسم الشركة','Company name'],
'Default period':['الفترة الافتراضية','Default period'],
'Language':['اللغة','Language'],
'Notifications':['الإشعارات','Notifications'],
'Weekly report':['التقرير الأسبوعي','Weekly report'],
'WeeklyDesc':['استلم ملخصاً كل يوم أحد','Receive a summary every Sunday'],
'Issue alerts':['تنبيهات المشكلات','Issue alerts'],
'IssueDesc':['أبلغني عند اكتشاف مشكلة رئيسية جديدة','Notify me when a new key issue is detected'],
'Low satisfaction warning':['تحذير انخفاض الرضا','Low satisfaction warning'],
'WarningDesc':['تنبيه عند انخفاض الرضا عن 70%','Alert when satisfaction drops below 70%'],
'Preferences':['التفضيلات','Preferences'],
'Animations':['الحركات','Animations'],
'AnimationsDesc':['تحريك الرسوم البيانية والأرقام','Animate charts and numbers'],
'Share reports with managers':['مشاركة التقارير مع المديرين','Share reports with managers'],
'ShareDesc':['السماح للمديرين بفتح التقارير المصدّرة','Allow managers to open exported reports'],
'Two-step sign in':['التحقق بخطوتين','Two-step sign in'],
'TwoStepDesc':['طلب رمز عند تسجيل الدخول','Ask for a code when signing in'],
'Cancel':['إلغاء','Cancel'],
'Save changes':['حفظ التغييرات','Save changes'],
'Changes saved':['تم حفظ التغييرات','Changes saved'],
'Changes discarded':['تم تجاهل التغييرات','Changes discarded'],
'Preparing PDF…':['جارٍ إعداد ملف PDF…','Preparing PDF…'],
'Report downloaded':['تم تنزيل التقرير','Report downloaded'],
'Export failed. Please try again.':['فشل التصدير. حاول مرة أخرى.','Export failed. Please try again.'],
'Export as PDF':['تصدير بصيغة PDF','Export as PDF'],
'Export as CSV':['تصدير بصيغة CSV','Export as CSV'],
'Mark all as read':['تعليم الكل كمقروء','Mark all as read'],
'No new notifications':['لا توجد إشعارات جديدة','No new notifications'],
'2 min ago':['قبل دقيقتين','2 min ago'],
'1 hour ago':['قبل ساعة','1 hour ago'],
'Yesterday':['أمس','Yesterday'],
'Insight1':['ارتفع رضا الموظفين بنسبة 6% مقارنة بالشهر الماضي.','Employee satisfaction increased by 6% compared to last month.'],
'Insight2':['ضغط العمل هو المشكلة الأكثر تكراراً.','Workload and Pressure is the most reported issue.'],
'Insight3':['معدل الاحتفاظ بالموظفين مرتفع ويبلغ 92%.','Retention rate is high at 92%.'],
'Finding1':['ضغط العمل هو أكثر مصادر القلق شيوعاً.','Workload pressure is the most common concern.'],
'Finding2':['تحسين التواصل الداخلي بين الفرق.','Improve internal communication between teams.'],
'Finding3':['مراجعة توزيع المهام وتحقيق التوازن في العمل.','Review task distribution and consider workload balance.'],
'ReportFinding1':['رضا الموظفين العام يبلغ 78%.','Overall employee satisfaction is 78%.'],
'ReportFinding2':['الضغط وحجم العمل أكثر المشكلات تكراراً.','Workload and pressure are the most frequent concerns.'],
'ReportFinding3':['انخفض معدل الدوران الوظيفي إلى 12%.','Turnover rate decreased to 12%.'],
'ReportFinding4':['يُظهر الموظفون مشاركة أعلى بشكل عام.','Employees show higher engagement overall.'],
'Recommendation1':['وازن عبء العمل وراجع توزيع المهام.','Balance workload and review task distribution.'],
'Recommendation2':['حسّن التواصل الداخلي وملاحظات المديرين.','Improve internal communication and manager feedback.'],
'Recommendation3':['وفّر فرصاً واضحة للتطوير الوظيفي.','Provide clear career development opportunities.'],
'Recommendation4':['فكّر في ترتيبات عمل مرنة.','Consider flexible work arrangements.']
};

function T(key) {
    const item = translations[key];
    return item ? item[lang === 'ar' ? 0 : 1] : key;
}

function translatePage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        el.textContent = T(key);
    });

    const selector = $('#globalLang');
    if (selector) selector.value = lang;

    const settingsSelector = $('#langSel');
    if (settingsSelector) settingsSelector.value = lang;

    document.querySelectorAll('[data-menu="company"] .lbl').forEach(el => {
        el.textContent = lang === 'ar' ? companyArabic[company] : companies[company];
    });

    updatePeriodLabels();
}

function changeLanguage(value) {
    lang = value;
    localStorage.setItem('nabd.lang', lang);
    translatePage();
    updateCharts();
}

$('#globalLang')?.addEventListener('change', e => {
    changeLanguage(e.target.value);
});

$('#langSel')?.addEventListener('change', e => {
    changeLanguage(e.target.value);
});

/* ================= DATA ================= */

const dashboardData = {

'1m':{
sat:79,ret:93,feedback:142,issues:3,
sent:[58,25,17],top:[40,26,18,9],
trend:[75,76,78,79],
labels:['Week 1','Week 2','Week 3','Week 4']
},

'3m':{
sat:78,ret:92,feedback:428,issues:4,
sent:[56,26,18],top:[42,24,18,10],
trend:[65,69,72,75,76,78],
labels:['Jan','Feb','Mar','Apr','May','Jun']
},

'6m':{
sat:77,ret:90,feedback:812,issues:5,
sent:[53,27,20],top:[39,25,19,11],
trend:[58,62,66,70,74,77],
labels:['Oct','Nov','Dec','Jan','Feb','Mar']
},

'1y':{
sat:78,ret:89,feedback:1540,issues:6,
sent:[50,28,22],top:[37,26,20,12],
trend:[60,66,72,78],
labels:['Q1','Q2','Q3','Q4']
}
};

const analyzeData = {

'3d':{
responses:45,sat:80,issues:2,coverage:95,
sent:[60,25,15],
top:[35,25,20,12,8],
trend:[75,78,80],
labels:['Day 1','Day 2','Day 3']
},

'7d':{
responses:112,sat:76,issues:3,coverage:88,
sent:[52,30,18],
top:[34,22,19,14,11],
trend:[72,75,76],
labels:['Day 1','Day 4','Day 7']
},

'30d':{
responses:428,sat:78,issues:4,coverage:92,
sent:[56,28,16],
top:[32,24,18,14,12],
trend:[60,67,66,72,80],
labels:['Week 1','Week 2','Week 3','Week 4','Week 5']
},

'90d':{
responses:1204,sat:75,issues:5,coverage:90,
sent:[49,31,20],
top:[30,25,19,14,12],
trend:[52,55,60,62,66],
labels:['Jan','Feb','Mar','Apr','May']
}
};

const reportData = {

'1m':{
sat:79,turnover:11,responses:142,engagement:9,
top:[32,26,18,14,10],
trend:[75,76,78,79],
labels:['Week 1','Week 2','Week 3','Week 4']
},

'3m':{
sat:78,turnover:12,responses:428,engagement:14,
top:[34,24,18,14,10],
trend:[65,69,72,75,76,78],
labels:['Jan','Feb','Mar','Apr','May','Jun']
},

'6m':{
sat:77,turnover:14,responses:812,engagement:17,
top:[31,25,19,14,11],
trend:[58,62,66,70,74,77],
labels:['Oct','Nov','Dec','Jan','Feb','Mar']
},

'1y':{
sat:78,turnover:17,responses:1540,engagement:22,
top:[30,26,20,13,11],
trend:[60,66,72,78],
labels:['Q1','Q2','Q3','Q4']
}
};

const periods = {
index:[
['1m','Last Month','آخر شهر'],
['3m','Last 3 Months','آخر 3 أشهر'],
['6m','Last 6 Months','آخر 6 أشهر'],
['1y','Last Year','آخر سنة']
],
analyze:[
['3d','Last Three Days','آخر ثلاثة أيام'],
['7d','Last 7 Days','آخر 7 أيام'],
['30d','Last 30 Days','آخر 30 يوماً'],
['90d','Last 90 Days','آخر 90 يوماً']
],
reports:[
['1m','Mar 2026','مارس 2026'],
['3m','Jan 2026 – Mar 2026','يناير 2026 – مارس 2026'],
['6m','Oct 2025 – Mar 2026','أكتوبر 2025 – مارس 2026'],
['1y','Apr 2025 – Mar 2026','أبريل 2025 – مارس 2026']
]
};

function periodText(key) {
    const found = (periods[page] || periods.index).find(p => p[0] === key);
    return found ? found[lang === 'ar' ? 2 : 1] : key;
}

function updatePeriodLabels() {
    $$('[data-menu="period"] .lbl').forEach(el => {
        el.textContent = periodText(period);
    });
}

/* ================= CHARTS ================= */

const charts = {};

if (window.Chart) {

    Chart.defaults.font.family = 'Cairo,Tajawal,sans-serif';
    Chart.defaults.color = '#d6d2f5';
    Chart.defaults.plugins.legend.display = false;

    const makeLine = (id) => {
        const canvas = $('#' + id);
        if (!canvas) return;

        charts[id] = new Chart(canvas,{
            type:'line',
            data:{
                labels:[],
                datasets:[{
                    data:[],
                    borderColor:'#a78bfa',
                    backgroundColor:'rgba(139,92,246,.18)',
                    borderWidth:3,
                    tension:.4,
                    fill:true,
                    pointBackgroundColor:'#fff',
                    pointBorderColor:'#8b5cf6',
                    pointRadius:4
                }]
            },
            options:{
                responsive:true,
                maintainAspectRatio:false,
                scales:{
                    y:{
                        min:40,
                        max:100,
                        ticks:{callback:v=>v+'%'},
                        grid:{color:'rgba(255,255,255,.07)'},
                        border:{display:false}
                    },
                    x:{
                        grid:{display:false}
                    }
                },
                plugins:{
                    tooltip:{
                        callbacks:{
                            label:c=>c.parsed.y+'%'
                        }
                    }
                }
            }
        });
    };

    const makeDonut = (id,colors) => {
        const canvas = $('#' + id);
        if (!canvas) return;

        charts[id] = new Chart(canvas,{
            type:'doughnut',
            data:{
                datasets:[{
                    data:[],
                    backgroundColor:colors,
                    borderWidth:3,
                    borderColor:'#171044'
                }]
            },
            options:{
                responsive:true,
                maintainAspectRatio:false,
                cutout:'68%',
                plugins:{
                    tooltip:{
                        callbacks:{
                            label:c=>c.parsed+'%'
                        }
                    }
                }
            }
        });
    };

    makeLine('trendChart');
    makeLine('trendReport');
    makeLine('sentTrend');

    makeDonut('sentDash',['#8b5cf6','#a78bfa','#b4b0c8']);
    makeDonut('sentAnalyze',['#4ade80','#8b5cf6','#b4b0c8']);
}

function updateLine(id,labels,data) {
    const chart = charts[id];
    if (!chart) return;

    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update();
}

function updateDonut(id,data) {
    const chart = charts[id];
    if (!chart) return;

    chart.data.datasets[0].data = data;
    chart.update();
}

function updateCharts() {

    if (page === 'index') {
        const d = dashboardData[period] || dashboardData['3m'];

        updateLine('trendChart',d.labels,d.trend);
        updateDonut('sentDash',d.sent);
    }

    if (page === 'analyze') {
        const d = analyzeData[period] || analyzeData['30d'];

        updateDonut('sentAnalyze',d.sent);
        updateLine('sentTrend',d.labels,d.trend);
    }

    if (page === 'reports') {
        const d = reportData[period] || reportData['3m'];

        updateLine('trendReport',d.labels,d.trend);
    }
}

/* ================= BAR UPDATES ================= */

function updateBars(container,values) {
    const rows = $$('.row',container);
    const max = Math.max(...values);

    rows.forEach((row,i) => {
        const bar = $('.tr b',row);
        const label = $('.pc',row);

        if (bar) bar.style.width = (values[i]/max*100) + '%';
        if (label) label.textContent = values[i] + '%';
    });
}

/* ================= COMPANY ADJUSTMENTS ================= */

function companyValues() {
    return [
        {sat:0,ret:0,mult:1},
        {sat:-4,ret:-3,mult:.7},
        {sat:3,ret:2,mult:1.3}
    ][company];
}

/* ================= RENDER DASHBOARD ================= */

function renderDashboard() {

    const d = dashboardData[period] || dashboardData['3m'];
    const c = companyValues();

    const sat = Math.max(0,Math.min(100,d.sat+c.sat));
    const ret = Math.max(0,Math.min(100,d.ret+c.ret));
    const feedback = Math.round(d.feedback*c.mult);

    $('#satisfaction').textContent = sat+'%';
    $('#retention').textContent = ret+'%';
    $('#feedback').textContent = feedback;
    $('#issues').textContent = d.issues;

    $('#satProgress').style.width = sat+'%';
    $('#retProgress').style.width = ret+'%';

    $('#donutTotal').textContent = feedback;

    $('#positive').textContent = d.sent[0]+'%';
    $('#neutral').textContent = d.sent[1]+'%';
    $('#negative').textContent = d.sent[2]+'%';

    updateBars($('#topIssues'),d.top);

    $('#insight1').textContent = lang === 'ar'
        ? `ارتفع رضا الموظفين إلى ${sat}%.`
        : `Employee satisfaction is ${sat}%.`;

    $('#insight2').textContent = lang === 'ar'
        ? `ضغط العمل هو أكثر المشكلات تكراراً (${d.top[0]}%).`
        : `Workload is the most reported issue (${d.top[0]}%).`;

    $('#insight3').textContent = lang === 'ar'
        ? `معدل الاحتفاظ بالموظفين ${ret}%.`
        : `Employee retention rate is ${ret}%.`;

    updateCharts();
}

/* ================= RENDER ANALYZE ================= */

function renderAnalyze() {

    const d = analyzeData[period] || analyzeData['30d'];
    const c = companyValues();

    const responses = Math.round(d.responses*c.mult);
    const sat = Math.max(0,Math.min(100,d.sat+c.sat));

    $('#responses').textContent = responses;
    $('#analyzeSat').textContent = sat+'%';
    $('#analyzeIssues').textContent = d.issues;
    $('#coverage').textContent = Math.max(0,Math.min(100,d.coverage+c.ret))+'%';

    $('#analyzeDonutTotal').textContent = responses;

    const labels = ['anPositive','anNegative','anNeutral'];
    const order = [0,1,2];

    labels.forEach((id,i) => {
        const count = Math.round(responses*d.sent[i]/100);
        $('#' + id).textContent =
            `${d.sent[i]}% (${count})`;
    });

    updateBars($('#recurringTopics'),d.top);

    $('#finding1').textContent = lang === 'ar'
        ? `ضغط العمل هو أكثر مصادر القلق شيوعاً (${d.top[0]}%).`
        : `Workload pressure is the most common concern (${d.top[0]}%).`;

    $('#finding2').textContent = lang === 'ar'
        ? `تحسين التواصل الداخلي بين الفرق (${d.top[1]}%).`
        : `Improve internal communication between teams (${d.top[1]}%).`;

    $('#finding3').textContent = lang === 'ar'
        ? 'مراجعة توزيع المهام وتحقيق التوازن في العمل.'
        : 'Review task distribution and consider workload balance.';

    updateCharts();
}

/* ================= RENDER REPORTS ================= */

function renderReports() {

    const d = reportData[period] || reportData['3m'];
    const c = companyValues();

    const sat = Math.max(0,Math.min(100,d.sat+c.sat));
    const responses = Math.round(d.responses*c.mult);

    $('#reportSat').textContent = sat+'%';
    $('#turnover').textContent = d.turnover+'%';
    $('#surveyResponses').textContent = responses;
    $('#engagement').textContent = '+'+d.engagement+'%';

    $('.banner-company').textContent =
        lang === 'ar' ? companyArabic[company] : companies[company];

    $('#reportPeriod').textContent = periodText(period);
    $('#respondents').textContent = responses;

    updateBars($('#reportIssues'),d.top);

    $('#reportFinding1').textContent = lang === 'ar'
        ? `رضا الموظفين العام يبلغ ${sat}%.`
        : `Overall employee satisfaction is ${sat}%.`;

    $('#reportFinding2').textContent = lang === 'ar'
        ? `ضغط العمل هو المشكلة الأكثر تكراراً (${d.top[0]}%).`
        : `Workload and pressure are the most frequent concerns (${d.top[0]}%).`;

    $('#reportFinding3').textContent = lang === 'ar'
        ? `معدل الدوران الوظيفي يبلغ ${d.turnover}%.`
        : `Turnover rate is ${d.turnover}%.`;

    updateCharts();
}

/* ================= RENDER ================= */

function render() {

    updatePeriodLabels();

    if (page === 'index') renderDashboard();
    if (page === 'analyze') renderAnalyze();
    if (page === 'reports') renderReports();
}

/* ================= DROPDOWNS ================= */

let currentPopup = null;

function closePopup() {
    if (currentPopup) {
        currentPopup.remove();
        currentPopup = null;
    }
}

function createMenuItem(label,selected,callback) {

    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'pi' + (selected ? ' on' : '');
    button.textContent = label;

    button.addEventListener('click',() => {
        callback();
        closePopup();
    });

    return button;
}

function openPopup(anchor,items) {

    if (currentPopup && currentPopup._anchor === anchor) {
        closePopup();
        return;
    }

    closePopup();

    const popup = document.createElement('div');
    popup.className = 'pop';
    popup._anchor = anchor;

    items.forEach(item => popup.append(item));

    document.body.append(popup);

    const rect = anchor.getBoundingClientRect();

    let x = lang === 'ar'
        ? rect.right-popup.offsetWidth
        : rect.left;

    x = Math.max(8,Math.min(x,innerWidth-popup.offsetWidth-8));

    let y = rect.bottom+8;

    if (y+popup.offsetHeight > innerHeight-8) {
        y = Math.max(8,rect.top-popup.offsetHeight-8);
    }

    popup.style.left = x+'px';
    popup.style.top = y+'px';

    currentPopup = popup;
}

$$('[data-menu]').forEach(button => {

    button.addEventListener('click',() => {

        const type = button.dataset.menu;

        if (type === 'period') {

            const items = periods[page].map(p =>
                createMenuItem(
                    lang === 'ar' ? p[2] : p[1],
                    p[0] === period,
                    () => {
                        period = p[0];

                        localStorage.setItem(
                            'nabd.period.'+page,
                            period
                        );

                        render();
                    }
                )
            );

            openPopup(button,items);
        }

        if (type === 'company') {

            const items = companies.map((name,i) =>
                createMenuItem(
                    lang === 'ar' ? companyArabic[i] : name,
                    company === i,
                    () => {
                        company = i;

                        localStorage.setItem('nabd.co',i);

                        render();
                    }
                )
            );

            openPopup(button,items);
        }

        if (type === 'export') {
            openPopup(button,[
                createMenuItem(T('Export as PDF'),false,exportPDF),
                createMenuItem(T('Export as CSV'),false,exportCSV)
            ]);
        }

    });

});

document.addEventListener('pointerdown',e => {
    if (
        currentPopup &&
        !currentPopup.contains(e.target) &&
        !e.target.closest('[data-menu],#bell')
    ) {
        closePopup();
    }
});

window.addEventListener('resize',closePopup);

/* ================= NOTIFICATIONS ================= */

const notifications = [
    ['fa-solid fa-chart-column','New feedback batch analyzed','2 min ago','analyze.html'],
    ['fa-solid fa-arrow-trend-up','Satisfaction rose by 6% compared to last period','1 hour ago','index.html'],
    ['fa-regular fa-file-lines','Your weekly report is ready to download','Yesterday','reports.html'],
    ['fa-solid fa-triangle-exclamation','A new key issue was detected: Workload & Pressure','2 days ago','analyze.html']
];

let readNotifications = JSON.parse(
    localStorage.getItem('nabd.read') || '[]'
);

function updateBell() {
    const bell = $('#bell');
    if (!bell) return;

    bell.classList.toggle(
        'read',
        readNotifications.length >= notifications.length
    );
}

updateBell();

$('#bell')?.addEventListener('click',() => {

    const heading = document.createElement('h4');

    const title = document.createElement('span');
    title.textContent = T('Notifications');

    const mark = document.createElement('button');
    mark.textContent = T('Mark all as read');

    heading.append(title,mark);

    const items = [heading];

    if (notifications.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'pi';
        empty.textContent = T('No new notifications');
        items.push(empty);
    }

    notifications.forEach((n,i) => {

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'pi nt';

        if (!readNotifications.includes(i)) {
            button.classList.add('unread');
        }

        const icon = document.createElement('i');
        icon.className = n[0];

        const content = document.createElement('span');

        const message = document.createElement('span');
        message.textContent = n[1];

        const time = document.createElement('small');
        time.textContent = T(n[2]);

        content.append(message,time);
        button.append(icon,content);

        button.addEventListener('click',() => {

            readNotifications.push(i);

            readNotifications = [...new Set(readNotifications)];

            localStorage.setItem(
                'nabd.read',
                JSON.stringify(readNotifications)
            );

            location.href = n[3];
        });

        items.push(button);
    });

    mark.addEventListener('click',() => {

        readNotifications = notifications.map((_,i)=>i);

        localStorage.setItem(
            'nabd.read',
            JSON.stringify(readNotifications)
        );

        updateBell();
        closePopup();
    });

    openPopup($('#bell'),items);
});

/* ================= EXPORT CSV ================= */

function downloadFile(blob,name) {

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;
    a.download = name;

    document.body.append(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url),3000);
}

function exportCSV() {

    const rows = [
        [T('Metric'),T('Value')]
    ];

    $$('.stat').forEach(card => {

        const label = $('.l',card);
        const value = $('.v',card);

        if (label && value) {
            rows.push([
                label.textContent.trim(),
                value.textContent.trim()
            ]);
        }
    });

    const csv = rows.map(row =>
        row.map(value =>
            '"' + String(value).replace(/"/g,'""') + '"'
        ).join(',')
    ).join('\n');

    downloadFile(
        new Blob(['\ufeff'+csv],{
            type:'text/csv;charset=utf-8'
        }),
        'nabd-'+page+'-report.csv'
    );

    toast(T('Report downloaded'));
}

/* ================= EXPORT PDF ================= */

async function exportPDF() {

    if (!window.html2canvas || !window.jspdf) {
        toast(T('Export failed. Please try again.'));
        return;
    }

    toast(T('Preparing PDF…'));

    try {

        const element = $('.main');

        const canvas = await html2canvas(element,{
            backgroundColor:'#0b0826',
            scale:Math.min(2,window.devicePixelRatio || 1.5),
            useCORS:true,
            logging:false,
            ignoreElements:el =>
                el.classList &&
                (
                    el.classList.contains('burger') ||
                    el.classList.contains('pop') ||
                    el.classList.contains('toast')
                )
        });

        const {jsPDF} = window.jspdf;

        const pdf = new jsPDF({
            orientation:'portrait',
            unit:'mm',
            format:'a4'
        });

        const width = 210;
        const height = 297;

        const pageHeight = canvas.width*height/width;

        const totalPages = Math.ceil(canvas.height/pageHeight);

        for (let i=0;i<totalPages;i++) {

            const part = document.createElement('canvas');

            part.width = canvas.width;
            part.height = Math.min(
                pageHeight,
                canvas.height-i*pageHeight
            );

            const ctx = part.getContext('2d');

            ctx.fillStyle = '#0b0826';

            ctx.fillRect(0,0,part.width,part.height);

            ctx.drawImage(
                canvas,
                0,
                i*pageHeight,
                canvas.width,
                part.height,
                0,
                0,
                canvas.width,
                part.height
            );

            if (i>0) pdf.addPage();

            pdf.addImage(
                part.toDataURL('image/jpeg',.92),
                'JPEG',
                0,
                0,
                width,
                height
            );
        }

        pdf.save('NABD-'+page+'-Report.pdf');

        toast(T('Report downloaded'));

    } catch(error) {

        console.error(error);

        toast(T('Export failed. Please try again.'));
    }
}

$('#expBtn')?.addEventListener('click',exportPDF);

/* ================= TOAST ================= */

function toast(message) {

    let element = $('#toast');

    if (!element) {
        element = document.createElement('div');
        element.id = 'toast';
        element.className = 'toast';
        document.body.append(element);
    }

    element.textContent = message;
    element.classList.add('show');

    clearTimeout(element._timer);

    element._timer = setTimeout(() => {
        element.classList.remove('show');
    },2500);
}

/* ================= SIDEBAR ================= */

const sidebar = $('#sidebar');
const burger = $('#burger');
const overlay = $('#ovl');

function toggleSidebar(force) {

    const open = force ?? !sidebar.classList.contains('open');

    sidebar.classList.toggle('open',open);
    overlay.classList.toggle('on',open);
    burger.classList.toggle('x',open);

    document.body.classList.toggle('lock',open);

    burger.setAttribute('aria-expanded',String(open));

    closePopup();
}

burger?.addEventListener('click',() => toggleSidebar());

overlay?.addEventListener('click',() => toggleSidebar(false));

document.addEventListener('keydown',e => {

    if (e.key === 'Escape') {
        toggleSidebar(false);
        closePopup();
    }
});

/* ================= CARD ANIMATIONS ================= */

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {

    $$('.card').forEach(card => {

        let timer;

        const reset = () => {
            card.style.transform = '';
            card.classList.remove('lift');
        };

        const move = (x,y) => {

            const rect = card.getBoundingClientRect();

            const px = (x-rect.left)/rect.width-.5;
            const py = (y-rect.top)/rect.height-.5;

            card.style.transform =
                `translate(${px*5}px,${-4+py*3}px)`;

            card.classList.add('lift');
        };

        card.addEventListener('pointerenter',e => {
            if (e.pointerType === 'mouse') {
                move(e.clientX,e.clientY);
            }
        });

        card.addEventListener('pointermove',e => {
            if (e.pointerType === 'mouse') {
                move(e.clientX,e.clientY);
            }
        });

        card.addEventListener('pointerleave',e => {
            if (e.pointerType === 'mouse') reset();
        });

        card.addEventListener('pointerdown',e => {

            if (e.pointerType !== 'mouse') {

                clearTimeout(timer);

                move(e.clientX,e.clientY);

                timer = setTimeout(reset,450);
            }
        });

        card.addEventListener('pointerup',e => {

            if (e.pointerType !== 'mouse') {
                clearTimeout(timer);
                timer = setTimeout(reset,250);
            }
        });

        card.addEventListener('pointercancel',reset);
    });
}

/* ================= SETTINGS ================= */

if (page === 'settings') {

    const fields = $$('.form input,.form select,.sw input');

    function readSettings() {
        return fields.map(field =>
            field.type === 'checkbox'
                ? field.checked
                : field.value
        );
    }

    function saveSettings() {

        localStorage.setItem(
            'nabd.settings',
            JSON.stringify(readSettings())
        );

        const defaultPeriod = $('#defaultPeriod');

        if (defaultPeriod) {
            localStorage.setItem(
                'nabd.defaultPeriod',
                defaultPeriod.value
            );
        }

        toast(T('Changes saved'));
    }

    function loadSettings() {

        const saved = JSON.parse(
            localStorage.getItem('nabd.settings') || 'null'
        );

        if (saved) {

            fields.forEach((field,i) => {

                if (saved[i] === undefined) return;

                if (field.type === 'checkbox') {
                    field.checked = saved[i];
                } else {
                    field.value = saved[i];
                }
            });
        }

        const defaultPeriod = $('#defaultPeriod');

        if (defaultPeriod) {
            defaultPeriod.value =
                localStorage.getItem('nabd.defaultPeriod') || '3m';
        }
    }

    loadSettings();

    $('#saveBtn')?.addEventListener('click',saveSettings);

    $('#cancelBtn')?.addEventListener('click',() => {
        loadSettings();
        toast(T('Changes discarded'));
    });

    // Respect animation preference
    const animationField = $('input[name="animations"]');

    animationField?.addEventListener('change',e => {
        document.body.classList.toggle(
            'no-animations',
            !e.target.checked
        );
    });

    if (location.hash === '#account') {

        setTimeout(() => {

            const account = $('#account');

            account?.scrollIntoView({
                behavior:'smooth',
                block:'center'
            });

            account?.classList.add('lift');

            setTimeout(() => {
                account?.classList.remove('lift');
            },1500);

        },300);
    }
}

/* ================= INITIALIZATION ================= */

// Apply saved language
translatePage();

// Apply saved default period if no page period exists
if (!localStorage.getItem('nabd.period.'+page)) {

    const defaultPeriod =
        localStorage.getItem('nabd.defaultPeriod');

    if (defaultPeriod && periods[page]?.some(p=>p[0]===defaultPeriod)) {
        period = defaultPeriod;
    }
}

// Render current page
render();

});