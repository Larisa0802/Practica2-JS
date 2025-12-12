class Celular{
    constructor(color, peso, resolucionP, resolucionC, ram, carga){
        this.color = color;
        this.peso = peso;
        this.resolucionP = resolucionP;
        this.resolucionC = resolucionC;
        this.ram = ram;
        this.carga = carga;
    }

    encenderApagarReiniciar(){
        return "Si, puede encender/apagar/reiniciar";
    }

    tomarFotos(){
        if(this.resolucionC == "buena"){
            return "Foto tomada"
        }else{
            return "La resolucion no es buena"
        }
    }

    grabarPantalla(){
       if(this.resolucionP == "buena"){
            return "Grabación tomada"
        }else{
            return "La resolucion no es buena"
        } 
    }

    compartirCarga(carga){
        if(carga <= 40){
            return "No puede compartir por que su carga es insuficiente"
        }else{
            return "Si, puede compartir"
        }
    }

    conectividad6G(){
        if(this.ram >= 8){
            return "Si, tiene conectividad 6G"
        }else{
            return "La conectividad no es buena"
        }
    }
}

/* Instancias */
const celu1 = new Celular("rosa", "500gr", "mala", "buena", 16, 55);
const celu2 = new Celular("plata", "450gr", "buena", "mala", 8, 25);
const celu3 = new Celular("morado", "600gr", "buena", "buena", 32, 15);

/* Rellenar html */
/* Movil 1 */
document.getElementById("celular1").innerHTML += `
<h2>Móvil 1</h2>
<p>Color: ${celu1.color}</p>
<p>Peso: ${celu1.peso}</p>
<p>Resolución de Pantalla: ${celu1.resolucionP}</p>
<p>Resolución de Cámara: ${celu1.resolucionC}</p>
<p>Memoria RAM: ${celu1.ram}</p>
<p>Porcentaje de Carga: ${celu1.carga}</p>
<p>${celu1.encenderApagarReiniciar()}</p>
<p>${celu1.tomarFotos()}</p>
<p>${celu1.grabarPantalla()}</p>
<p>${celu1.compartirCarga(celu1.carga)}</p>
<p>${celu1.conectividad6G()}</p>
`;

/* Movil 2 */
document.getElementById("celular2").innerHTML += `
<h2>Móvil 2</h2>
<p>Color: ${celu2.color}</p>
<p>Peso: ${celu2.peso}</p>
<p>Resolución de Pantalla: ${celu2.resolucionP}</p>
<p>Resolución de Cámara: ${celu2.resolucionC}</p>
<p>Memoria RAM: ${celu2.ram}</p>
<p>Porcentaje de Carga: ${celu2.carga}</p>
<p>${celu2.encenderApagarReiniciar()}</p>
<p>${celu2.tomarFotos()}</p>
<p>${celu2.grabarPantalla()}</p>
<p>${celu2.compartirCarga(celu2.carga)}</p>
<p>${celu2.conectividad6G()}</p>
`;

/* Movil 3 */
document.getElementById("celular3").innerHTML += `
<h2>Móvil 3</h2>
<p>Color: ${celu3.color}</p>
<p>Peso: ${celu3.peso}</p>
<p>Resolución de Pantalla: ${celu3.resolucionP}</p>
<p>Resolución de Cámara: ${celu3.resolucionC}</p>
<p>Memoria RAM: ${celu3.ram}</p>
<p>Porcentaje de Carga: ${celu3.carga}</p>
<p>${celu3.encenderApagarReiniciar()}</p>
<p>${celu3.tomarFotos()}</p>
<p>${celu3.grabarPantalla()}</p>
<p>${celu3.compartirCarga(celu3.carga)}</p>
<p>${celu3.conectividad6G()}</p>
`;