"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bono_1 = __importDefault(require("./bono"));
class BonoResultado extends bono_1.default {
    constructor(empleado) {
        super(empleado);
    }
    calcularBono(empleado) {
        let bonoResultado = 0;
        if (empleado.getPorcentajeObjetivo() === 100) {
            bonoResultado = empleado.getSueldoNeto() * 0.1;
        }
        if (empleado.getPorcentajeObjetivo() === 80 && empleado.getPorcentajeObjetivo() < 100) {
            bonoResultado = 800;
        }
        return bonoResultado;
    }
}
exports.default = BonoResultado;
//# sourceMappingURL=bonoResultado.js.map