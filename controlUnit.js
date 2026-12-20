
class ControlUnit {
    constructor() {
        this.currentInstruction = null;
        this.isHalted = false;
        this.cycleCount = 0;
    }

  
fetch(cpu) {

    // Get instruction address from PC
    const address = cpu.PC;

    // Read instruction from Program Memory
    const instruction = cpu.memory.programMemory.read(address);

    // Store instruction in Instruction Register
    cpu.IR = instruction;

    // Increment PC (8-bit)
    cpu.PC = (cpu.PC + 1) & 0xFF;

    // Return fetched instruction
    return instruction;
}


    decode(instruction) {
        const decoded = decodeInstruction(instruction);

        this.currentInstruction = decoded;

        return decoded;
    }

generateControlSignals(decoded) {

    const operation = decoded.instructionName;

    const signals = {
        regWrite: false,
        memoryRead: false,
        memoryWrite: false,
        aluEnable: false,
        pcJump: false,
        conditionalJump: false,
        halt: false
    };

    switch (operation) {

        case "LOAD":
        case "MOV":
        case "READ":

            signals.regWrite = true;
            break;

        case "ADD":
        case "SUB":
        case "AND":
        case "OR":
        case "XOR":
        case "NOT":
        case "INC":
        case "DEC":
        case "SHL":
        case "SHR":

            signals.regWrite = true;
            signals.aluEnable = true;
            break;

        case "STORE":

            signals.memoryWrite = true;
            break;

        case "JMP":

            signals.pcJump = true;
            break;

        case "JZ":

            signals.conditionalJump = true;
            break;

        case "HLT":

            signals.halt = true;
            break;

        default:

            throw new Error(
                "Unknown instruction: " + operation
            );
    }

    if (operation === "READ") {
        signals.memoryRead = true;
    }

    return signals;
}

    

execute(cpu, instruction) {

    const decoded = this.decode(instruction);

    const operation = decoded.instructionName;

    const dest = decoded.destName;
    const source = decoded.sourceName;

    let result = null;

    switch (operation) {

        // LOAD Immediate Value
        case "LOAD":

            cpu.registers.write(dest, decoded.operand);

            result = decoded.operand;

            break;

        // MOV Register to Register
        case "MOV":

            result = cpu.registers.read(source);

            cpu.registers.write(dest, result);

            break;

        // Arithmetic and Logic Operations
        case "ADD":
        case "SUB":
        case "AND":
        case "OR":
        case "XOR":

            result = cpu.alu.execute(
                operation,
                cpu.registers.read(dest),
                cpu.registers.read(source)
            );

            cpu.registers.write(dest, result.result);

            cpu.registers.setFlags(result.flags);

            result = result.result;

            break;

        // Single Register ALU Operations
        case "NOT":
        case "INC":
        case "DEC":

            result = cpu.alu.execute(
                operation,
                cpu.registers.read(dest)
            );

            cpu.registers.write(dest, result.result);

            cpu.registers.setFlags(result.flags);

            result = result.result;

            break;

        // Shift Operations
        case "SHL":
        case "SHR":

            result = cpu.alu.execute(
                operation,
                cpu.registers.read(dest),
                decoded.operand
            );

            cpu.registers.write(dest, result.result);

            cpu.registers.setFlags(result.flags);

            result = result.result;

            break;

        // STORE Register Value into Data Memory
        case "STORE":

            cpu.memory.dataMemory.write(
                decoded.operand,
                cpu.registers.read(source)
            );

            result = cpu.registers.read(source);

            break;

        // READ Data Memory into Register
        case "READ":

            result = cpu.memory.dataMemory.read(
                decoded.operand
            );

            cpu.registers.write(dest, result);

            break;

        // Unconditional Jump
        case "JMP":

            cpu.PC = decoded.operand;

            break;

        // Jump if Zero Flag is Set
        case "JZ":

            if (cpu.registers.getFlag("Z") === 1) {

                cpu.PC = decoded.operand;

            }

            break;

        // Halt CPU
        case "HLT":

            this.isHalted = true;

            break;

        default:

            throw new Error(
                "Instruction execution not implemented: " + operation
            );
    }

    this.cycleCount++;

    return {
        ...decoded,
        result: result,
        flags: cpu.registers.getSnapshot().FLAGS
    };
}



    runCycle(cpu) {
        if (this.isHalted) {
            return null;
        }

        const instruction = this.fetch(cpu);

        const decoded = this.execute(cpu, instruction);

        if (decoded.instructionName === "HLT") {
            this.isHalted = true;
        }

        return decoded;
    }

    reset() {
        this.currentInstruction = null;
        this.isHalted = false;
        this.cycleCount = 0;
    }
}

window.ControlUnit = ControlUnit;
