// --- 4. Вызывающий (Invoker): Менеджер Команд ---
import {ClearCommand} from '../commands/commands.js';

export class CalculatorInvoker {
    constructor(calculator) {
        this.calculator = calculator;
        this.pendingCommand = null;     // Ожидающая команда (Add, Subtract, Multiply, Divide)
    }

    executeCommand(command){
        try{
            command.execute();
        }
        catch(error){
            console.error(error);
            if(command.calculator){
                command.calculator.setDisplayValue('ERROR');
            }
        }
    }

}