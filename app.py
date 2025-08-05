from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

@app.route('/')
def index():
    with open('data/cervezas.json') as f:
        cervezas = json.load(f)
    return render_template('index.html', cervezas=cervezas)

@app.route('/contacto')
def contacto():
    return render_template('contacto.html')

@app.route('/nosotros')
def nosotros():
    return render_template('nosotros.html')

@app.route('/api/cervezas')
def api_cervezas():
    with open('data/cervezas.json') as f:
        return jsonify(json.load(f))
    
@app.route('/checkout')
def checkout():
    return render_template("checkout.html")

if __name__ == '__main__':
    app.run(debug=True)