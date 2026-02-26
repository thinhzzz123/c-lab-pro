const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { exec } = require('child_process');
const os = require('os');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json()); 

app.post('/compile', (req, res) => {
    
    const { code, input, language } = req.body; 
    
  
    const ext = language === 'cpp' ? '.cpp' : '.c';
    const compiler = language === 'cpp' ? 'g++' : 'gcc';
    
    const tempDir = os.tmpdir();
    const fileName = path.join(tempDir, `temp${ext}`); 
    const inputFile = path.join(tempDir, 'input.txt'); 
    const execName = os.platform() === 'win32' ? path.join(tempDir, 'temp.exe') : path.join(tempDir, 'temp.out');

    fs.writeFileSync(fileName, code);
    fs.writeFileSync(inputFile, input || ""); 

    const compileCommand = `${compiler} "${fileName}" -o "${execName}" -lm`;

    exec(compileCommand, (error, stdout, stderr) => {
        if (error) {
            return res.json({ success: false, errorType: 'Compilation Error', output: stderr });
        }

        exec(`"${execName}" < "${inputFile}"`, { timeout: 2000 }, (runError, runStdout, runStderr) => {
            if (fs.existsSync(fileName)) fs.unlinkSync(fileName);
            if (fs.existsSync(inputFile)) fs.unlinkSync(inputFile);
            if (fs.existsSync(execName)) fs.unlinkSync(execName);

            if (runError) {
                if (runError.killed) return res.json({ success: false, errorType: 'Time Limit Exceeded ⏱️', output: 'Chương trình lặp vô hạn hoặc chạy quá 2 giây.' });
                return res.json({ success: false, errorType: 'Runtime Error 💥', output: runStderr || runError.message });
            }
            res.json({ success: true, output: runStdout });
        });
    });
});


const PORT = process.env.PORT || 3000; 

app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại port ${PORT}`);
});