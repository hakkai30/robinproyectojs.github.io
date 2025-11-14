window.onload = () => {
    // Crear tarjetas
    // crearTarjetas(filosofos)
    crearTarjetas(filosofos);

    // Crear handlers para los botones de control
    let botonCrearTarjeta = document.querySelector('.create-btn');
    botonCrearTarjeta.addEventListener('click', crearNuevaTarjeta);
    
     // ORDENACIÓ
    let botones = document.querySelectorAll('.sort-btn');
    let botonAZ = botones[0]; // El primero del HTML: "A->Z"
    let botonZA = botones[1]; // El segundo del HTML: "Z->A"
    botonAZ.addEventListener('click', ordenarNombreAZ);
    botonZA.addEventListener('click', ordenarNombreZA);

    let botonGuardar = document.querySelector('.save-btn');
    botonGuardar.addEventListener('click', guardarTarjetas);

    let botonCargar = document.querySelector('.load-btn');
    botonCargar.addEventListener('click', cargarTarjetas);

}

function crearTarjetas(filosofos) {
    filosofos.forEach((filosofo) => {
        // Creamos tarjeta vacía
        let tarjeta = document.createElement('div');
        tarjeta.classList.add('card');
        // Creamos imagen
        let imagen = document.createElement('img');
        imagen.src = filosofo.imagen;
        imagen.alt = `Foto de ${filosofo.nombre}`;
        imagen.classList.add("photo");
        tarjeta.append(imagen);

        // Creamos caja de informacion
        let info = document.createElement('div');
        info.classList.add('card-info');
        tarjeta.append(info);
        // Creamos título
        let titulo = document.createElement('h3');
        titulo.classList.add('nombre');
        titulo.textContent = filosofo.nombre;
        info.append(titulo);
        // Creamos fila de información (info-row)
        let filaInfo = document.createElement('div');
        filaInfo.classList.add('info-row');
        info.append(filaInfo);

        // Añadimos info del país a filaInfo
        let paisDiv = document.createElement('div');
        paisDiv.classList.add('info-pais');
        let imgBandera = document.createElement('img');
        imgBandera.src = filosofo.pais.bandera;
        imgBandera.alt = `Bandera de ${filosofo.pais.nombre}`;
        paisDiv.append(imgBandera);
        let divPais = document.createElement('div');
        divPais.classList.add('pais');
        divPais.textContent = filosofo.pais.nombre;
        paisDiv.append(divPais);
        filaInfo.append(paisDiv);
        
        // Añadimos info de la corriente a filaInfo
        let corrienteDiv = document.createElement('div');
        corrienteDiv.classList.add('info-corriente');
        corrienteDiv.textContent = "Corriente " + filosofo.corriente;
        filaInfo.append(corrienteDiv);
        
        // Añadimos info del arma a filaInfo
        let armaDiv = document.createElement('div');
        armaDiv.classList.add('info-arma');
        armaDiv.innerHTML = `<span>Arma </span><span class="arma">${filosofo.arma}</span>`;
        filaInfo.append(armaDiv);

        // Añadimos caja de habilidades
        let habilidades = document.createElement('div');
        habilidades.classList.add('skills');
        info.append(habilidades);
        // Añadimos una a una las habilidades
        for (let infoHabilidad of filosofo.habilidades) {
            // Añadimos una caja de habilidad
            let skillDiv = document.createElement('div');
            skillDiv.classList.add('skill');
            // Añadimos contenido caja de habilidad
            // 1.Icono de habilidad
            let icono = document.createElement('img');
            icono.src = "https://via.placeholder.com/16"; // Cambia por el icono real si lo tienes
            icono.alt = `Icono de ${infoHabilidad.habilidad}`;
            skillDiv.append(icono);
            // 2.Etiqueta de habilidad
            let etiqueta = document.createElement('div');
            etiqueta.classList.add('skill-name');
            etiqueta.textContent = infoHabilidad.habilidad;
            skillDiv.append(etiqueta);
            // 2.Barra de habilidad
            let barra = document.createElement('div');
            barra.classList.add('skill-bar');
            let nivelDiv = document.createElement('div');
            nivelDiv.classList.add('level');
            nivelDiv.style.width = (infoHabilidad.nivel * 25) + "%"; // Si nivel es de 1 a 4
            barra.append(nivelDiv);
            skillDiv.append(barra);
        
            habilidades.append(skillDiv);
            
        }

        let botonEliminar = document.createElement('div');
        botonEliminar.innerHTML = '&#x2716;'; // Aspa de borrar
        botonEliminar.classList.add('botonEliminar');
        botonEliminar.addEventListener('click', eliminarTarjeta);
        tarjeta.append(botonEliminar);

        // Añadimos tarjeta creada al contenedor de tarjetas
        let contenedor = document.querySelector('.cards-container');
        contenedor.append(tarjeta);
    })
}

