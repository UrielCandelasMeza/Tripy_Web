import React from 'react';
import "../scss/TermsConditions.scss";
import Navbar from '../components/Navbar';
import { FaArrowCircleUp } from "react-icons/fa";

function TermsConditions() {
    return (
        <div id='top'>
            <Navbar />
            <div className="mainContainerTerms">
                <div className="navegationSide">
                    <ul>
                        <li><a href="#description">1. Descripción del servicio</a></li>
                        <li><a href="#access">2. Acceso a los recursos de Roostertech</a></li>
                        <li><a href="#property">3. Propiedad intelectual</a></li>
                        <li><a href="#acceptable-use">4. Uso aceptable</a></li>
                        <li><a href="#privacy">5. Privacidad y protección de datos</a></li>
                        <li><a href="#liability">6. Limitación de responsabilidad</a></li>
                        <li><a href="#modifications">7. Modificaciones de términos y condiciones</a></li>
                        <li><a href="#jurisdiction">8. Ley aplicable y jurisdicción</a></li>
                        <li><a href="#termination">9. Derecho a cancelar o suspender la cuenta de usuario</a></li>
                        <li><a href="#retention">10. Retención del derecho a cambiar de oferta</a></li>
                    </ul>
                </div>
                <div className="contentTerms">
                    <p className="titleTerms">Términos y Condiciones</p>

                    <h3 id="description">1. Descripción del servicio</h3>
                    <ol>
                        <li>Roostertech proporciona servicios de desarrollo de software, que incluyen aplicaciones móviles, aplicaciones web y software personalizado, con un enfoque en la innovación, calidad y satisfacción del cliente. Estos servicios están diseñados para ofrecer soluciones tecnológicas avanzadas que se adapten a las necesidades específicas de cada cliente, garantizando un alto nivel de rendimiento y eficiencia.</li>
                        <li>Nuestros servicios se caracterizan por el uso de metodologías ágiles, lo que permite una rápida adaptación a los cambios y una entrega continua de valor. Esto asegura que los proyectos se mantengan dentro del presupuesto y los plazos establecidos.</li>
                        <li>Roostertech también ofrece soporte y mantenimiento post-implementación, asegurando que nuestros clientes reciban asistencia continua y soluciones rápidas a cualquier problema que pueda surgir.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="access">2. Acceso a los recursos de Roostertech</h3>
                    <ol>
                        <li>Todo acceso a los recursos, sistemas y servicios de Roostertech estará sujeto a la autorización previa de la administración de la empresa. Solo los usuarios autorizados podrán acceder a los sistemas, y dicha autorización podrá ser revocada en cualquier momento a discreción de Roostertech.</li>
                        <li>Se requerirá un nombre de usuario y contraseña válidos para acceder a los sistemas y servicios de Roostertech. Estos credenciales de acceso son personales e intransferibles, y deben ser utilizados únicamente por el usuario autorizado.</li>
                        <li>Los usuarios son responsables de mantener la confidencialidad de sus credenciales de acceso y de no compartir esta información con terceros. En caso de pérdida o robo de las credenciales, el usuario deberá notificar de inmediato a Roostertech para tomar las medidas necesarias.</li>
                        <li>Roostertech implementa medidas de seguridad avanzadas para proteger sus sistemas y datos contra accesos no autorizados y ataques cibernéticos.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="property">3. Propiedad intelectual</h3>
                    <ol>
                        <li>Todos los derechos de propiedad intelectual relacionados con nuestros productos y servicios, incluyendo, pero no limitado a software, código fuente, diseño, gráficos y contenido, son propiedad exclusiva de Roostertech. Estos derechos están protegidos por leyes nacionales e internacionales de propiedad intelectual.</li>
                        <li>No se permite la reproducción, distribución o modificación de nuestro contenido sin autorización previa por escrito. Cualquier uso no autorizado de estos materiales puede violar derechos de autor, marcas registradas y otras leyes, y podría resultar en sanciones civiles o penales.</li>
                        <li>Roostertech se reserva el derecho de utilizar el software desarrollado como base para futuros proyectos, siempre que no se infrinjan los acuerdos de confidencialidad y propiedad intelectual con los clientes.</li>
                        <li>Cualquier mejora, actualización o modificación realizada por Roostertech en sus productos o servicios será considerada propiedad de Roostertech, a menos que se acuerde lo contrario por escrito.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="acceptable-use">4. Uso aceptable</h3>
                    <ol>
                        <li>Al utilizar nuestros servicios, te comprometes a no realizar ninguna actividad que pueda dañar, sobrecargar o afectar de manera adversa a nuestra plataforma. Esto incluye, pero no se limita, a la introducción de virus informáticos, ataques de denegación de servicio (DDoS), y cualquier otra actividad maliciosa.</li>
                        <li>Esto incluye, pero no se limita, a la introducción de virus informáticos, el intento de acceder a áreas restringidas de nuestro sistema o el uso de nuestros servicios para fines ilegales o no autorizados. Los usuarios deben utilizar los servicios de manera ética y legal, respetando todos los derechos de los demás usuarios y terceros.</li>
                        <li>Los usuarios no deben utilizar nuestros servicios para la distribución de spam, correo electrónico no solicitado o cualquier otra forma de comunicación masiva no autorizada.</li>
                        <li>Los usuarios no deben participar en actividades de ingeniería inversa, descompilación o cualquier otra forma de intento de obtener el código fuente de nuestros productos y servicios.</li>
                        <li>Roostertech se reserva el derecho de monitorear el uso de sus servicios para asegurar el cumplimiento de estos términos y condiciones, y de tomar acciones apropiadas en caso de violaciones.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="privacy">5. Privacidad y protección de datos</h3>
                    <ol>
                        <li>Roostertech se compromete a proteger la privacidad de nuestros usuarios y a cumplir con todas las leyes y regulaciones aplicables en materia de protección de datos. La información personal de los usuarios será manejada con estricta confidencialidad y no será compartida con terceros sin el consentimiento expreso del usuario, salvo que sea requerido por la ley.</li>
                        <li>Implementamos medidas de seguridad técnicas y organizativas para proteger los datos personales contra accesos no autorizados, pérdida, destrucción o alteración.</li>
                        <li>Los usuarios tienen derecho a acceder, rectificar o eliminar sus datos personales en cualquier momento, de acuerdo con la legislación aplicable.</li>
                        <li>Roostertech recopilará y utilizará datos personales únicamente para los fines para los que fueron proporcionados, y no retendrá estos datos por más tiempo del necesario.</li>
                        <li>En caso de una violación de datos, Roostertech notificará a los usuarios afectados y a las autoridades competentes en el menor tiempo posible, cumpliendo con los requisitos legales.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="liability">6. Limitación de responsabilidad</h3>
                    <ol>
                        <li>Roostertech no será responsable de ningún daño directo, indirecto, incidental, especial o consecuente que surja del uso o la imposibilidad de utilizar nuestros servicios. Esto incluye cualquier pérdida de beneficios, interrupción del negocio, pérdida de información comercial, o cualquier otra pérdida pecuniaria.</li>
                        <li>Esto incluye, pero no se limita a pérdida de beneficios, datos, reputación o interrupción del negocio. Roostertech no garantiza que los servicios estarán libres de errores o interrupciones, y no será responsable por cualquier daño que resulte de dichos problemas.</li>
                        <li>La responsabilidad total de Roostertech por cualquier reclamación relacionada con nuestros servicios se limitará al monto pagado por el usuario por dichos servicios durante los últimos doce meses.</li>
                        <li>Roostertech no será responsable de cualquier retraso o incumplimiento de sus obligaciones bajo estos términos si dicho retraso o incumplimiento resulta de causas fuera de su control razonable, como desastres naturales, actos de guerra, terrorismo, disturbios civiles, interrupciones de servicios de internet o telecomunicaciones.</li>
                        <li>Roostertech no será responsable de cualquier retraso o incumplimiento de sus obligaciones bajo estos términos si dicho retraso o incumplimiento resulta de causas fuera de su control razonable, como desastres naturales, actos de guerra, terrorismo, disturbios civiles, interrupciones de servicios de internet o telecomunicaciones.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="modifications">7. Modificaciones de los términos y condiciones</h3>
                    <ol>
                        <li>Roostertech se reserva el derecho de modificar estos términos y condiciones en cualquier momento y sin previo aviso. Las modificaciones serán efectivas inmediatamente después de su publicación en nuestra plataforma.</li>
                        <li>Se te notificará sobre cualquier cambio material a través de nuestra plataforma o por otros medios adecuados. Es responsabilidad del usuario revisar regularmente los términos y condiciones para estar al tanto de cualquier cambio.</li>
                        <li>El uso continuado de nuestros servicios después de la entrada en vigor de los cambios constituirá tu aceptación de los mismos. Si no estás de acuerdo con los términos modificados, deberás dejar de utilizar nuestros servicios.</li>
                        <li>Roostertech podrá, a su discreción, ofrecer términos y condiciones específicos para ciertos servicios o promociones, que se considerarán adicionales a estos términos generales.</li>
                        <li>Cualquier modificación a los términos y condiciones no afectará los derechos adquiridos de los usuarios antes de la fecha de entrada en vigor de los cambios.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="jurisdiction">8. Ley aplicable y jurisdicción</h3>
                    <ol>
                        <li>Estos términos y condiciones se regirán e interpretarán de acuerdo con las leyes del país donde está registrada Roostertech. Cualquier disputa que surja en relación con estos términos y condiciones será resuelta de acuerdo con dichas leyes.</li>
                        <li>Cualquier disputa que surja en relación con estos términos y condiciones estará sujeta a la jurisdicción exclusiva de los tribunales de dicho país. Los usuarios aceptan someterse a la jurisdicción de estos tribunales y renuncian a cualquier objeción basada en el lugar o la jurisdicción.</li>
                        <li>Si alguna disposición de estos términos y condiciones se considera inválida o inaplicable, dicha disposición se aplicará en la máxima medida permitida, y las disposiciones restantes permanecerán en pleno vigor y efecto.</li>
                        <li>Estos términos y condiciones constituyen el acuerdo completo entre el usuario y Roostertech con respecto al uso de nuestros servicios, y reemplazan todos los acuerdos o entendimientos anteriores, ya sean escritos u orales.</li>
                        <li>Cualquier renuncia a cualquier disposición de estos términos y condiciones será efectiva solo si está por escrito y firmada por Roostertech.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="termination">9. Derecho a cancelar o suspender la cuenta de usuario</h3>
                    <ol>
                        <li>Podemos suspender de manera permanente o temporal tu acceso al servicio sin previo aviso y sin responsabilidad por cualquier razón, incluyendo si, a nuestra sola determinación, violas alguna disposición de estos Términos o cualquier ley o regulación aplicable. Esta medida se tomará para proteger la integridad y seguridad de nuestros servicios y usuarios.</li>
                        <li>En caso de terminación o suspensión, todos los derechos otorgados al usuario cesarán inmediatamente, y el usuario deberá dejar de utilizar los servicios de inmediato.</li>
                        <li>Roostertech se reserva el derecho de eliminar cualquier contenido generado por el usuario que viole estos términos o cualquier ley aplicable, sin previo aviso.</li>
                        <li>Los usuarios cuyos servicios sean suspendidos o terminados pueden solicitar una revisión de la decisión proporcionando evidencia de que no se ha cometido ninguna infracción.</li>
                        <li>Roostertech no será responsable de ninguna pérdida o daño que surja de la terminación o suspensión de la cuenta del usuario, incluidos, entre otros, la pérdida de acceso a los datos del usuario.</li>
                    </ol>
                    <div className="goUp">
                        <FaArrowCircleUp className="arrowUpIcon"/> <p><a href="#top">Volver arriba</a></p>
                    </div>
                    <h3 id="retention">10. Retención del derecho a cambiar de oferta</h3>
                    <ol>
                        <li>Podemos, sin aviso previo, cambiar los servicios; dejar de proporcionar los servicios o cualquier característica de los servicios que ofrecemos; o crear límites para los servicios. Nos reservamos el derecho de modificar o descontinuar cualquier parte de nuestros servicios en cualquier momento.</li>
                        <li>Podemos suspender de manera permanente o temporal el acceso a los servicios sin previo aviso ni responsabilidad por cualquier motivo, o sin ningún motivo. Cualquier cambio en los servicios se realizará con el objetivo de mejorar la calidad y eficiencia de nuestros productos y servicios.</li>
                        <li>Roostertech se reserva el derecho de introducir nuevas tarifas o cargos por el uso de nuestros servicios, con previo aviso a los usuarios.</li>
                        <li>Los usuarios tienen derecho a cancelar su suscripción a los servicios si no están de acuerdo con los cambios realizados, sin penalización.</li>
                        <li>Cualquier cambio en las ofertas no afectará a los usuarios que hayan pagado por adelantado por los servicios, hasta el final del período por el cual ya han pagado.</li>
                    </ol>
                    <div className="endsection">
                    <p >Al utilizar nuestros servicios, aceptas estos términos y condiciones en su totalidad. Si tienes alguna pregunta o inquietud sobre estos términos, por favor contacta con el equipo de soporte de Roostertech.</p>
                    <p className="date">Fecha de la última revisión: 01 de marzo de 2024</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TermsConditions;
