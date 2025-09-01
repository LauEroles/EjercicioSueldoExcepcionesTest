
import Bono from "./bono";
import Empleado from "./empleado";

export default class BonoPresentismoA extends Bono{
    
    
    constructor(empleado: Empleado){
        super(empleado);
        
    }

    public calcularBono(empleado: Empleado):number{ 
        let bonoA:number=(empleado.getFaltas()===0)?1000:(empleado.getFaltas()===1)?450:0; 
        /*
        Es lo mismo que:
        if(empleado.getFaltas()===0){
        bonoA=1000;
        } 
        if(empleado.getFaltas()===1){
        bonoA=450;
        }
        */
        return bonoA;

    }
   
}