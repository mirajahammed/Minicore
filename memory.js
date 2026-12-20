
class ProgramMemory {
    constructor(size = 256) {
        this.size = size;
        this.memory = new Array(size).fill(0);
    }

    validateAddress(address) {
        if (!Number.isInteger(address) ||
            address < 0 ||
            address >= this.size) {
            throw new Error("Invalid program memory address: " + address);
        }
    }

    write(address, instruction) {
        this.validateAddress(address);

        if (!Number.isInteger(instruction) ||
            instruction < 0 ||
            instruction > 65535) {
            throw new Error("Instruction must be a 16-bit value.");
        }

        this.memory[address] = instruction;
    }

    read(address) {
        this.validateAddress(address);
        return this.memory[address];
    }

    loadProgram(instructions) {
        if (instructions.length > this.size) {
            throw new Error("Program exceeds memory capacity.");
        }

        this.reset();

        for (let i = 0; i < instructions.length; i++) {
            this.write(i, instructions[i]);
        }
    }

    reset() {
        this.memory.fill(0);
    }

    getSnapshot() {
        return this.memory.map((value, address) => ({
            address: address,
            decimal: value,
            binary: value.toString(2).padStart(16, "0"),
            hex: value.toString(16).toUpperCase().padStart(4, "0")
        }));
    }
}


class DataMemory {
    constructor(size = 256) {
        this.size = size;
        this.memory = new Array(size).fill(0);
    }

    validateAddress(address) {
        if (!Number.isInteger(address) ||
            address < 0 ||
            address >= this.size) {
            throw new Error("Invalid data memory address: " + address);
        }
    }

    write(address, value) {
        this.validateAddress(address);

        if (!Number.isInteger(value) ||
            value < 0 ||
            value > 255) {
            throw new Error("Data must be an 8-bit value (0-255).");
        }

        this.memory[address] = value;
    }

    read(address) {
        this.validateAddress(address);
        return this.memory[address];
    }

    reset() {
        this.memory.fill(0);
    }

    getSnapshot() {
        return this.memory.map((value, address) => ({
            address: address,
            decimal: value,
            binary: value.toString(2).padStart(8, "0"),
            hex: value.toString(16).toUpperCase().padStart(2, "0")
        }));
    }
}


class MemorySystem {
    constructor() {
        this.programMemory = new ProgramMemory(256);
        this.dataMemory = new DataMemory(256);
    }

    reset() {
        this.programMemory.reset();
        this.dataMemory.reset();
    }
}

window.ProgramMemory = ProgramMemory;
window.DataMemory = DataMemory;
window.MemorySystem = MemorySystem;
