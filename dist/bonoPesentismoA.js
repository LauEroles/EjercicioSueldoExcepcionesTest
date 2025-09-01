"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bono_1 = __importDefault(require("./bono"));
class BonoPresentismoA extends bono_1.default {
    constructor(empleado) {
        super(empleado);
    }
    calcularBono(empleado) {
        let bonoA = (empleado.getFaltas() === 0) ? 1000 : (empleado.getFaltas() === 1) ? 450 : 0;
        return bonoA;
    }
}
exports.default = BonoPresentismoA;
//# sourceMappingURL=bonoPesentismoA.js.map