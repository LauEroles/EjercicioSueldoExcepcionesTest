"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bono_1 = __importDefault(require("./bono"));
class BonoPresentismoB extends bono_1.default {
    constructor(empleado) {
        super(empleado);
    }
    calcularBono(empleado) {
        return 500;
    }
}
exports.default = BonoPresentismoB;
//# sourceMappingURL=bonoPresentismoB.js.map