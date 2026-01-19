function finalOutput() {
    try {
        let htmlCode = document.getElementById("html-Input").value;
        let cssCode = document.getElementById("css-Input").value;
        let jsCode = document.getElementById("js-Input").value;

        let outputCode = document.getElementById("codeExecutionOutput");
        
        let fullCode = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${cssCode}</style>
            </head>
            <body>
                ${htmlCode}
                <script>
                    try {
                        ${jsCode}
                    } catch(e) {
                        document.body.innerHTML += '<div style="color:red;padding:10px;border:1px solid red;margin:10px;">JavaScript Error: ' + e.message + '</div>';
                    }
                </script>
            </body>
            </html>
        `;
        
        outputCode.src = "data:text/html;charset=utf-8," + encodeURIComponent(fullCode);
    } catch(e) {
        console.error('Error in finalOutput:', e);
    }
}

function copyCode(elementId) {
    const element = document.getElementById(elementId);
    element.select();
    document.execCommand('copy');
    
    const btn = event.target.closest('button');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-check"></i>';
    btn.classList.add('btn-success');
    
    showToast('Code copied to clipboard!');
    
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('btn-success');
    }, 1000);
}

function clearCode(elementId) {
    document.getElementById(elementId).value = '';
    finalOutput();
}

function clearAll() {
    if (confirm('Are you sure you want to clear all code?')) {
        document.getElementById('html-Input').value = '';
        document.getElementById('css-Input').value = '';
        document.getElementById('js-Input').value = '';
        finalOutput();
        showToast('All code cleared!', 'warning');
    }
}

function downloadCode() {
    const htmlCode = document.getElementById('html-Input').value;
    const cssCode = document.getElementById('css-Input').value;
    const jsCode = document.getElementById('js-Input').value;
    
    if (!htmlCode && !cssCode && !jsCode) {
        showToast('No code to download!', 'warning');
        return;
    }
    
    const fullCode = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code Editor Output</title>
    <style>
${cssCode}
    </style>
</head>
<body>
${htmlCode}
    <script>
${jsCode}
    </script>
</body>
</html>`;
    
    const blob = new Blob([fullCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code-editor-${new Date().toISOString().slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Code downloaded successfully!');
}

function openInNewTab() {
    const htmlCode = document.getElementById('html-Input').value;
    const cssCode = document.getElementById('css-Input').value;
    const jsCode = document.getElementById('js-Input').value;
    
    const fullCode = `<!DOCTYPE html>
<html>
<head>
    <style>${cssCode}</style>
</head>
<body>
${htmlCode}
    <script>${jsCode}</script>
</body>
</html>`;
    
    const newWindow = window.open();
    newWindow.document.write(fullCode);
    newWindow.document.close();
}

// Dark mode toggle with smooth transition
document.getElementById('flexSwitchBox').addEventListener('change', function() {
    document.body.classList.toggle('dark-mode');
    const icon = document.getElementById('theme-icon');
    icon.className = this.checked ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    
    // Save preference
    localStorage.setItem('darkMode', this.checked);
});

// Load saved theme preference
window.addEventListener('load', function() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    const toggle = document.getElementById('flexSwitchBox');
    const icon = document.getElementById('theme-icon');
    
    if (darkMode) {
        document.body.classList.add('dark-mode');
        toggle.checked = true;
        icon.className = 'bi bi-moon-fill';
    }
});

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
    toast.style.zIndex = '9999';
    toast.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-check-circle-fill me-2"></i>
            ${message}
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}
