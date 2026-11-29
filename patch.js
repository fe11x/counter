const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const replacements = [
  {
    old: `        /* 精简模式：细线进度条与迷你超时提醒 */
        .compact-progress { position: absolute; bottom: 0; left: 0; right: 0; height: 5px; background: rgba(0,0,0,0.5); z-index: 3; }
        .compact-progress-fill { height: 100%; transition: width 0.3s ease; }`,
    new: `        /* 精简模式：细线进度条与迷你超时提醒 */
        .compact-progress { position: absolute; bottom: 0; left: 0; right: 0; height: 5px; background: rgba(0,0,0,0.5); z-index: 3; }
        .compact-progress-fill { height: 100%; transition: width 0.3s ease; }
        
        .compact-progress-left { position: absolute; top: 0; bottom: 0; left: 0; width: 5px; background: rgba(0,0,0,0.5); z-index: 3; }
        .compact-progress-left-fill { position: absolute; bottom: 0; left: 0; width: 100%; transition: height 0.3s ease; }`
  },
  {
    old: `        // 状态读取
        let isCompactMode = localStorage.getItem('my_counter_settings_compact') === 'true';
        let isFocusToday = localStorage.getItem('my_counter_settings_focus_today') === 'true';
        let isAutoSort = localStorage.getItem('my_counter_settings_auto_sort') === 'true';`,
    new: `        // 状态读取
        let isCompactMode = localStorage.getItem('my_counter_settings_compact') === 'true';
        let isFocusToday = localStorage.getItem('my_counter_settings_focus_today') === 'true';
        let isCompareYesterday = localStorage.getItem('my_counter_settings_compare_yesterday') === 'true';
        let isAutoSort = localStorage.getItem('my_counter_settings_auto_sort') === 'true';`
  },
  {
    old: `            <div class="settings-item">
                <span>专注今日 (仅显示今日点击)</span>
                <label class="switch">
                    <input type="checkbox" id="focus-today-toggle" onchange="toggleFocusToday()">
                    <span class="slider"></span>
                </label>
            </div>

            <div class="settings-item">
                <span>自动时间排序 (最新点击排最后)</span>`,
    new: `            <div class="settings-item">
                <span>专注今日 (仅显示今日点击)</span>
                <label class="switch">
                    <input type="checkbox" id="focus-today-toggle" onchange="toggleFocusToday()">
                    <span class="slider"></span>
                </label>
            </div>

            <div class="settings-item">
                <span>对比昨日 (以昨日数值为目标)</span>
                <label class="switch">
                    <input type="checkbox" id="compare-yesterday-toggle" onchange="toggleCompareYesterday()">
                    <span class="slider"></span>
                </label>
            </div>

            <div class="settings-item">
                <span>自动时间排序 (最新点击排最后)</span>`
  },
  {
    old: `        function openSettings() {
            document.getElementById('compact-toggle').checked = isCompactMode;
            document.getElementById('focus-today-toggle').checked = isFocusToday;
            document.getElementById('auto-sort-toggle').checked = isAutoSort;`,
    new: `        function openSettings() {
            document.getElementById('compact-toggle').checked = isCompactMode;
            document.getElementById('focus-today-toggle').checked = isFocusToday;
            document.getElementById('compare-yesterday-toggle').checked = isCompareYesterday;
            document.getElementById('auto-sort-toggle').checked = isAutoSort;`
  },
  {
    old: `        function toggleFocusToday() {
            isFocusToday = document.getElementById('focus-today-toggle').checked;
            localStorage.setItem('my_counter_settings_focus_today', isFocusToday);
            render(); 
            updateHeaderTotal();
        }

        function toggleAutoSort() {`,
    new: `        function toggleFocusToday() {
            isFocusToday = document.getElementById('focus-today-toggle').checked;
            localStorage.setItem('my_counter_settings_focus_today', isFocusToday);
            render(); 
            updateHeaderTotal();
        }

        function toggleCompareYesterday() {
            isCompareYesterday = document.getElementById('compare-yesterday-toggle').checked;
            localStorage.setItem('my_counter_settings_compare_yesterday', isCompareYesterday);
            render(); 
        }

        function toggleAutoSort() {`
  },
  {
    old: `                settings: { isCompactMode, gridCols, isFocusToday }
            };
            const jsonStr = JSON.stringify(data, null, 2);`,
    new: `                settings: { isCompactMode, gridCols, isFocusToday, isCompareYesterday }
            };
            const jsonStr = JSON.stringify(data, null, 2);`
  },
  {
    old: `                        if (data.settings.isFocusToday !== undefined) localStorage.setItem('my_counter_settings_focus_today', data.settings.isFocusToday);
                    }
                    alert("✅ 数据恢复成功！"); location.reload(); `,
    new: `                        if (data.settings.isFocusToday !== undefined) localStorage.setItem('my_counter_settings_focus_today', data.settings.isFocusToday);
                        if (data.settings.isCompareYesterday !== undefined) localStorage.setItem('my_counter_settings_compare_yesterday', data.settings.isCompareYesterday);
                    }
                    alert("✅ 数据恢复成功！"); location.reload(); `
  },
  {
    old: `            // 获取今天零点时间戳用于“专注今日”计算
            const now = new Date();
            const startOfTodayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
            const clicksLog = JSON.parse(localStorage.getItem('my_counters_clicks')) || [];

            listContainer.innerHTML = counters.map((c) => {`,
    new: `            // 获取今天零点时间戳用于“专注今日”计算
            const now = new Date();
            const startOfTodayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
            const clicksLog = JSON.parse(localStorage.getItem('my_counters_clicks')) || [];

            // 计算昨日数据用于“对比昨日”
            const yesterdayCounts = {};
            if (isCompareYesterday) {
                const startOfYesterdayMs = startOfTodayMs - 24 * 60 * 60 * 1000;
                clicksLog.forEach(item => {
                    const timestamp = typeof item === 'number' ? item : item.t;
                    if (timestamp >= startOfYesterdayMs && timestamp < startOfTodayMs) {
                        // 兼容旧数据
                        let itemId = typeof item === 'number' ? null : item.id;
                        if (itemId) {
                            yesterdayCounts[itemId] = (yesterdayCounts[itemId] || 0) + (typeof item === 'number' ? 1 : (item.s || 1));
                        }
                    }
                });
            }

            listContainer.innerHTML = counters.map((c) => {`
  },
  {
    old: `                    let compactProgress = '';
                    if (c.target && c.target > 0) {
                        // 在专注今日模式下，如果目标也是按日算的，进度条用 displayCount 更合理
                        const percent = Math.min((displayCount / c.target) * 100, 100);
                        const isSuccess = displayCount >= c.target;
                        compactProgress = \`
                        <div class="compact-progress">
                            <div class="compact-progress-fill" style="width: \${percent}%; background-color: \${isSuccess ? 'var(--green)' : c.color};"></div>
                        </div>\`;
                    }

                    const compactAlert = c.timerMinutes > 0 `,
    new: `                    let yTarget = isCompareYesterday ? (yesterdayCounts[c.id] || 0) : 0;
                    let cTarget = c.target || 0;
                    
                    let compactProgress = '';
                    if (cTarget > 0) {
                        const percent = Math.min((displayCount / cTarget) * 100, 100);
                        const isSuccess = displayCount >= cTarget;
                        compactProgress += \`
                        <div class="compact-progress">
                            <div class="compact-progress-fill" style="width: \${percent}%; background-color: \${isSuccess ? 'var(--green)' : c.color};"></div>
                        </div>\`;
                    }
                    if (yTarget > 0) {
                        const percent = Math.min((displayCount / yTarget) * 100, 100);
                        const isSuccess = displayCount >= yTarget;
                        compactProgress += \`
                        <div class="compact-progress-left">
                            <div class="compact-progress-left-fill" style="height: \${percent}%; background-color: \${isSuccess ? 'var(--green)' : c.color};"></div>
                        </div>\`;
                    }

                    const compactAlert = c.timerMinutes > 0 `
  },
  {
    old: `                let progressHtml = '';
                if (c.target && c.target > 0) {
                    const percent = Math.min((displayCount / c.target) * 100, 100);
                    progressHtml = \`
                        <div class="progress-container">
                            <div class="progress-text">
                                <span>进度</span>
                                <span>\${displayCount} / \${c.target}</span>
                            </div>
                            <div class="progress-track">
                                <div class="progress-fill" style="width: \${percent}%; background-color: \${c.color}"></div>
                            </div>
                        </div>
                    \`;
                }

                const timerHtml = c.timerMinutes > 0 ? \`<span id="timer-\${c.id}" class="timer-badge idle">待点击</span>\` : '';`,
    new: `                let yTarget = isCompareYesterday ? (yesterdayCounts[c.id] || 0) : 0;
                let cTarget = c.target || 0;
                let standardTarget = yTarget > 0 ? yTarget : cTarget;
                let standardLabel = yTarget > 0 ? '对比昨日' : '进度';

                let progressHtml = '';
                if (standardTarget > 0) {
                    const percent = Math.min((displayCount / standardTarget) * 100, 100);
                    progressHtml = \`
                        <div class="progress-container">
                            <div class="progress-text">
                                <span>\${standardLabel}</span>
                                <span>\${displayCount} / \${standardTarget}</span>
                            </div>
                            <div class="progress-track">
                                <div class="progress-fill" style="width: \${percent}%; background-color: \${c.color}"></div>
                            </div>
                        </div>
                    \`;
                }

                const timerHtml = c.timerMinutes > 0 ? \`<span id="timer-\${c.id}" class="timer-badge idle">待点击</span>\` : '';`
  },
  {
    old: `                // 2. 更新进度条 (如果设置了目标)
                if (counters[idx].target && counters[idx].target > 0) {
                    const percent = Math.min((newDisplayCount / counters[idx].target) * 100, 100);
                    const isSuccess = newDisplayCount >= counters[idx].target;
                    
                    // 标准模式进度条更新
                    const standardTrack = document.querySelector(\`.card[data-id="\${id}"] .progress-fill\`);
                    const standardText = document.querySelector(\`.card[data-id="\${id}"] .progress-text span:last-child\`);
                    if (standardTrack) {
                        standardTrack.style.width = \`\${percent}%\`;
                        standardTrack.style.backgroundColor = isSuccess ? 'var(--green)' : counters[idx].color;
                    }
                    if (standardText) {
                        standardText.innerText = \`\${newDisplayCount} / \${counters[idx].target}\`;
                    }

                    // 精简模式进度条更新
                    const compactTrack = document.querySelector(\`.compact-card[data-id="\${id}"] .compact-progress-fill\`);
                    if (compactTrack) {
                        compactTrack.style.width = \`\${percent}%\`;
                        compactTrack.style.backgroundColor = isSuccess ? 'var(--green)' : counters[idx].color;
                    }
                }`,
    new: `                // 2. 更新进度条
                let yTarget = 0;
                if (isCompareYesterday) {
                    const now = new Date();
                    const startOfTodayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
                    const startOfYesterdayMs = startOfTodayMs - 24 * 60 * 60 * 1000;
                    filteredClicks.forEach(item => {
                        const timestamp = typeof item === 'number' ? item : item.t;
                        if (timestamp >= startOfYesterdayMs && timestamp < startOfTodayMs) {
                            const itemId = typeof item === 'number' ? counters[idx].id : (item.id || counters[idx].id);
                            if (itemId === counters[idx].id) {
                                yTarget += (typeof item === 'number' ? 1 : (item.s || 1));
                            }
                        }
                    });
                }
                let cTarget = counters[idx].target || 0;
                let standardTarget = yTarget > 0 ? yTarget : cTarget;

                if (standardTarget > 0) {
                    const percent = Math.min((newDisplayCount / standardTarget) * 100, 100);
                    const isSuccess = newDisplayCount >= standardTarget;
                    
                    // 标准模式进度条更新
                    const standardTrack = document.querySelector(\`.card[data-id="\${id}"] .progress-fill\`);
                    const standardText = document.querySelector(\`.card[data-id="\${id}"] .progress-text span:last-child\`);
                    const standardLabel = document.querySelector(\`.card[data-id="\${id}"] .progress-text span:first-child\`);
                    if (standardTrack) {
                        standardTrack.style.width = \`\${percent}%\`;
                        standardTrack.style.backgroundColor = isSuccess ? 'var(--green)' : counters[idx].color;
                    }
                    if (standardText) {
                        standardText.innerText = \`\${newDisplayCount} / \${standardTarget}\`;
                    }
                    if (standardLabel) {
                        standardLabel.innerText = yTarget > 0 ? '对比昨日' : '进度';
                    }
                }

                // 精简模式进度条更新
                if (cTarget > 0) {
                    const percent = Math.min((newDisplayCount / cTarget) * 100, 100);
                    const isSuccess = newDisplayCount >= cTarget;
                    const compactTrack = document.querySelector(\`.compact-card[data-id="\${id}"] .compact-progress-fill\`);
                    if (compactTrack) {
                        compactTrack.style.width = \`\${percent}%\`;
                        compactTrack.style.backgroundColor = isSuccess ? 'var(--green)' : counters[idx].color;
                    }
                }
                if (yTarget > 0) {
                    const percent = Math.min((newDisplayCount / yTarget) * 100, 100);
                    const isSuccess = newDisplayCount >= yTarget;
                    const compactTrackLeft = document.querySelector(\`.compact-card[data-id="\${id}"] .compact-progress-left-fill\`);
                    if (compactTrackLeft) {
                        compactTrackLeft.style.height = \`\${percent}%\`;
                        compactTrackLeft.style.backgroundColor = isSuccess ? 'var(--green)' : counters[idx].color;
                    }
                }`
  }
];

let error = false;
replacements.forEach((rep, i) => {
  if (!content.includes(rep.old)) {
    console.error('Missing match for replacement index ' + i);
    error = true;
  } else {
    content = content.replace(rep.old, rep.new);
  }
});

if (!error) {
  fs.writeFileSync('index.html', content);
  console.log('Patch applied successfully.');
} else {
  console.log('Failed to apply patch.');
}
