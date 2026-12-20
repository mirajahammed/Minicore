
/* =====================================
   MiniCore - 8-bit ALU
   Arithmetic Logic Unit
===================================== */

class ALU {

    constructor() {
        this.lastResult = 0;
        this.lastOperation = null;
        this.lastFlags = {
            Z: 0,
            C: 0,
            N: 0,
            V: 0
        };
    }

    // Validate 8-bit input
    validate(value, name) {

        if (!Number.isInteger(value) || value < 0 || value > 255) {
            throw new Error(
                name + " must be an 8-bit unsigned integer (0-255)."
            );
        }
    }

    // Main ALU Execution Function
    execute(operation, a, b = 0) {

        this.validate(a, "Input A");
        this.validate(b, "Input B");

        operation = operation.toUpperCase();

        let result = 0;
        let carry = 0;
        let overflow = 0;

        switch (operation) {

            // ADDITION
            case "ADD": {

                const sum = a + b;

                result = sum & 0xFF;
                carry = sum > 255 ? 1 : 0;

                overflow =
                    ((~(a ^ b) & (a ^ result) & 0x80) !== 0)
                    ? 1 : 0;

                break;
            }

            // SUBTRACTION
            case "SUB": {

                const difference = a - b;

                result = difference & 0xFF;

                // Carry = 1 means no borrow
                carry = a >= b ? 1 : 0;

                overflow =
                    (((a ^ b) & (a ^ result) & 0x80) !== 0)
                    ? 1 : 0;

                break;
            }

            // INCREMENT
            case "INC": {

                const sum = a + 1;

                result = sum & 0xFF;
                carry = sum > 255 ? 1 : 0;
                overflow = a === 127 ? 1 : 0;

                break;
            }

            // DECREMENT
            case "DEC": {

                result = (a - 1) & 0xFF;

                // Carry = 1 means no borrow
                carry = a > 0 ? 1 : 0;
                overflow = a === 128 ? 1 : 0;

                break;
            }

            // BITWISE AND
            case "AND": {

                result = a & b;
                break;
            }

            // BITWISE OR
            case "OR": {

                result = a | b;
                break;
            }

            // BITWISE XOR
            case "XOR": {

                result = a ^ b;
                break;
            }

            // BITWISE NOT
            case "NOT": {

                result = (~a) & 0xFF;
                break;
            }

            // SHIFT LEFT
            case "SHL": {

                const shift = b === 0 ? 1 : b;

                if (shift > 8) {
                    throw new Error("Shift amount must be between 1 and 8.");
                }

                carry = (a >> (8 - shift)) & 1;
                result = (a << shift) & 0xFF;

                break;
            }

            // SHIFT RIGHT
            case "SHR": {

                const shift = b === 0 ? 1 : b;

                if (shift > 8) {
                    throw new Error("Shift amount must be between 1 and 8.");
                }

                carry = (a >> (shift - 1)) & 1;
                result = a >>> shift;

                break;
            }

            default:

                throw new Error(
                    "Unsupported ALU operation: " + operation
                );
        }

        // Calculate Zero Flag
        const zero = result === 0 ? 1 : 0;

        // Calculate Negative Flag
        const negative = (result & 0x80) !== 0 ? 1 : 0;

        // Save flags
        const flags = {
            Z: zero,
            C: carry,
            N: negative,
            V: overflow
        };

        // Save last operation information
        this.lastResult = result;
        this.lastOperation = operation;
        this.lastFlags = { ...flags };

        // Return execution information
        return {
            operation: operation,
            inputA: a,
            inputB: b,
            result: result,
            binary: result.toString(2).padStart(8, "0"),
            hex: result.toString(16).toUpperCase().padStart(2, "0"),
            flags: flags
        };
    }

    // Get last ALU result
    getLastResult() {
        return this.lastResult;
    }

    // Get last flags
    getFlags() {
        return { ...this.lastFlags };
    }

    // Reset ALU
    reset() {

        this.lastResult = 0;
        this.lastOperation = null;

        this.lastFlags = {
            Z: 0,
            C: 0,
            N: 0,
            V: 0
        };
    }
}


// Make ALU accessible to other JS files
window.ALU = ALU;
