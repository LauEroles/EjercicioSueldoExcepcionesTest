
import Bono from "./bono";
import Empleado from "./empleado";
import Sueldo from "./calculadoraSueldo";  

export default class BonoResultado extends Bono{

    
    constructor(empleado:Empleado){
        super(empleado);
    }

    public calcularBono(empleado:Empleado):number{
        
        let bonoResultado=0;

        if(empleado.getPorcentajeObjetivo()===100){
            bonoResultado=empleado.getSueldoNeto()*0.1;
        }
        if(empleado.getPorcentajeObjetivo()===80 && empleado.getPorcentajeObjetivo()<100){
            bonoResultado=800;
        }

        return bonoResultado;
    }


}