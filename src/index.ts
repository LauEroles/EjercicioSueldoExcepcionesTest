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

import Empleado from "./empleado";
import Sueldo from "./calculadoraSueldo";
import Bono from "./bono";
import BonoPresentismoA from "./bonoPesentismoA";
import BonoPresentismoB from "./bonoPresentismoB";
import BonoResultado from "./bonoResultado";
import CategoriaEmpleado from "./categoriaEmpleado";

function main(){

    let empleado1:Empleado=new Empleado("Juan","Perez",123, 100000, new CategoriaEmpleado("Gerente"));
    empleado1.setFaltas(0);
    empleado1.setPorcentajeObjetivo(100);

    let bonoA:Bono=new BonoPresentismoA(empleado1);
    let bonoB:Bono=new BonoPresentismoB(empleado1);
    let bonoResultado:Bono=new BonoResultado(empleado1);

    empleado1.agregarBono(bonoA);
    empleado1.agregarBono(bonoB);
    empleado1.agregarBono(bonoResultado);

    let calculadoraSueldo:Sueldo=new Sueldo(empleado1);

    console.log("El sueldo total de "+empleado1.getNombre()+" es: $"+calculadoraSueldo.calcularSueldoTotal()); 

    let empleado2:Empleado=new Empleado("Ana","Gomez",456,40000, new CategoriaEmpleado("Administrativo"));
    empleado2.setFaltas(1);
    empleado2.setPorcentajeObjetivo(80);        
    let bonoA2:Bono=new BonoPresentismoA(empleado2);
    let bonoB2:Bono=new BonoPresentismoB(empleado2);
    let bonoResultado2:Bono=new BonoResultado(empleado2);
    empleado2.agregarBono(bonoA2);
    empleado2.agregarBono(bonoB2);
    empleado2.agregarBono(bonoResultado2);
    let calculadoraSueldo2:Sueldo=new Sueldo(empleado2);

    console.log("El sueldo total de "+empleado2.getNombre()+" es: $"+calculadoraSueldo2.calcularSueldoTotal());


    let empleado3:Empleado=new Empleado("Luis","Lopez",789,10500, new CategoriaEmpleado("Operador"));
    empleado3.setFaltas(3);
    empleado3.setPorcentajeObjetivo(50);        
    let bonoA3:Bono=new BonoPresentismoA(empleado3);
    let bonoB3:Bono=new BonoPresentismoB(empleado3);
    let bonoResultado3:Bono=new BonoResultado(empleado3);
    empleado3.agregarBono(bonoA3);
    empleado3.agregarBono(bonoB3);                  
    empleado3.agregarBono(bonoResultado3);
    let calculadoraSueldo3:Sueldo=new Sueldo(empleado3);        

    console.log("El sueldo total de "+empleado3.getNombre()+" es: $"+calculadoraSueldo3.calcularSueldoTotal());


    let empleado4:Empleado=new Empleado("Marta","Diaz",321,1000, new CategoriaEmpleado("Cadete"));
    empleado4.setFaltas(0);
    empleado4.setPorcentajeObjetivo(100);        
    let bonoA4:Bono=new BonoPresentismoA(empleado4);            

    let bonoB4:Bono=new BonoPresentismoB(empleado4);
    let bonoResultado4:Bono=new BonoResultado(empleado4);
    empleado4.agregarBono(bonoA4);
    empleado4.agregarBono(bonoB4);  
    empleado4.agregarBono(bonoResultado4);
    let calculadoraSueldo4:Sueldo=new Sueldo(empleado4);
    
    console.log("El sueldo total de "+empleado4.getNombre()+" es: $"+calculadoraSueldo4.calcularSueldoTotal()); 







}

main();
