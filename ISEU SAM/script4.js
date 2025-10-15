function showDInfo(buttonNumber) {
    const infoText = document.getElementById("info-text3");
            
    switch(buttonNumber) {
        case 1:
            infoText.innerHTML = `
                <h2>DOCTORADO EN ADMINISTRACIÓN</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Este doctorado forma profesionales con capacidades analíticas y estratégicas para liderar y administrar organizaciones, impulsando la innovación y el desarrollo en el ámbito empresarial.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Gestión estratégica</li>
                            <li>Administración financiera</li>
                            <li>Liderazgo organizacional</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/14.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias de Especialización:</h3>
                        <ul>
                            <li>Gestión de operaciones</li>
                            <li>Innovación empresarial</li>
                            <li>Comportamiento organizacional</li>
                            <li>Dirección financiera avanzada</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/17.jpeg" alt="img" style="max-width: 100%; height: auto;">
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
        case 2:
            infoText.innerHTML = `
                <h2>DOCTORADO EN EDUCACIÓN PRESENCIAL</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Este doctorado prepara expertos en el diseño y desarrollo de metodologías y estrategias educativas para la enseñanza presencial, promoviendo una educación de calidad y accesible.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Diseño curricular</li>
                            <li>Metodologías de enseñanza</li>
                            <li>Evaluación educativa</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/10.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias de Especialización:</h3>
                        <ul>
                            <li>Teoría y práctica educativa</li>
                            <li>Gestión educativa</li>
                            <li>Investigación educativa</li>
                            <li>Innovación en el aula</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/8.jpeg" alt="img" style="max-width: 100%; height: auto;">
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
        case 3:
            infoText.innerHTML = `
                <h2>DOCTORADO EN EDUCACIÓN ONLINE</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Este doctorado se enfoca en la creación y gestión de programas educativos a distancia, utilizando plataformas tecnológicas para mejorar el acceso y la calidad de la educación online.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Diseño de contenidos digitales</li>
                            <li>Gestión de plataformas educativas</li>
                            <li>Evaluación en entornos virtuales</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/18.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias de Especialización:</h3>
                        <ul>
                            <li>Educación digital</li>
                            <li>Metodologías en línea</li>
                            <li>Gestión educativa a distancia</li>
                            <li>Evaluación en entornos virtuales</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/4.jpeg" alt="img" style="max-width: 100%; height: auto;">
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
