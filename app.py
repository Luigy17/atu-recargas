from flask import Flask, render_template, request, jsonify, redirect, url_for, session
import secrets
from datetime import datetime

app = Flask(__name__)
app.secret_key = secrets.token_hex(16)

# Simulación de base de datos
transacciones = []

@app.route('/')
def index():
    """Página principal - Portal ATU"""
    return render_template('index.html')

@app.route('/tramites')
def tramites():
    """Página de trámites y servicios"""
    return render_template('tramites.html')

@app.route('/recargas')
def recargas():
    """Página de recargas ATU"""
    return render_template('recargas.html')

@app.route('/metodo-pago', methods=['POST'])
def metodo_pago():
    """Procesar selección de método de pago"""
    data = request.get_json()
    session['numero_tarjeta'] = data.get('numero_tarjeta')
    session['monto'] = data.get('monto')
    session['metodo_pago'] = data.get('metodo_pago')
    
    return jsonify({
        'success': True,
        'redirect': url_for('pasarela_pago')
    })

@app.route('/pasarela-pago')
def pasarela_pago():
    """Página de pasarela de pago"""
    metodo = session.get('metodo_pago', 'tarjeta')
    monto = session.get('monto', '0')
    
    if metodo == 'yape':
        return render_template('pago_yape.html', monto=monto)
    else:
        return render_template('pago_tarjeta.html', monto=monto, metodo=metodo)

@app.route('/procesar-pago', methods=['POST'])
def procesar_pago():
    """Procesar el pago"""
    data = request.get_json()
    
    # Simular procesamiento de pago
    transaccion = {
        'id': len(transacciones) + 1,
        'numero_tarjeta': session.get('numero_tarjeta'),
        'monto': session.get('monto'),
        'metodo_pago': session.get('metodo_pago'),
        'fecha': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'estado': 'exitoso'
    }
    
    transacciones.append(transaccion)
    
    return jsonify({
        'success': True,
        'transaccion_id': transaccion['id'],
        'mensaje': 'Recarga realizada con éxito'
    })

@app.route('/confirmacion/<int:transaccion_id>')
def confirmacion(transaccion_id):
    """Página de confirmación"""
    transaccion = next((t for t in transacciones if t['id'] == transaccion_id), None)
    return render_template('confirmacion.html', transaccion=transaccion)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
