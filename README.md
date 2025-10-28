# ATU RECARGAS BN - Sistema de Recarga de Tarjetas

Sistema web para la recarga de tarjetas de transporte ATU integrado con el Banco de la Nación.

## 🚀 Características

- ✅ Portal principal inspirado en la plataforma oficial de ATU
- ✅ Sistema de recargas con múltiples métodos de pago
- ✅ Pasarela de pago para tarjetas VISA, Mastercard y AMEX
- ✅ Integración con Yape para pagos móviles
- ✅ Confirmación de transacciones con detalles completos
- ✅ Diseño responsive y moderno
- ✅ Interfaz intuitiva y fácil de usar

## 📋 Requisitos Previos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)

## 🔧 Instalación

1. **Navega a la carpeta del proyecto:**
   ```bash
   cd atu-recargas
   ```

2. **Instala las dependencias:**
   ```bash
   pip install -r requirements.txt --break-system-packages
   ```

## ▶️ Ejecución

1. **Inicia la aplicación:**
   ```bash
   python app.py
   ```

2. **Accede a la aplicación:**
   Abre tu navegador y ve a: `http://localhost:5000`

## 🎯 Flujo de Uso

1. **Página Principal:** Accede al portal ATU desde la página de inicio
2. **Trámites y Servicios:** Selecciona "ATU RECARGAS BN"
3. **Formulario de Recarga:**
   - Ingresa el número de tu tarjeta ATU (16 dígitos)
   - Selecciona el monto a recargar
   - Elige tu método de pago (VISA, Mastercard, AMEX o Yape)
4. **Pasarela de Pago:**
   - **Para tarjetas:** Completa los datos de tu tarjeta bancaria
   - **Para Yape:** Ingresa tu número de celular y código de aprobación
5. **Confirmación:** Recibe la confirmación de tu recarga exitosa

## 📁 Estructura del Proyecto

```
atu-recargas/
├── app.py                      # Aplicación principal Flask
├── requirements.txt            # Dependencias del proyecto
├── static/
│   ├── css/
│   │   └── style.css          # Estilos CSS
│   └── js/
│       ├── recargas.js        # JavaScript para formulario de recargas
│       ├── pago_tarjeta.js    # JavaScript para pago con tarjeta
│       └── pago_yape.js       # JavaScript para pago con Yape
└── templates/
    ├── index.html             # Página principal
    ├── tramites.html          # Página de trámites
    ├── recargas.html          # Formulario de recarga
    ├── pago_tarjeta.html      # Pasarela de pago con tarjeta
    ├── pago_yape.html         # Pasarela de pago con Yape
    └── confirmacion.html      # Página de confirmación
```

## 🎨 Tecnologías Utilizadas

- **Backend:** Flask (Python)
- **Frontend:** HTML5, CSS3, JavaScript vanilla
- **Diseño:** CSS Grid, Flexbox
- **Iconos:** Emojis nativos

## ⚠️ Nota Importante

Este es un prototipo de demostración. En un entorno de producción real:

1. Se debe implementar una integración real con pasarelas de pago certificadas (PCI-DSS)
2. Los datos sensibles deben cifrarse y nunca almacenarse en texto plano
3. Se debe implementar autenticación y autorización robusta
4. Se requiere un sistema de base de datos seguro (PostgreSQL, MySQL, etc.)
5. Se debe añadir validación del lado del servidor más exhaustiva
6. Implementar HTTPS obligatorio
7. Agregar logs y monitoreo de transacciones
8. Cumplir con todas las normativas bancarias y de protección de datos

## 🔒 Seguridad

- Las transacciones son simuladas para propósitos de demostración
- NO ingreses datos reales de tarjetas bancarias
- Este sistema es solo un prototipo educativo

## 📞 Soporte

Para preguntas o problemas:
- Email: soporte@atu.gob.pe
- Teléfono: 0800-11-111

## 📄 Licencia

Este proyecto es un prototipo educativo desarrollado para fines demostrativos.

---

**Desarrollado con ❤️ para ATU - Autoridad de Transporte Urbano**
