# MiniCore – 8-bit CPU Simulator

## Introduction

MiniCore is an 8-bit CPU Simulator developed as a Computer Architecture project. I developed this project using HTML, CSS, and JavaScript.

The main idea of this project is to show how a CPU works and how it executes instructions. It is a software-based simulation, not a physical CPU.

Users can write assembly instructions, convert them into machine code, and execute them using the simulator. They can also observe the changes in registers, memory, and other CPU components during execution.

## Project Objectives

- To understand the basic working process of a CPU.
- To learn how instructions are executed inside a processor.
- To implement a simple 8-bit CPU using JavaScript.
- To understand the Fetch, Decode, and Execute cycle.
- To perform arithmetic and logical operations.
- To observe register and memory operations.

## Main Features

- 8-bit CPU simulation.
- Four general-purpose registers (R0, R1, R2, R3).
- Arithmetic and Logic Unit (ALU).
- Program Memory and Data Memory.
- Assembly language editor.
- Assembly instruction to machine code conversion.
- Step-by-step instruction execution.
- Automatic execution using the Run button.
- Pause and Reset options.
- Different execution speed settings.
- Register and Memory Viewer.
- Execution status and cycle count display.

## Technologies Used

- HTML
- CSS
- JavaScript
- Visual Studio Code

## CPU Components

### 1. Registers

The simulator has four general-purpose registers: R0, R1, R2, and R3. Each register can store 8-bit data.

### 2. ALU (Arithmetic Logic Unit)

The ALU performs arithmetic and logical operations. Some supported operations are ADD, SUB, AND, OR, XOR, NOT, INC, and DEC.

### 3. Memory

The simulator has two types of memory:

- Program Memory – Stores program instructions.
- Data Memory – Stores data used during program execution.

Both memories have 256 locations.

### 4. Control Unit

The Control Unit manages the instruction execution process. It handles the instruction flow and coordinates the CPU components.

### 5. Program Counter (PC)

The Program Counter keeps the address of the next instruction.

### 6. Instruction Register (IR)

The Instruction Register holds the current instruction during execution.

## Instruction Set

The simulator supports the following instructions:

| Instruction | Opcode |
|---|---|
| LOAD | 0000 |
| MOV | 0001 |
| ADD | 0010 |
| SUB | 0011 |
| AND | 0100 |
| OR | 0101 |
| XOR | 0110 |
| NOT | 0111 |
| INC | 1000 |
| DEC | 1001 |
| SHL | 1010 |
| SHR | 1011 |
| STORE | 1100 |
| READ | 1101 |
| JMP | 1110 |
| HLT | 1111 |

## How to Run

1. Download the project or clone the repository.
2. Extract the ZIP file if needed.
3. Open the project folder in Visual Studio Code.
4. Open the `index.html` file in a web browser.
5. Write an assembly program in the Program Editor.
6. Assemble the program and load it into memory.
7. Use the execution buttons to run the program.

## How to Use

1. Write instructions in the Program Editor.
2. Click Assemble to convert the instructions into machine code.
3. Load the program into Program Memory.
4. Click Step to execute one instruction at a time.
5. Click Run to execute the program automatically.
6. Use Pause to stop the execution temporarily.
7. Use Reset to return the CPU to its initial state.
8. Observe the register values, ALU operations, memory contents, and execution information.

The CPU stops when it reaches the HLT instruction.

## Project File Structure

The project contains HTML, CSS, and JavaScript files.

The main JavaScript files are:

- `instruction.js` – Handles instruction definitions and decoding.
- `registers.js` – Manages CPU registers.
- `alu.js` – Performs arithmetic and logical operations.
- `memory.js` – Manages program and data memory.
- `assembler.js` – Converts assembly instructions into machine code.
- `controlUnit.js` – Controls the instruction execution process.
- `cpu.js` – Connects the main CPU components.
- `executionEngine.js` – Handles CPU execution.
- `ui.js` – Updates the dashboard and handles user interactions.

## Conclusion

Through this project, I learned more about the basic architecture of a CPU and how instructions are processed. Building MiniCore helped me understand the role of registers, ALU, memory, and the Control Unit.

This project is a simple way to demonstrate the basic working process of an 8-bit processor.