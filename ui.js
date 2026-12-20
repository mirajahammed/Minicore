
/* =====================================
   MiniCore - UI Integration
   Phase 11.4 - Automatic Live Update
===================================== */

// Execution Cycle Counter
let cycleCount = 0;
let lastInstruction = "None";

// Create Assembler
const assembler = new Assembler();

// Create CPU Execution Engine
const engine = new ExecutionEngine(new CPU());

// Store assembled program
let currentProgram = null;


// =====================================
// UI Initialization
// =====================================

console.log("MiniCore UI initialized successfully.");
console.log("Assembler:", assembler);
console.log("Execution Engine:", engine);


// =====================================
// Execution Information
// =====================================

function updateExecutionInfo(instruction = "None", status = "Ready") {

    document.getElementById("executionStatus").textContent = status;

    document.getElementById("currentInstruction").textContent = instruction;

    document.getElementById("cycleCount").textContent = cycleCount;

}


// =====================================
// Assemble Program
// =====================================

function assembleProgram() {

    try {

        const source = document.getElementById("programInput").value;

        const result = assembler.assemble(source);

        currentProgram = result;

        console.log("Assembly Successful!");
        console.log("Machine Code:", result.machineCode);
        console.log("Listing:", result.listing);

        document.getElementById("message").textContent =
            "Program assembled successfully!";

        return result;

    } catch (error) {

        console.error("Assembly Error:", error.message);

        document.getElementById("message").textContent =
            "Assembly Error: " + error.message;

        currentProgram = null;

        return null;
    }
}


// =====================================
// Load Program into CPU
// =====================================

window.loadProgram = function() {

    const result = assembleProgram();

    if (!result) {
        return;
    }

    // Reset previous execution
    engine.reset();

    // Reset Cycle Counter
    cycleCount = 0;
    lastInstruction = "None";

    // Load machine code
    engine.cpu.loadProgram(result.machineCode);

    // Update dashboard
    updateRegisterDisplay();

    updateExecutionInfo("None", "Ready");

    console.log("Program Loaded Successfully!");
    console.log("Loaded Machine Code:", result.machineCode);

    document.getElementById("message").textContent =
        "Program loaded successfully!";

};


// =====================================
// RUN BUTTON
// =====================================

window.runCPU = function() {

    if (!currentProgram) {
        loadProgram();
    }

    if (!currentProgram) return;

    if (engine.cpu.controlUnit.isHalted) {

        updateExecutionInfo(lastInstruction, "Halted");

        return;
    }

    engine.run();

    updateExecutionInfo(lastInstruction, "Running");

    document.getElementById("message").textContent =
        "CPU is running...";

};


// =====================================
// PAUSE BUTTON
// =====================================

window.pauseCPU = function() {

    engine.pause();

    updateRegisterDisplay();

    updateExecutionInfo(lastInstruction, "Paused");

    document.getElementById("message").textContent =
        "CPU paused.";

};


// =====================================
// STEP BUTTON
// =====================================

window.stepCPU = function() {

    if (!currentProgram) {
        loadProgram();
    }

    if (!currentProgram) return;

    const result = engine.singleStep();

    // Update dashboard registers and ALU
    updateRegisterDisplay();

    console.log("Step Execution:", result);

    if (result) {

        cycleCount++;

        lastInstruction = result.instructionName;

        updateExecutionInfo(
            lastInstruction,
            engine.cpu.controlUnit.isHalted ? "Halted" : "Paused"
        );

    } else {

        updateExecutionInfo(lastInstruction, "Halted");

    }

    document.getElementById("message").textContent =
        result
            ? "Executed: " + result.instructionName
            : "CPU Halted.";

};


// =====================================
// Phase 11.4 - Automatic Execution Update
// =====================================

window.handleAutoExecutionUpdate = function(result) {

    if (result) {

        // Increase Cycle Counter
        cycleCount++;

        // Store Current Instruction
        lastInstruction = result.instructionName;

    }

    // Update Registers, ALU and Memory
    updateRegisterDisplay();

    // Update Execution Information
    updateExecutionInfo(
        lastInstruction,
        engine.cpu.controlUnit.isHalted ? "Halted" : "Running"
    );

};


// =====================================
// RESET BUTTON
// =====================================

