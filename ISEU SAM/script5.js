function showCInfo(buttonNumber) {
    const infoText = document.getElementById("info-text4");
            
    switch(buttonNumber) {
        case 1:
            infoText.innerHTML = `
                <h2>CHEF PROFESIONAL</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Este programa está diseñado para formar profesionales en la cocina, enseñando desde técnicas culinarias avanzadas hasta la gestión de una cocina profesional, para crear platos innovadores y de alta calidad.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Técnicas culinarias avanzadas</li>
                            <li>Gestión de cocina y equipos</li>
                            <li>Creación de menús</li>
                            <li>Normas de higiene y seguridad alimentaria</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/5.jpg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias de Especialización:</h3>
                        <ul>
                            <li>Cocina internacional</li>
                            <li>Pastelería y repostería</li>
                            <li>Gestión de restaurantes</li>
                            <li>Cocina de autor y presentación de platos</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/14.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de Nacimiento (Físico Digital)</li>
                    <li>Constancia de Estudios (Físico Digital)</li>
                    <li>CURP (Físico Digital)</li>
                    <li>Título o Grado (Físico Digital)</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
    }
}
