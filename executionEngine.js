
/* =====================================
   MiniCore - Execution Engine
   Phase 9: Execution Control
   Phase 11.4: Automatic Live Update
===================================== */

class ExecutionEngine {

    constructor(cpu) {

        // Connect CPU
        this.cpu = cpu;

        // Execution Timer
        this.timer = null;

        // Default execution speed
        this.speed = 500;

        // Execution Status
        this.isRunning = false;
    }


    // =====================================
    // Execute One Instruction
    // =====================================

    step() {

        if (this.cpu.controlUnit.isHalted) {
            return null;
        }

        const result = this.cpu.step();

        return result;
    }


    // =====================================
    // Manual Single Step
    // =====================================

    singleStep() {

        // Stop continuous execution first
        this.pause();

        // Execute one instruction
        const result = this.step();

        return result;
    }


    // =====================================
    // Start Continuous Execution
    // =====================================

    run() {

        // Prevent multiple timers
        if (this.isRunning) {
            return;
        }

        // Stop if CPU is already halted
        if (this.cpu.controlUnit.isHalted) {
            return;
        }

        this.isRunning = true;

        this.timer = setInterval(() => {

            // Execute one instruction
            const result = this.step();

            // Update Dashboard Automatically
            if (typeof window.handleAutoExecutionUpdate === "function") {

                window.handleAutoExecutionUpdate(result);

            } else if (typeof window.updateRegisterDisplay === "function") {

                window.updateRegisterDisplay();

            }

            // Stop when CPU is halted
            if (
                result === null ||
                this.cpu.controlUnit.isHalted
            ) {

                this.pause();

            }

        }, this.speed);
    }


    // =====================================
    // Pause Execution
    // =====================================

    pause() {

        if (this.timer !== null) {

            clearInterval(this.timer);

            this.timer = null;
        }

        this.isRunning = false;
    }


    // =====================================
    // Reset CPU
    // =====================================

    reset() {

        this.pause();

        this.cpu.reset();
    }


    // =====================================
    // Set Execution Speed
    // =====================================

    setSpeed(milliseconds) {

        if (
            !Number.isInteger(milliseconds) ||
            milliseconds < 50 ||
            milliseconds > 2000
        ) {

            throw new Error(
                "Speed must be between 50 and 2000 milliseconds."
            );
        }

        this.speed = milliseconds;
    }

}


// Make ExecutionEngine accessible
window.ExecutionEngine = ExecutionEngine;