window.resetCPU = function() {

    engine.reset();

    currentProgram = null;

    // Reset Execution Information
    cycleCount = 0;
    lastInstruction = "None";

    // Update dashboard
    updateRegisterDisplay();

    updateExecutionInfo("None", "Ready");

    document.getElementById("message").textContent =
        "CPU Reset Successfully.";

    console.log("CPU Reset Successfully.");

};


// =====================================
// Connect Dashboard Buttons
// =====================================

document.getElementById("runBtn")
    .addEventListener("click", runCPU);

document.getElementById("pauseBtn")
    .addEventListener("click", pauseCPU);

document.getElementById("stepBtn")
    .addEventListener("click", stepCPU);

document.getElementById("resetBtn")
    .addEventListener("click", resetCPU);


// =====================================
// Execution Speed Control
// =====================================

document.getElementById("speedSelect")
    .addEventListener("change", function() {

        const speed = Number(this.value);

        engine.setSpeed(speed);

        console.log("Execution Speed:", speed, "ms");

    });


// =====================================
// Dashboard Register & ALU Update
// =====================================

function updateRegisterDisplay() {

    const snapshot = engine.cpu.registers.getSnapshot();

    // General Purpose Registers
    document.getElementById("R0").textContent = snapshot.R0.hex;
    document.getElementById("R1").textContent = snapshot.R1.hex;
    document.getElementById("R2").textContent = snapshot.R2.hex;
    document.getElementById("R3").textContent = snapshot.R3.hex;

    // Special Registers
    document.getElementById("PC").textContent = snapshot.PC.hex;
    document.getElementById("IR").textContent = snapshot.IR.hex;

    // CPU Flags
    document.getElementById("flagZ").textContent = snapshot.FLAGS.Z;
    document.getElementById("flagC").textContent = snapshot.FLAGS.C;
    document.getElementById("flagN").textContent = snapshot.FLAGS.N;
    document.getElementById("flagV").textContent = snapshot.FLAGS.V;

    // ALU Status Live Update
    const alu = engine.cpu.alu;

    document.getElementById("aluResult").textContent =
        alu.lastResult.toString(16).toUpperCase().padStart(2, "0");

    document.getElementById("aluOperation").textContent =
        alu.lastOperation || "None";

    // Update Memory Viewer
    updateMemoryDisplay();

}


// =====================================
// Make Function Globally Accessible
// =====================================

window.updateRegisterDisplay = updateRegisterDisplay;


// =====================================
// Phase 11.2 - Memory Viewer Update
// =====================================

function updateMemoryDisplay() {

    const programMemory = engine.cpu.memory.programMemory;
    const dataMemory = engine.cpu.memory.dataMemory;

    const programElement = document.getElementById("programMemory");
    const dataElement = document.getElementById("dataMemory");

    // Program Memory Display
    const programSnapshot = programMemory.getSnapshot();

    if (!currentProgram || currentProgram.machineCode.length === 0) {

        programElement.textContent = "No program loaded.";

    } else {

        let programHTML = `
            <table>
                <tr>
                    <th>Address</th>
                    <th>Instruction (HEX)</th>
                    <th>Binary</th>
                </tr>
        `;

        for (let i = 0; i < currentProgram.machineCode.length; i++) {

            const item = programSnapshot[i];

            programHTML += `
                <tr>
                    <td>${item.address.toString(16).toUpperCase().padStart(2, "0")}</td>
                    <td>${item.hex}</td>
                    <td>${item.binary}</td>
                </tr>
            `;
        }

        programHTML += "</table>";

        programElement.innerHTML = programHTML;
    }


    // Data Memory Display
    const dataSnapshot = dataMemory.getSnapshot();

    const usedMemory = dataSnapshot.filter(item => item.decimal !== 0);

    if (usedMemory.length === 0) {

        dataElement.textContent = "No data stored.";

    } else {

        let dataHTML = `
            <table>
                <tr>
                    <th>Address</th>
                    <th>Value (HEX)</th>
                    <th>Decimal</th>
                </tr>
        `;

        usedMemory.forEach(item => {

            dataHTML += `
                <tr>
                    <td>${item.address.toString(16).toUpperCase().padStart(2, "0")}</td>
                    <td>${item.hex}</td>
                    <td>${item.decimal}</td>
                </tr>
            `;
        });

        dataHTML += "</table>";

        dataElement.innerHTML = dataHTML;
    }

}


// =====================================
// Initial Dashboard Update
// =====================================

updateRegisterDisplay();

updateExecutionInfo("None", "Ready");
