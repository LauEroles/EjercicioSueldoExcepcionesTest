/*

    Ejercicio - Sueldos
    Una empresa desea crear un programa para calcular el sueldo de sus empleados. 
    La fórmulapara calcular el sueldo de un empleado es la siguiente:
    
    sueldo = neto + bonopresentismo + bonoresultado
    
    Los empleados pueden categorizarse en:
   
    Gerente. Sueldo neto 100000
    Administrativo. Sueldo neto 40000
    Operador. Sueldo neto 10500
    Cadete. Sueldo neto 1000
   
    Existen 2 bonos por presentismo.
   
    El bono A asigna:
    $1000 si el empleado no faltó nunca.
    $450 si el empleado faltó 1 única vez
    $0 en cualquier otro caso.
   
    El bono B siempre suma $500 (cero pesos).
   
    El bono por resultados ofrece 3 posibilidades:
    10% sobre el sueldo neto en caso de objetivo cumplido
    $800 fijos en caso de cumplir el 80& del objetivo
    $0 (cero pesos) en cualquier otro caso.
   
    Desarrolle una aplicación que permita calcular el sueldo de un empleado. Pruebe distintos
    escenarios

*/

import Bono from "./bono";
import CategoriaEmpleado from "./categoriaEmpleado";


export default  class Empleado{

    private nombre:string;
    private apellido:string;
    private legajo:number;
    private faltas:number;
    private sueldoNeto:number;
    private bonos:Bono[];
    private porcentajeObjetivo:number;
    private categoria: CategoriaEmpleado;


    constructor(nombre:string, apellido:string, legajo:number,neto:number,catEmpleado:CategoriaEmpleado){
        this.nombre=nombre;
        this.apellido=apellido;
        this.legajo=legajo;
        this.faltas=0;
        this.sueldoNeto=neto;
        this.bonos=new Array<Bono>();
        this.porcentajeObjetivo=0;
        //este this dentro de categoria es el atributo categoria de la clase empleado
        //el new CategoriaEmpleado es el constructor de la clase categoriaEmpleado
        //le paso this.nombre para que me asigne la categoria segun el nombre del empleado
        this.categoria= catEmpleado;
        
    }

    public getNombre():string{
        return this.nombre;
    }

    public getApellido():string{
        return this.apellido;
    }

    public getLegajo():number{
        return this.legajo;
    }

       
    public setFaltas(faltas:number):void{
        this.faltas=faltas;
    }

    public getFaltas():number{
        return this.faltas;
    }


    public agregarBono(bono:Bono):void{
        this.bonos.push(bono);
    }

    public getBonos():Bono[]{
        return this.bonos;
    }  
       
    public setSueldoNeto(sueldoNeto:number):void{
        this.sueldoNeto=sueldoNeto;
    }
    public getSueldoNeto():number{
        return this.sueldoNeto;
    }
 
    public setPorcentajeObjetivo(porcentajeObjetivo:number):void{
        this.porcentajeObjetivo=porcentajeObjetivo;
    }  

    public getPorcentajeObjetivo():number{
        return this.porcentajeObjetivo;
    }

    public setCategoria(categoria:CategoriaEmpleado):void{
        this.categoria=categoria;
    }

    public getCategoria():CategoriaEmpleado{
        return this.categoria;
    }
    
   



}