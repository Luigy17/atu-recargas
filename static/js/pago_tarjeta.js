document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pagoTarjetaForm');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Formatear número de tarjeta con espacios
    const numeroTarjetaInput = document.getElementById('numeroTarjetaPago');
    numeroTarjetaInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }
        
        e.target.value = formattedValue;
    });

    // Formatear fecha de expiración
    const fechaExpiracionInput = document.getElementById('fechaExpiracion');
    fechaExpiracionInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        
        e.target.value = value;
    });

    // Solo números para CVV
    const cvvInput = document.getElementById('cvv');
    cvvInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // Convertir nombre y apellido a mayúsculas
    const nombreTitularInput = document.getElementById('nombreTitular');
    const apellidoTitularInput = document.getElementById('apellidoTitular');
    
    nombreTitularInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.toUpperCase();
    });

    apellidoTitularInput.addEventListener('input', function(e) {
        e.target.value = e.target.value.toUpperCase();
    });

    // Manejar envío del formulario
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validaciones
        const numeroTarjeta = numeroTarjetaInput.value.replace(/\s/g, '');
        if (numeroTarjeta.length < 15 || numeroTarjeta.length > 16) {
            alert('El número de tarjeta debe tener entre 15 y 16 dígitos');
            return;
        }

        const fechaExp = fechaExpiracionInput.value;
        if (!/^\d{2}\/\d{2}$/.test(fechaExp)) {
            alert('La fecha de expiración debe tener el formato MM/AA');
            return;
        }

        // Validar que la fecha no esté vencida
        const [mes, año] = fechaExp.split('/');
        const fechaExpiracion = new Date(2000 + parseInt(año), parseInt(mes) - 1);
        const fechaActual = new Date();
        
        if (fechaExpiracion < fechaActual) {
            alert('La tarjeta está vencida');
            return;
        }

        const cvv = cvvInput.value;
        if (cvv.length < 3 || cvv.length > 4) {
            alert('El CVV debe tener 3 o 4 dígitos');
            return;
        }

        // Mostrar spinner
        form.style.display = 'none';
        loadingSpinner.classList.remove('hidden');

        // Simular procesamiento (en producción, aquí iría la integración real)
        setTimeout(async () => {
            try {
                const response = await fetch('/procesar-pago', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        tipo: 'tarjeta',
                        numero_tarjeta: numeroTarjeta,
                        nombre_titular: nombreTitularInput.value + ' ' + apellidoTitularInput.value,
                        fecha_expiracion: fechaExp,
                        email: document.getElementById('email').value
                    })
                });

                const data = await response.json();

                if (data.success) {
                    window.location.href = '/confirmacion/' + data.transaccion_id;
                } else {
                    alert('Hubo un error al procesar el pago. Por favor, intenta nuevamente.');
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
