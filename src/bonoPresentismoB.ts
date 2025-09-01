
import Bono from "./bono";
import Empleado from "./empleado";

export default class BonoPresentismoB extends Bono{


    constructor(empleado: Empleado){
        super(empleado);
        
    }

    public calcularBono(empleado: Empleado):number{
        return 500;
    }
}
