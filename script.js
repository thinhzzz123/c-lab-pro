let editor; 
let currentExerciseId = Object.keys(exercises)[0]; 

require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.41.0/min/vs' }});
require(['vs/editor/editor.main'], function() {
    editor = monaco.editor.create(document.getElementById('editor'), {
        language: 'c', theme: 'vs-dark', automaticLayout: true, fontSize: 16, minimap: { enabled: false }
    });
    renderMenu();
    loadExercise(currentExerciseId); 
});

// HÀM CHUYỂN ĐỔI NGÔN NGỮ
function changeLanguage() {
    const lang = document.getElementById('langSelect').value;
    monaco.editor.setModelLanguage(editor.getModel(), lang); 
    loadExercise(currentExerciseId); 
}

function renderMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';
    const categories = [...new Set(Object.values(exercises).map(e => e.category))];
    
    categories.forEach((cat, index) => {
        const header = document.createElement('div');
        header.className = 'category-header';
        header.innerHTML = `${cat} <span>▼</span>`;
        
        const content = document.createElement('div');
        content.className = 'category-content';
        if (index === 0) { content.classList.add('open'); header.innerHTML = `${cat} <span>▲</span>`; }
        
        for (const [id, exe] of Object.entries(exercises)) {
            if (exe.category === cat) {
                content.innerHTML += `<div class="exe-item" id="menu-${id}" onclick="loadExercise('${id}')">${exe.title}</div>`;
            }
        }
        
        header.onclick = () => {
            const isOpen = content.classList.contains('open');
            document.querySelectorAll('.category-content').forEach(el => el.classList.remove('open'));
            document.querySelectorAll('.category-header span').forEach(el => el.innerText = '▼');
            if (!isOpen) { content.classList.add('open'); header.querySelector('span').innerText = '▲'; }
        };
        container.appendChild(header); container.appendChild(content);
    });
}