function eliminarTarjeta(event) {
    event.target.parentElement.remove(); // Elimina la tarjeta visualmente
}
  

function ordenarNombreAZ() {
    let tarjetas = Array.from(document.querySelectorAll('.card'));
    let tarjetasOrdenadas = tarjetas.sort((tarjetaA, tarjetaB) => {
        let nombre1 = tarjetaA.querySelector('h3').innerHTML;
        let nombre2 = tarjetaB.querySelector('h3').innerHTML;
        return nombre1.localeCompare(nombre2);
    });

    // Eliminar totes les targetes de l'array 'tarjeta'
    // Completar codi
    let contenedor = document.querySelector('.cards-container');
    tarjetas.forEach(tarjeta => contenedor.removeChild(tarjeta));
    // Afegir 'tarjetasOrdenadas' al contenidor de cards
    // Completar codi
    tarjetasOrdenadas.forEach(tarjeta => contenedor.appendChild(tarjeta));   
}

function ordenarNombreZA() {
    let tarjetas = Array.from(document.querySelectorAll('.card'));
    let tarjetasOrdenadas = tarjetas.sort((tarjetaA, tarjetaB) => {
        let nombre1 = tarjetaA.querySelector('h3').innerHTML;
        let nombre2 = tarjetaB.querySelector('h3').innerHTML;
        return nombre2.localeCompare(nombre1); // Orden inverso
    });
    let contenedor = document.querySelector('.cards-container');
    tarjetas.forEach(tarjeta => contenedor.removeChild(tarjeta));
    tarjetasOrdenadas.forEach(tarjeta => contenedor.appendChild(tarjeta));
}

function crearNuevaTarjeta(event) {
    event.preventDefault();
    let nuevoFilosofo = {};
    nuevoFilosofo.nombre = document.querySelector('.create-card-form .nombre').value;
    nuevoFilosofo.imagen = document.querySelector('.create-card-form .foto').value;
    nuevoFilosofo.pais = {};
    nuevoFilosofo.pais.nombre = document.querySelector('.create-card-form .pais').value;
    // Completar la función
    nuevoFilosofo.pais.bandera = document.querySelector('.create-card-form .bandera').value;
    nuevoFilosofo.corriente = document.querySelector('.create-card-form .corriente').value;
    nuevoFilosofo.arma = document.querySelector('.create-card-form .arma').value;
    nuevoFilosofo.habilidades = [
        {
            habilidad: "Sabiduría",
            nivel: 4
        },
        {
            habilidad: "Oratoria",
            nivel: 3
        }
    ];

    crearTarjetas([nuevoFilosofo]);
}

function parsearTarjetas(tarjetas){
    let filosofosParseados = [];
    for (let tarjeta of tarjetas){
        let filosofo = {};
        filosofo.nombre = tarjeta.querySelector('.nombre').innerHTML;
        filosofo.imagen = tarjeta.querySelector('.photo').src;
        filosofo.pais = {};
        // Completar funció
        filosofo.pais.nombre = tarjeta.querySelector('.pais').innerHTML;
        filosofo.pais.bandera = tarjeta.querySelector('.info-pais img').src;
        filosofo.corriente = tarjeta.querySelector('.info-corriente').innerHTML.replace("Corriente ","");
        filosofo.arma = tarjeta.querySelector('.arma').innerHTML;
        filosofo.habilidades = [];
        let habilidades = tarjeta.querySelectorAll('.skill');
        for (let habilidadDiv of habilidades){
            let habilidadParaGuardar = {};
            // Completar funció
            habilidadParaGuardar.habilidad = habilidadDiv.querySelector('.skill-name').innerHTML;
            let nivelWidth = habilidadDiv.querySelector('.level').style.width;
            habilidadParaGuardar.nivel = parseInt(nivelWidth) / 25;
            filosofo.habilidades.push(habilidadParaGuardar);
        }
        filosofosParseados.push(filosofo);
    }
    return filosofosParseados;
}

