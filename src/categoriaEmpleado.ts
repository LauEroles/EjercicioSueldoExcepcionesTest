
export default class CategoriaEmpleado{

    private nombreCategoria:string;

    constructor(nombreCategoria:string){
        this.nombreCategoria=nombreCategoria;

    }

    public getNombreCategoria():string{
        return this.nombreCategoria;
    }

    public setNombreCategoria(nombreCategoria:string):void{
        this.nombreCategoria=nombreCategoria;
    }

    public obtenerCategoria():string{

        let categoria:string="";

        if(this.getNombreCategoria()==="Gerente"){
            categoria="Gerente";
        }
        if(this.getNombreCategoria()==="Supervisor"){
            categoria="Supervisor";
        }
        if(this.getNombreCategoria()==="Operario"){
            categoria="Operario";
        }
        return categoria;
    }
}
