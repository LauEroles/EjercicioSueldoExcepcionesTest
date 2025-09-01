"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CategoriaEmpleado {
    nombreCategoria;
    constructor(nombreCategoria) {
        this.nombreCategoria = nombreCategoria;
    }
    getNombreCategoria() {
        return this.nombreCategoria;
    }
    setNombreCategoria(nombreCategoria) {
        this.nombreCategoria = nombreCategoria;
    }
    obtenerCategoria() {
        let categoria = "";
        if (this.getNombreCategoria() === "Gerente") {
            categoria = "Gerente";
        }
        if (this.getNombreCategoria() === "Supervisor") {
            categoria = "Supervisor";
        }
        if (this.getNombreCategoria() === "Operario") {
            categoria = "Operario";
        }
        return categoria;
    }
}
exports.default = CategoriaEmpleado;
//# sourceMappingURL=categoriaEmpleado.js.map