
import BonoResultado from "./bonoResultado";
import BonoPresentismoB from "./bonoPresentismoB";
import BonoPresentismoA from "./bonoPesentismoA";
import Empleado from "./empleado";

export default class CalculadoraSueldo{


    private sueldoTotal:number;
    private empleado:Empleado;

    constructor(empleado:Empleado){
        this.empleado=empleado;
        this.sueldoTotal=0;
    }

    public setSueldoTotal(sueldoTotal:number):void{
        this.sueldoTotal=sueldoTotal;
    }

    public getSueldoTotal():number{
        return this.sueldoTotal;
    }



    // sueldo = neto + bonopresentismo + bonoresultado
    public calcularSueldoTotal(): number{
        
       try{
        let sueldoBase:number=this.empleado.getSueldoNeto();
        let sueldoTotal:number=sueldoBase;

        for (let bono of this.empleado.getBonos()){
        sueldoTotal+=bono.calcularBono(this.empleado);  
        
        }

        return sueldoTotal;
         }catch(error){
            console.error("Error al calcular el sueldo total: ", error);
            return 0;       

        }
        finally{
            console.log("Cálculo de sueldo finalizado.");       
        }
    }
}