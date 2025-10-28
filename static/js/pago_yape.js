document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pagoYapeForm');
    const celularInput = document.getElementById('celular');
    const codigoYapeInput = document.getElementById('codigoYape');
    const solicitarCodigoBtn = document.getElementById('solicitarCodigo');
    const confirmarPagoBtn = document.getElementById('confirmarPago');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const codigoSolicitadoDiv = document.getElementById('codigoSolicitado');
    const codigoGroup = document.getElementById('codigoGroup');

    // Formatear número de celular
    celularInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 9) {
            value = value.slice(0, 9);
        }
        
        // Formatear como 999 999 999
        if (value.length > 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        } else if (value.length > 3) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        }
        
        e.target.value = value;
    });

    // Solo números para código Yape
    codigoYapeInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // Solicitar código de aprobación
    solicitarCodigoBtn.addEventListener('click', function() {
        const celular = celularInput.value.replace(/\s/g, '');
        
        if (celular.length !== 9) {
            alert('Por favor, ingresa un número de celular válido de 9 dígitos');
            return;
        }

        if (!celular.startsWith('9')) {
            alert('El número de celular debe comenzar con 9');
            return;
        }

        // Simular envío de código
        solicitarCodigoBtn.disabled = true;
        solicitarCodigoBtn.textContent = 'Enviando código...';

        setTimeout(() => {
            codigoSolicitadoDiv.classList.remove('hidden');
            codigoGroup.style.display = 'block';
            solicitarCodigoBtn.style.display = 'none';
            confirmarPagoBtn.style.display = 'block';
            codigoYapeInput.focus();
            codigoYapeInput.required = true;
        }, 1500);
    });

    // Manejar envío del formulario
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const celular = celularInput.value.replace(/\s/g, '');
        const codigoYape = codigoYapeInput.value;

        // Validaciones
        if (celular.length !== 9) {
            alert('Por favor, ingresa un número de celular válido de 9 dígitos');
            return;
        }

        if (codigoYape.length !== 6) {
            alert('El código de aprobación debe tener 6 dígitos');
            return;
        }

        // Mostrar spinner
        form.style.display = 'none';
        codigoSolicitadoDiv.classList.add('hidden');
        loadingSpinner.classList.remove('hidden');

        // Simular procesamiento (en producción, aquí iría la integración real con Yape)
        setTimeout(async () => {
            try {
                const response = await fetch('/procesar-pago', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        tipo: 'yape',
                        celular: celular,
                        codigo_aprobacion: codigoYape
                    })
                });

                const data = await response.json();

                if (data.success) {
                    window.location.href = '/confirmacion/' + data.transaccion_id;
                } else {
                    alert('Hubo un error al procesar el pago. Por favor, verifica el código e intenta nuevamente.');
                    form.style.display = 'block';
                    loadingSpinner.classList.add('hidden');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Hubo un error de conexión. Por favor, intenta nuevamente.');
                form.style.display = 'block';
                loadingSpinner.classList.add('hidden');
            }
        }, 2000);
    });
});
