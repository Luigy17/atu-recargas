// Selección de método de pago
document.addEventListener('DOMContentLoaded', function() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const metodoPagoInput = document.getElementById('metodoPago');
    const form = document.getElementById('recargaForm');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Manejar selección de método de pago
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            // Remover selección previa
            paymentMethods.forEach(m => m.classList.remove('selected'));
            
            // Agregar selección actual
            this.classList.add('selected');
            
            // Actualizar valor del input oculto
            const metodoPago = this.getAttribute('data-method');
            metodoPagoInput.value = metodoPago;
        });
    });

    // Validar número de tarjeta mientras se escribe
    const numeroTarjetaInput = document.getElementById('numeroTarjeta');
    numeroTarjetaInput.addEventListener('input', function(e) {
        // Solo permitir números
        this.value = this.value.replace(/\D/g, '');
        
        // Limitar a 16 dígitos
        if (this.value.length > 16) {
            this.value = this.value.slice(0, 16);
        }
    });

    // Manejar envío del formulario
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validar que se haya seleccionado un método de pago
        if (!metodoPagoInput.value) {
            alert('Por favor, selecciona un método de pago');
            return;
        }

        // Validar número de tarjeta
        const numeroTarjeta = numeroTarjetaInput.value;
        if (numeroTarjeta.length !== 16) {
            alert('El número de tarjeta debe tener 16 dígitos');
            return;
        }

        // Obtener datos del formulario
        const monto = document.getElementById('monto').value;
        const metodoPago = metodoPagoInput.value;

        // Mostrar spinner
        form.style.display = 'none';
        loadingSpinner.classList.remove('hidden');

        try {
            // Enviar datos al servidor
            const response = await fetch('/metodo-pago', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    numero_tarjeta: numeroTarjeta,
                    monto: monto,
                    metodo_pago: metodoPago
                })
            });

            const data = await response.json();

            if (data.success) {
                // Redirigir a la pasarela de pago
                window.location.href = data.redirect;
            } else {
                alert('Hubo un error al procesar tu solicitud. Por favor, intenta nuevamente.');
                form.style.display = 'block';
                loadingSpinner.classList.add('hidden');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un error de conexión. Por favor, intenta nuevamente.');
            form.style.display = 'block';
            loadingSpinner.classList.add('hidden');
        }
    });
});
