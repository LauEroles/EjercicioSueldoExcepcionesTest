"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CalculadoraSueldo {
    sueldoTotal;
    empleado;
    constructor(empleado) {
        this.empleado = empleado;
        this.sueldoTotal = 0;
    }
    setSueldoTotal(sueldoTotal) {
        this.sueldoTotal = sueldoTotal;
    }
    getSueldoTotal() {
        return this.sueldoTotal;
    }
    calcularSueldoTotal() {
        let sueldoBase = this.empleado.getSueldoNeto();
        let sueldoTotal = sueldoBase;
        for (let bono of this.empleado.getBonos()) {
            sueldoTotal += bono.calcularBono(this.empleado);
        }
        return sueldoTotal;
    }
}
exports.default = CalculadoraSueldo;
//# sourceMappingURL=calculadoraSueldo.js.map