function guardarTarjetas(){
    let tarjetas = Array.from(document.querySelectorAll('.card'));
    localStorage.setItem('tarjetas',JSON.stringify(parsearTarjetas(tarjetas)));
}


function cargarTarjetas() {
    let tarjetasGuardadas = localStorage.getItem('tarjetas');
    if (tarjetasGuardadas) {
        let arrayFilosofos = JSON.parse(tarjetasGuardadas);

        let contenedor = document.querySelector('.cards-container');
        let tarjetas = Array.from(document.querySelectorAll('.card'));
        tarjetas.forEach(tarjeta => contenedor.removeChild(tarjeta));

        crearTarjetas(arrayFilosofos);
    }
}

const filosofos = [
    {
        nombre: "Platón",
        imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Plato_Pio-Clemetino_Inv305.jpg/1200px-Plato_Pio-Clemetino_Inv305.jpg",
        pais: {
            nombre: "Grecia",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Greece.svg/640px-Flag_of_Greece.svg.png"
        },
        corriente: "Idealismo",
        arma: "Dialéctica",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 4
        },
        {
            habilidad: "Oratoria",
            nivel: 4
        },
        {
            habilidad: "Lógica",
            nivel: 3
        },
        {
            habilidad: "Innovación",
            nivel: 4
        }
        ]
    },
    {
        nombre: "Aristóteles",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdXUwy_fFGOJ2vwOMpwtJPyXc9HVb06HSRsbembn7IPKq6D1YitIra2WFM4Gu2rm6yHRs&usqp=CAU",
        pais: {
            nombre: "Grecia",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Greece.svg/640px-Flag_of_Greece.svg.png"
        },
        corriente: "Naturalismo",
        arma: "Lógica",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 4
        },
        {
            habilidad: "Oratoria",
            nivel: 3
        },
        {
            habilidad: "Lógica",
            nivel: 4
        },
        {
            habilidad: "Innovación",
            nivel: 3
        }
        ]
    },
    {
        nombre: "Descartes",
        imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg/800px-Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg",
        pais: {
            nombre: "Francia",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/1280px-Flag_of_France.svg.png"
        },
        corriente: "Racionalismo",
        arma: "Meditación",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 3
        },
        {
            habilidad: "Oratoria",
            nivel: 3
        },
        {
            habilidad: "Lógica",
            nivel: 2
        },
        {
            habilidad: "Innovación",
            nivel: 3
        }
        ]
    },
    {
        nombre: "Kant",
        imagen: "https://i.pinimg.com/736x/20/89/7f/20897f915acb5124893a278c395382ed.jpg",
        pais: {
            nombre: "Alemania",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/255px-Flag_of_Germany.svg.png"
        },
        corriente: "Trascendentalismo",
        arma: "Crítica",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 3
        },
        {
            habilidad: "Oratoria",
            nivel: 2
        },
        {
            habilidad: "Lógica",
            nivel: 3
        },
        {
            habilidad: "Innovación",
            nivel: 3
        }
        ]
    },
    {
        nombre: "Hume",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiFZYg2MiOQSXbkBvFP-T3vW9pnhLW5qDioA&s",
        pais: {
            nombre: "Escocia",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_Scotland.svg/640px-Flag_of_Scotland.svg.png"
        },
        corriente: "Empirismo",
        arma: "Escepticismo",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 3
        },
        {
            habilidad: "Oratoria",
            nivel: 3
        },
        {
            habilidad: "Lógica",
            nivel: 3
        },
        {
            habilidad: "Innovación",
            nivel: 3
        }
        ]
    },
    {
        nombre: "Arendt",
        imagen: "https://efeminista.com/wp-content/uploads/2021/09/Arendt-Hannah-1-e1576158475623.jpg",
        pais: {
            nombre: "Alemania",
            bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/255px-Flag_of_Germany.svg.png"
        },
        corriente: "Fenomenología",
        arma: "Parresía",
        habilidades: [{
            habilidad: "Sabiduría",
            nivel: 3
        },
        {
            habilidad: "Oratoria",
            nivel: 2
        },
        {
            habilidad: "Lógica",
            nivel: 2
        },
        {
            habilidad: "Innovación",
            nivel: 3
        }
        ]
    }
]