function loadExercise(id) {
    document.querySelectorAll('.exe-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`menu-${id}`).classList.add('active');
    
    currentExerciseId = id;
    const exe = exercises[id];
    const lang = document.getElementById('langSelect').value;
    
    document.getElementById('exe-title').innerText = exe.title;
    document.getElementById('exe-desc').innerText = exe.desc;


    if (lang === 'cpp' && exe.initCodeCpp) {
        editor.setValue(exe.initCodeCpp);
    } else {
        editor.setValue(exe.initCode);
    }
    
    const tbody = document.getElementById('testBody');
    tbody.innerHTML = '';
    exe.tests.forEach(tc => {
        tbody.innerHTML += `
            <tr>
                <td>${tc.input.replace(/\n/g, '<br>')}</td>
                <td>${tc.expected.replace(/\n/g, '<br>')}</td>
                <td class="got-cell">-</td>
                <td class="status-icon">-</td>
            </tr>`;
    });
    document.getElementById('errorLog').style.display = 'none';
    document.getElementById('finalBanner').style.display = 'none';
}

async function runTests() {
    const btn = document.getElementById('runBtn');
    const errorLog = document.getElementById('errorLog');
    const finalBanner = document.getElementById('finalBanner');
    const gotCells = document.querySelectorAll('.got-cell');
    const statusIcons = document.querySelectorAll('.status-icon');
    
    btn.innerText = "⏳ Đang chấm..."; btn.disabled = true;
    errorLog.style.display = 'none'; finalBanner.style.display = 'none';
    finalBanner.style.backgroundColor = ''; finalBanner.style.color = ''; finalBanner.style.borderColor = '';

    const exe = exercises[currentExerciseId];
    const lang = document.getElementById('langSelect').value;
    
    const autoHeadersC = "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <math.h>\n#include <stdbool.h>\n\n";
    const autoHeadersCpp = "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <cmath>\nusing namespace std;\n\n";
    
    const headers = lang === 'cpp' ? autoHeadersCpp : autoHeadersC;
    const mainCode = (lang === 'cpp' && exe.hiddenMainCpp) ? exe.hiddenMainCpp : exe.hiddenMain;
    
    const fullCodeToCompile = headers + editor.getValue() + "\n\n" + mainCode;

    let publicPassed = true, hiddenPassed = true, isServerError = false;

   
    for (let i = 0; i < exe.tests.length; i++) {
        gotCells[i].innerText = "Đang chạy...";
        try {
            const response = await fetch("http://localhost:3000/compile", {
                method: "POST", headers: { "Content-Type": "application/json" },
             
                body: JSON.stringify({ code: fullCodeToCompile, input: exe.tests[i].input, language: lang })
            });
            const result = await response.json();

            if (!result.success) {
                errorLog.innerHTML = `<strong>${result.errorType}</strong>\n${result.output}`;
                errorLog.style.display = 'block';
                gotCells[i].innerText = "Lỗi!";
                statusIcons[i].innerHTML = '<span class="fail-icon">✘</span>';
                statusIcons[i].parentNode.style.backgroundColor = '#f8d7da';
                publicPassed = false; isServerError = true; break; 
            }

            const expected = exe.tests[i].expected.trim();
            const got = (result.output || "").trim();
            gotCells[i].innerHTML = got.replace(/\n/g, '<br>');

            if(expected.replace(/\s+/g, ' ') === got.replace(/\s+/g, ' ')) {
                statusIcons[i].innerHTML = '<span class="pass-icon">✔</span>';
                statusIcons[i].parentNode.style.backgroundColor = '#d1e7dd';
            } else {
                statusIcons[i].innerHTML = '<span class="fail-icon">✘</span>';
                statusIcons[i].parentNode.style.backgroundColor = '#f8d7da';
                publicPassed = false;
            }
        } catch (error) {
            errorLog.innerHTML = "Lỗi kết nối Server: Hãy chắc chắn bạn đã bật node server.js"; 
            errorLog.style.display = 'block';
            publicPassed = false; isServerError = true; break;
        }
    }


    if (publicPassed && !isServerError && exe.hiddenTests && exe.hiddenTests.length > 0) {
        btn.innerText = "🕵️ Đang chạy Test Ẩn...";
        for (let i = 0; i < exe.hiddenTests.length; i++) {
            try {
                const response = await fetch("http://localhost:3000/compile", {
                    method: "POST", headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ code: fullCodeToCompile, input: exe.hiddenTests[i].input, language: lang })
                });
                const result = await response.json();
                if (!result.success) { hiddenPassed = false; break; }
                const expected = exe.hiddenTests[i].expected.trim();
                const got = (result.output || "").trim();
                if(expected.replace(/\s+/g, ' ') !== got.replace(/\s+/g, ' ')) { hiddenPassed = false; break; }
            } catch (error) { hiddenPassed = false; break; }
        }
    }

    if (!isServerError) {
        finalBanner.style.display = 'block';
        if (publicPassed && hiddenPassed) {
            finalBanner.className = 'result-banner banner-pass';
            finalBanner.innerHTML = '🎉 Accepted! Code của bạn cực kỳ chính xác!';
        } else if (publicPassed && !hiddenPassed) {
            finalBanner.className = 'result-banner banner-fail';
            finalBanner.innerHTML = '⚠️ Wrong Answer! Đừng lách code chứ!Bạn đã sai ở các Testcase ẩn!';
            finalBanner.style.backgroundColor = '#fff3cd'; finalBanner.style.color = '#856404'; finalBanner.style.borderColor = '#ffeeba';
        } else {
            finalBanner.className = 'result-banner banner-fail';
            finalBanner.innerHTML = '✘ Failed! Code của bạn in ra sai kết quả. Hãy kiểm tra lại logic.';
        }
    }

    btn.innerText = "▶ Chạy Test (Run Tests)"; btn.disabled = false;
}