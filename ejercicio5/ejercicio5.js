    //Se declara en un objeto a la clase entera
    const alumnos = [
        {id: 1, nombre: "Ana Martínez", votoDelegado: null, votoSubdelegado: null },
        {id: 2, nombre: "Luis Gómez", votoDelegado: null, votoSubdelegado: null },
        {id: 3, nombre: "María Pérez", votoDelegado: null, votoSubdelegado: null },
        {id: 4, nombre: "Carlos Ruiz", votoDelegado: null, votoSubdelegado: null },
        {id: 5, nombre: "Sofía Torres", votoDelegado: null, votoSubdelegado: null },
        {id: 6, nombre: "Miguel López", votoDelegado: null, votoSubdelegado: null },
        {id: 7, nombre: "Lucía Gil", votoDelegado: null, votoSubdelegado: null },
        {id: 8, nombre: "David Sánchez", votoDelegado: null, votoSubdelegado: null },
        {id: 9, nombre: "Elena Navarro", votoDelegado: null, votoSubdelegado: null },
        {id: 10, nombre: "Pablo Castillo", votoDelegado: null, votoSubdelegado: null }
    ];

    //Preparo objetos para almacenar los votos 
    let votosDelegado = {"Ana Martínez": 0, "Miguel López": 0, "Pablo Castillo": 0};
    let votosSubdelegado = {"Luis Gómez": 0, "Sofía Torres": 0, "Elena Navarro": 0};

    //Creo metodos para llevar a cabo los votos
    //1. Registrar los votos de cada alumno
    function registrarVoto(tipo, candidato){
        const alumnoActual = alumnos[0];

        if(tipo === 'delegado'){
            alumnoActual.votoDelegado = candidato;
            votosDelegado[candidato]++;
        }else if(tipo === 'subdelegado'){
            alumnoActual.votoSubdelegado = candidato;
            votosSubdelegado[candidato]++; 
        }

        //Se elimina al primer alumno ya que ya votó AMBAS veces y se comunica
        if(alumnoActual.votoDelegado !== null && alumnoActual.votoSubdelegado !== null){
            alumnos.shift();
            if(alumnos.length > 0){
                alert(`Voto registrado para ${tipo === 'delegado' ? 'Delegado' : 'Subdelegado'} de ${alumnoActual.nombre}`);
            }
        }
    }

    //2. Obtener el candidato mas votado
    function obtenerGanador(votos){
        let maxVotos = 0;
        let ganador = 0;

        for(let candidato in votos){
            if(votos[candidato] > maxVotos){
                maxVotos = votos[candidato];
                ganador = candidato;
            }
        }

        return { candidato: ganador, votos: maxVotos };
    }


    //3. Mostrar los resultados en el html
    function mostrarResultados(){
        let delegado = obtenerGanador(votosDelegado);
        let subdelegado = obtenerGanador(votosSubdelegado);

        document.getElementById('resultados-delegado').innerHTML = `Delegado: Candidata/o ${delegado.candidato} con ${delegado.votos} votos`;
        document.getElementById('resultados-subdelegado').innerHTML = `Subdelegado: Candidata/o ${subdelegado.candidato} con ${subdelegado.votos} votos`;
    }


    //4. Comprobar si hay empate
    function hayEmpate(votos){
        const valores = Object.values(votos); //metodo que apunta a los valores de un obj
        const maxVotos = Math.max(...valores); //metodo para devolver el numero mas alto de una lista de valores
        let contador = 0;

        for (let v of valores){
            if(v === maxVotos) contador++;
            if(contador > 1) return true;
        }

        return false;
    }

    //5. Reiniciar los votos por si hay empate
    function reiniciar() {
        votosDelegado[1] = 0;
        votosDelegado[2] = 0;
        votosDelegado[3] = 0;
        votosSubdelegado[1] = 0;
        votosSubdelegado[2] = 0;
        votosSubdelegado[3] = 0;
        alumnos.length = 5; 
    }

    //6. Reiniciar votación
    function reiniciarVotacion(){
        if(hayEmpate(votosDelegado)){
            alert("Empate al elegir delegado. Se repetirá la votación");
            reiniciar();
        }

       if(hayEmpate(votosSubdelegado)){
            alert("Empate al elegir subdelegado. Se repetirá la votación");
            reiniciar();
        } 
    }



