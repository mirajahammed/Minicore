
/* =====================================
   MiniCore - CPU Integration
   8-bit CPU Simulator
===================================== */

class CPU {

    constructor() {

        // Initialize Register File
        this.registers = new RegisterFile();

        // Initialize Memory System
        this.memory = new MemorySystem();

        // Initialize ALU
        this.alu = new ALU();

        // Initialize Control Unit
        this.controlUnit = new ControlUnit();

    }

    // Program Counter Access
    get PC() {
        return this.registers.PC;
    }

    set PC(value) {
        this.registers.write("PC", value);
    }

    // Instruction Register Access
    get IR() {
        return this.registers.IR;
    }

    set IR(value) {
        this.registers.write("IR", value);
    }

    // Load Machine Code
    loadProgram(machineCode) {

        this.memory.programMemory.loadProgram(machineCode);

        this.registers.reset();

        this.alu.reset();

        this.controlUnit.reset();

    }

    // Execute One Instruction Cycle
    step() {

        return this.controlUnit.runCycle(this);

    }

    // Reset CPU
    reset() {

        this.registers.reset();

        this.memory.reset();

        this.alu.reset();

        this.controlUnit.reset();

    }

}

// Make CPU Accessible
window.CPU = CPU;
