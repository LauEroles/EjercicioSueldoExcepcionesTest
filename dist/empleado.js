"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Empleado {
    nombre;
    apellido;
    legajo;
    faltas;
    sueldoNeto;
    bonos;
    porcentajeObjetivo;
    categoria;
    constructor(nombre, apellido, legajo, neto, catEmpleado) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.legajo = legajo;
        this.faltas = 0;
        this.sueldoNeto = neto;
        this.bonos = new Array();
        this.porcentajeObjetivo = 0;
        this.categoria = catEmpleado;
    }
    getNombre() {
        return this.nombre;
    }
    getApellido() {
        return this.apellido;
    }
    getLegajo() {
        return this.legajo;
    }
    setFaltas(faltas) {
        this.faltas = faltas;
    }
    getFaltas() {
        return this.faltas;
    }
    agregarBono(bono) {
        this.bonos.push(bono);
    }
    getBonos() {
        return this.bonos;
    }
    setSueldoNeto(sueldoNeto) {
        this.sueldoNeto = sueldoNeto;
    }
    getSueldoNeto() {
        return this.sueldoNeto;
    }
    setPorcentajeObjetivo(porcentajeObjetivo) {
        this.porcentajeObjetivo = porcentajeObjetivo;
    }
    getPorcentajeObjetivo() {
        return this.porcentajeObjetivo;
    }
    setCategoria(categoria) {
        this.categoria = categoria;
    }
    getCategoria() {
        return this.categoria;
    }
}
exports.default = Empleado;
//# sourceMappingURL=empleado.js.map