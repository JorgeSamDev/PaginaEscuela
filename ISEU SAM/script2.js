function showLInfo(buttonNumber) {
    const infoText = document.getElementById("info-text");
    
    switch(buttonNumber) {
        case 1:
            infoText.innerHTML = `
                <h2 >LICENCIATURA EN ADMINISTRACIÓN DE TI</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Los administradores de sistemas se encargan de la implementación, mantenimiento, actualización, migración, las copias de seguridad, el monitoreo y la resolución de problemas de las principales plataformas de software y los sistemas de hardware subyacentes...</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Evaluar el software y el rendimiento</li>
                            <li>Conocimiento sobre los métodos de implementación de software</li>
                            <li>Capacidad de aplicar modelos de gestión de cambios y la resolución de problemas</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/1.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Cisco</li>
                            <li>Community management</li>
                            <li>Content Marketing para redes sociales</li>
                            <li>Edición de audio y video en la publicidad</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/2.jpeg" alt="img" style="max-width: 100%; height: auto;">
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
                <h2>LICENCIATURA EN CRIMINOLOGÍA Y CRIMINALÍSTICA</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Un profesionista en Criminología y Criminalística está preparado para afrontar las realidades sociales de inseguridad que vive el país, líder comprometido con la sociedad, propositivo, que busque continuamente una tendencia preventiva...</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades:</h3>
                        <ul>
                            <li>Manejo de normas y principios jurídicos</li>
                            <li>Análisis de crímenes y documentación del lugar del hecho</li>
                            <li>Identificación del perfil del sujeto generador de la conducta delictiva</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/3.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias de Especialización:</h3>
                        <ul>
                            <li>Peritación Criminológica</li>
                            <li>Psicología Criminal</li>
                            <li>Medicina Legal</li>
                            <li>Genética Forense</li>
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
                    <li>Comprobante de Domicilio (Físico Digital)</li>
                    <li>INE (Físico Digital)</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        case 3:
            infoText.innerHTML = `
                <h2>LICENCIATURA EN GESTIÓN EMPRESARIAL</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Forma profesionistas capaces de generar estrategias de gestión empresarial integrando aspectos legales, financieros, humanos y logísticos con una visión global.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Diseñar modelos de negocio</li>
                            <li>Gestionar recursos de forma eficiente</li>
                            <li>Conducción estratégica de empresas</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/5.jpg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Contabilidad gerencial</li>
                            <li>Administración financiera</li>
                            <li>Gestión de capital humano</li>
                            <li>Innovación empresarial</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/6.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de Nacimiento</li>
                    <li>CURP</li>
                    <li>Certificado de Bachillerato</li>
                    <li>Comprobante de domicilio</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        case 4:
            infoText.innerHTML = `
                <h2>LICENCIATURA EN DERECHO CORPORATIVO GLOBAL</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Forma especialistas en derecho empresarial internacional capaces de asesorar jurídicamente a corporaciones y resolver conflictos legales transnacionales.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Asesoría legal en fusiones y adquisiciones</li>
                            <li>Dominio de derecho mercantil y fiscal</li>
                            <li>Interpretación de tratados internacionales</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/7.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Contratos mercantiles</li>
                            <li>Derecho internacional privado</li>
                            <li>Gobierno corporativo</li>
                            <li>Compliance empresarial</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/8.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de nacimiento</li>
                    <li>CURP</li>
                    <li>Certificado de preparatoria</li>
                    <li>Identificación oficial</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        case 5:
            infoText.innerHTML = `
                <h2>INGENIERÍA EN SISTEMAS COMPUTACIONALES</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Forma profesionales en desarrollo de software, infraestructura de redes, ciberseguridad, análisis de datos y arquitectura de sistemas complejos.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Diseño y desarrollo de sistemas</li>
                            <li>Administración de servidores y redes</li>
                            <li>Resolución de problemas computacionales complejos</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/9.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Inteligencia artificial</li>
                            <li>Seguridad informática</li>
                            <li>Minería de datos</li>
                            <li>Desarrollo web y móvil</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/10.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de nacimiento</li>
                    <li>CURP</li>
                    <li>Certificado de estudios</li>
                    <li>Comprobante de domicilio</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        case 6:
            infoText.innerHTML = `
                <h2>LICENCIATURA EN COMERCIO INTERNACIONAL</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Prepara profesionales para diseñar estrategias de importación y exportación, con dominio de tratados internacionales y logística global.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Negociación internacional</li>
                            <li>Gestión aduanal</li>
                            <li>Logística y cadena de suministro</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/11.jpeg" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Tratados comerciales</li>
                            <li>Marketing global</li>
                            <li>Logística internacional</li>
                            <li>Economía mundial</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/12.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de nacimiento</li>
                    <li>CURP</li>
                    <li>Certificado de estudios</li>
                    <li>Identificación oficial</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        case 7:
            infoText.innerHTML = `
                <h2>LICENCIATURA EN LOGÍSTICA Y GESTIÓN OPERATIVA</h2>
                <p><strong>ACERCA DE LA CARRERA:</strong> Enfocada en optimizar procesos logísticos y operativos dentro de la cadena de suministro, desde la producción hasta la entrega final.</p>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Habilidades Principales:</h3>
                        <ul>
                            <li>Planificación y control de inventarios</li>
                            <li>Gestión de transporte y distribución</li>
                            <li>Optimización de procesos logísticos</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/13.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <div class="horizontal-layout">
                    <div class="text-section">
                        <h3>Materias Especialización:</h3>
                        <ul>
                            <li>Sistemas de logística</li>
                            <li>Administración de almacenes</li>
                            <li>Gestión de operaciones</li>
                            <li>Tecnologías de la cadena de suministro</li>
                        </ul>
                    </div>
                    <div class="image-section">
                        <img src="img/14.jpeg" alt="img" style="max-width: 100%; height: auto;">
                    </div>
                </div>
                <p><strong>REQUISITOS:</strong></p>
                <ul>
                    <li>Acta de nacimiento</li>
                    <li>CURP</li>
                    <li>Certificado de bachillerato</li>
                    <li>Comprobante de domicilio</li>
                </ul>
                <p><a href="#">Descargar Retícula</a></p>
            `;
            break;
        default:
            infoText.innerHTML = "Selecciona un botón para ver la información.";
    }
}
