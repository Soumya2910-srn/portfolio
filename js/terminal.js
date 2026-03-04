document.addEventListener('DOMContentLoaded', () => {
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');

    const commands = {
        help: "Available commands: help, about, projects, skills, contact, clear",
        about: "Soumya is a CS student and AI Developer passionate about sustainability and real-world problem solving.",
        projects: "1. AI Event Management Dashboard\n2. Fashion E-commerce Website\n3. ML Mini Projects",
        skills: "C, Java, Python, DSA, Flask, Machine Learning, HTML, CSS, JS",
        contact: "Email: nayaksoumyaranjan514@gmail.com | LinkedIn: linkedin.com/in/soumya",
        clear: "CLEAR"
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const input = terminalInput.value.toLowerCase().trim();
            processCommand(input);
            terminalInput.value = '';
        }
    });

    function processCommand(cmd) {
        if (cmd === '') return;

        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">soumya@portfolio:~$</span> ${cmd}`;
        terminalOutput.appendChild(line);

        const response = document.createElement('div');
        response.className = 'terminal-line';

        if (cmd === 'clear') {
            terminalOutput.innerHTML = '';
            return;
        }

        if (commands[cmd]) {
            response.innerText = commands[cmd];
        } else {
            response.innerText = `Command not found: ${cmd}. Type 'help' for available commands.`;
        }

        terminalOutput.appendChild(response);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
});
