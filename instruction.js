
const INSTRUCTION_SET = {
    LOAD:  0b0000,
    MOV:   0b0001,
    ADD:   0b0010,
    SUB:   0b0011,
    AND:   0b0100,
    OR:    0b0101,
    XOR:   0b0110,
    NOT:   0b0111,
    INC:   0b1000,
    DEC:   0b1001,
    SHL:   0b1010,
    SHR:   0b1011,
    STORE: 0b1100,
    READ:  0b1101,
    JMP:   0b1110,
    HLT:   0b1111
};

const REGISTER_CODES = {
    R0: 0b00,
    R1: 0b01,
    R2: 0b10,
    R3: 0b11
};

const REGISTER_NAMES = {
    0: "R0",
    1: "R1",
    2: "R2",
    3: "R3"
};

function encodeInstruction(opcode, dest = 0, source = 0, operand = 0) {
    if (!Number.isInteger(opcode) || opcode < 0 || opcode > 15) {
        throw new Error("Invalid opcode.");
    }

    if (!Number.isInteger(dest) || dest < 0 || dest > 3) {
        throw new Error("Invalid destination register.");
    }

    if (!Number.isInteger(source) || source < 0 || source > 3) {
        throw new Error("Invalid source register.");
    }

    if (!Number.isInteger(operand) || operand < 0 || operand > 255) {
        throw new Error("Operand must be between 0 and 255.");
    }

    return (
        (opcode << 12) |
        (dest << 10) |
        (source << 8) |
        operand
    );
}


function decodeInstruction(machineCode) {
    if (!Number.isInteger(machineCode) ||
        machineCode < 0 ||
        machineCode > 65535) {
        throw new Error("Machine code must be a 16-bit value.");
    }

    const opcode = (machineCode >> 12) & 0x0F;
    const dest = (machineCode >> 10) & 0x03;
    const source = (machineCode >> 8) & 0x03;
    const operand = machineCode & 0xFF;

    let instructionName = Object.keys(INSTRUCTION_SET)
        .find(name => INSTRUCTION_SET[name] === opcode);

    if (opcode === INSTRUCTION_SET.JMP) {
        instructionName = dest === 1 ? "JZ" : "JMP";
    }

    return {
        opcode,
        instructionName,
        dest,
        destName: REGISTER_NAMES[dest],
        source,
        sourceName: REGISTER_NAMES[source],
        operand,
        binary: machineCode.toString(2).padStart(16, "0"),
        hex: machineCode.toString(16).toUpperCase().padStart(4, "0")
    };
}


window.INSTRUCTION_SET = INSTRUCTION_SET;
window.REGISTER_CODES = REGISTER_CODES;
window.REGISTER_NAMES = REGISTER_NAMES;
window.encodeInstruction = encodeInstruction;
window.decodeInstruction = decodeInstruction;
