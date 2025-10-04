document.addEventListener('DOMContentLoaded', () => {
    const runButton = document.getElementById('run-simulation-btn');
    const outputContainer = document.getElementById('simulation-output');
    const initPart = document.getElementById('sim-init');
    const condPart = document.getElementById('sim-cond');
    const updatePart = document.getElementById('sim-update');
    const outputBox = document.getElementById('sim-output-box');
    const varDisplay = document.getElementById('sim-variable-display');
    const logText = document.getElementById('sim-log');

    let simulationTimeout;

    const highlightElement = (el) => el.classList.add('sim-highlight');
    const unhighlightElement = (el) => el.classList.remove('sim-highlight');

    const clearUI = () => {
        clearTimeout(simulationTimeout);
        outputContainer.innerHTML = '';
        logText.innerHTML = '<p class="text-gray-500">מחכה להפעלה...</p>';
        varDisplay.innerHTML = '<span class="text-gray-500">i = ?</span>';
        [initPart, condPart, updatePart, outputBox].forEach(unhighlightElement);
        runButton.disabled = false;
    };

    const logMessage = (message) => {
        logText.innerHTML = `<p class="log-entry">${message}</p>`;
    };

    const runSimulation = () => {
        clearUI();
        runButton.disabled = true;

        let steps = [];
        
        // 1. Initialization step
        steps.push(() => {
            highlightElement(initPart);
            logMessage('שלב 1: <strong>אתחול</strong>. המשתנה i מקבל ערך 2.');
            varDisplay.innerHTML = `i = <span class="text-yellow-300">2</span>`;
        });
        steps.push(() => unhighlightElement(initPart));

        // Loop through and create steps for each iteration
        for (let i = 2; i <= 10; i += 2) {
            // 2. Condition check (true)
            steps.push(() => {
                highlightElement(condPart);
                logMessage(`שלב 2: <strong>בדיקת תנאי</strong>. האם 10 >= ${i}? <span class="text-green-400 font-bold">אמת</span>.`);
                varDisplay.innerHTML = `i = <span class="text-yellow-300">${i}</span>`;
            });
            steps.push(() => unhighlightElement(condPart));

            // 3. Body execution
            steps.push(() => {
                highlightElement(outputBox);
                logMessage(`שלב 3: <strong>ביצוע גוף הלולאה</strong>. מדפיסים את ${i}.`);
            });
            steps.push(() => {
                const numberSpan = document.createElement('span');
                numberSpan.textContent = i;
                numberSpan.className = 'output-number text-yellow-300';
                outputContainer.appendChild(numberSpan);
                unhighlightElement(outputBox);
            });

            // 4. Update
            steps.push(() => {
                highlightElement(updatePart);
                logMessage(`שלב 4: <strong>קידום</strong>. הערך של i מתעדכן מ-${i} ל-${i + 2}.`);
            });
            steps.push(() => {
                unhighlightElement(updatePart);
                varDisplay.innerHTML = `i = <span class="text-yellow-300">${i + 2}</span>`;
            });
        }

        // Final condition check (false)
        const finalI = 12;
        steps.push(() => {
            highlightElement(condPart);
            logMessage(`שלב 2: <strong>בדיקת תנאי</strong>. האם 10 >= ${finalI}? <span class="text-red-400 font-bold">שקר</span>.`);
        });

        // End of loop
        steps.push(() => {
            unhighlightElement(condPart);
            logMessage('התנאי לא התקיים. <strong>הלולאה מסתיימת.</strong>');
            runButton.disabled = false;
        });

        // Execute steps
        let stepIndex = 0;
        function processNextStep() {
            if (stepIndex < steps.length) {
                steps[stepIndex]();
                stepIndex++;
                simulationTimeout = setTimeout(processNextStep, 1200);
            }
        }
        processNextStep();
    };
    
    runButton.addEventListener('click', runSimulation);
});

