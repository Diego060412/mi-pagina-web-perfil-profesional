document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. EFECTO MÁQUINA DE ESCRIBIR
    // ==========================================
    const nombreCompleto = "Mi Perfil Profesional"; 
    let posicion = 0;

    function efectoEscribir() {
        if (posicion < nombreCompleto.length) {
            document.getElementById('typer-title').textContent += nombreCompleto.charAt(posicion);
            posicion++;
            setTimeout(efectoEscribir, 120); 
        }
    }
    efectoEscribir();


    // ==========================================
    // 2. INTERACCIÓN: GLOSARIO DINÁMICO
    // ==========================================
    const botones = document.querySelectorAll('.btn-glosario');
    const cuadro = document.getElementById('cuadro-definicion');
    const textoDefinicion = document.getElementById('texto-definicion');

    // Estructura de datos con los conceptos de la materia
    const definiciones = {
        smart: "Smart Contracts: Contratos autoejecutables almacenados en blockchain que se cumplen de forma automática cuando se dan las condiciones preestablecidas.",
        design: "Legal Design: Metodología que aplica el pensamiento de diseño para hacer que los documentos, contratos y servicios legales sean fáciles de entender para los ciudadanos.",
        analytics: "Analítica Jurídica: Uso de Big Data e Inteligencia Artificial para analizar resoluciones y predecir tendencias o comportamientos de los tribunales."
    };

    // Añadir eventos a cada botón
    botones.forEach(boton => {
        boton.addEventListener('click', (e) => {
            // Captura el valor del atributo 'data-info'
            const tipo = e.target.getAttribute('data-info');
            
            // Inyecta el texto correspondiente y cambia la clase para mostrar el cuadro
            textoDefinicion.textContent = definiciones[tipo];
            cuadro.className = "visible";
        });
    });

});