
class Assembler {
    parseNumber(value) {
        const text = value.trim().toUpperCase();

        let number;

        if (/^0X[0-9A-F]+$/.test(text)) {
            number = parseInt(text, 16);
        } else if (/^0B[01]+$/.test(text)) {
            number = parseInt(text.slice(2), 2);
        } else if (/^\d+$/.test(text)) {
            number = parseInt(text, 10);
        } else {
            throw new Error("Invalid number: " + value);
        }

        if (!Number.isSafeInteger(number)) {
            throw new Error("Invalid numeric value: " + value);
        }

        return number;
    }

    parseRegister(name) {
        const register = name.trim().toUpperCase();

        if (!(register in REGISTER_CODES)) {
            throw new Error("Invalid register: " + name);
        }

        return REGISTER_CODES[register];
    }

    parseSource(source) {
        const labels = {};
        const instructions = [];
        const lines = source.split(/\r?\n/);

        for (let i = 0; i < lines.length; i++) {
            let line = lines[i]
                .replace(/;.*/, "")
                .replace(/#.*/, "")
                .trim();

            if (line === "") continue;

            const labelMatch = line.match(
                /^([A-Za-z_][A-Za-z0-9_]*):/
            );

            if (labelMatch) {
                const label = labelMatch[1].toUpperCase();

                if (label in labels) {
                    throw new Error(
                        "Line " + (i + 1) +
                        ": Duplicate label " + label
                    );
                }

                labels[label] = instructions.length;
                line = line.slice(labelMatch[0].length).trim();

                if (line === "") continue;
            }

            instructions.push({
                line: i + 1,
                text: line
            });
        }

        return { labels, instructions };
    }

    resolveOperand(value, labels) {
        const name = value.trim().toUpperCase();

        if (name in labels) {
            return labels[name];
        }

        return this.parseNumber(value);
    }

    encodeLine(text, labels) {
        const parts = text.trim().split(/[\s,]+/);
        const operation = parts[0].toUpperCase();
        const args = parts.slice(1);

        const opcode = operation === "JZ"
    ? INSTRUCTION_SET.JMP
    : INSTRUCTION_SET[operation];

        if (opcode === undefined) {
            throw new Error("Unknown instruction: " + operation);
        }

        let dest = 0;
        let source = 0;
        let operand = 0;

        const requireArgs = count => {
            if (args.length !== count) {
                throw new Error(
                    operation + " requires " + count +
                    " operand(s)."
                );
            }
        };

        switch (operation) {
            case "LOAD":
                requireArgs(2);
                dest = this.parseRegister(args[0]);
                operand = this.parseNumber(args[1]);
                break;

            case "MOV":
            case "ADD":
            case "SUB":
            case "AND":
            case "OR":
            case "XOR":
                requireArgs(2);
                dest = this.parseRegister(args[0]);
                source = this.parseRegister(args[1]);
                break;

            case "NOT":
            case "INC":
            case "DEC":
                requireArgs(1);
                dest = this.parseRegister(args[0]);
                break;

            case "SHL":
            case "SHR":
                requireArgs(2);
                dest = this.parseRegister(args[0]);
                operand = this.parseNumber(args[1]);

                if (operand < 1 || operand > 8) {
                    throw new Error(
                        "Shift amount must be between 1 and 8."
                    );
                }
                break;

            case "STORE":
                requireArgs(2);
                source = this.parseRegister(args[0]);
                operand = this.parseNumber(args[1]);
                break;

            case "READ":
                requireArgs(2);
                dest = this.parseRegister(args[0]);
                operand = this.parseNumber(args[1]);
                break;

            case "JMP":
                requireArgs(1);
                operand = this.resolveOperand(args[0], labels);
                break;

            case "JZ":
                requireArgs(1);
                dest = 1;
                operand = this.resolveOperand(args[0], labels);
                break;

            case "HLT":
                requireArgs(0);
                break;
        }

        return encodeInstruction(opcode, dest, source, operand);
    }

    assemble(source) {
        const parsed = this.parseSource(source);
        const machineCode = [];
        const listing = [];

        for (let i = 0; i < parsed.instructions.length; i++) {
            const item = parsed.instructions[i];

            try {
                const code = this.encodeLine(
                    item.text,
                    parsed.labels
                );

                machineCode.push(code);

                listing.push({
                    address: i,
                    assembly: item.text,
                    decimal: code,
                    binary: code.toString(2).padStart(16, "0"),
                    hex: code.toString(16).toUpperCase().padStart(4, "0")
                });

            } catch (error) {
                throw new Error(
                    "Line " + item.line + ": " + error.message
                );
            }
        }

        if (machineCode.length > 256) {
            throw new Error("Program exceeds 256 instructions.");
        }

        return {
            machineCode,
            listing,
            labels: { ...parsed.labels }
        };
    }
}

window.Assembler = Assembler;
