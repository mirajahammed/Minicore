
/* =====================================
   MiniCore - Register File
   8-bit CPU Simulator
===================================== */

class RegisterFile {

    constructor() {

        // Four 8-bit General Purpose Registers
        this.registers = {
            R0: 0,
            R1: 0,
            R2: 0,
            R3: 0
        };

        // Program Counter (8-bit)
        this.PC = 0;

        // Instruction Register (16-bit)
        this.IR = 0;

        // CPU Status Flags
        this.flags = {
            Z: 0,  // Zero Flag
            C: 0,  // Carry Flag
            N: 0,  // Negative Flag
            V: 0   // Overflow Flag
        };
    }


    // Reset all registers
    reset() {

        for (let name in this.registers) {
            this.registers[name] = 0;
        }

        this.PC = 0;
        this.IR = 0;

        this.flags = {
            Z: 0,
            C: 0,
            N: 0,
            V: 0
        };
    }


    // Read register value
    read(name) {

        name = name.toUpperCase();

        if (name in this.registers) {
            return this.registers[name];
        }

        if (name === "PC") return this.PC;

        if (name === "IR") return this.IR;

        if (name === "FLAGS") {
            return (
                this.flags.Z |
                (this.flags.C << 1) |
                (this.flags.N << 2) |
                (this.flags.V << 3)
            );
        }

        throw new Error("Invalid register: " + name);
    }


    // Write data into register
    write(name, value) {

        name = name.toUpperCase();

        if (!Number.isInteger(value)) {
            throw new Error("Register value must be an integer.");
        }

        if (name in this.registers) {

            if (value < 0 || value > 255) {
                throw new Error("8-bit register value must be between 0 and 255.");
            }

            this.registers[name] = value;
            return;
        }

        if (name === "PC") {

            if (value < 0 || value > 255) {
                throw new Error("PC value must be between 0 and 255.");
            }

            this.PC = value;
            return;
        }

        if (name === "IR") {

            if (value < 0 || value > 65535) {
                throw new Error("IR value must be between 0 and 65535.");
            }

            this.IR = value;
            return;
        }

        if (name === "FLAGS") {

            if (value < 0 || value > 15) {
                throw new Error("FLAGS value must be between 0 and 15.");
            }

            this.flags.Z = value & 1;
            this.flags.C = (value >> 1) & 1;
            this.flags.N = (value >> 2) & 1;
            this.flags.V = (value >> 3) & 1;

            return;
        }

        throw new Error("Invalid register: " + name);
    }


    // Increment Program Counter
    incrementPC() {

        this.PC = (this.PC + 1) & 0xFF;
    }


    // Update CPU flags
    setFlags({ Z, C, N, V }) {

        if (Z !== undefined) this.flags.Z = Z ? 1 : 0;
        if (C !== undefined) this.flags.C = C ? 1 : 0;
        if (N !== undefined) this.flags.N = N ? 1 : 0;
        if (V !== undefined) this.flags.V = V ? 1 : 0;
    }


    // Read a particular flag
    getFlag(name) {

        name = name.toUpperCase();

        if (!(name in this.flags)) {
            throw new Error("Invalid flag: " + name);
        }

        return this.flags[name];
    }


    // Convert value into 8-bit binary
    toBinary(value, bits = 8) {

        return value.toString(2).padStart(bits, "0");
    }


    // Convert value into hexadecimal
    toHex(value, bits = 2) {

        return value.toString(16)
            .toUpperCase()
            .padStart(bits, "0");
    }


    // Get complete register information
    getSnapshot() {

        const result = {};

        for (let name in this.registers) {

            const value = this.registers[name];

            result[name] = {
                decimal: value,
                binary: this.toBinary(value, 8),
                hex: this.toHex(value, 2)
            };
        }

        result.PC = {
            decimal: this.PC,
            binary: this.toBinary(this.PC, 8),
            hex: this.toHex(this.PC, 2)
        };

        result.IR = {
            decimal: this.IR,
            binary: this.toBinary(this.IR, 16),
            hex: this.toHex(this.IR, 4)
        };

        result.FLAGS = { ...this.flags };

        return result;
    }
}


// Make RegisterFile accessible to other JS files
window.RegisterFile = RegisterFile;
