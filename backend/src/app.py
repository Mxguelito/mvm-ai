from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import psycopg

app = Flask(__name__)

CORS(app)

# ==================================
# POSTGRESQL
# ==================================

app.config["SQLALCHEMY_DATABASE_URI"] = (
    "postgresql+psycopg://postgres:admin123@localhost:5432/mvm_os"
)

app.config[
    "SQLALCHEMY_TRACK_MODIFICATIONS"
] = False

db = SQLAlchemy(app)


# ==================================
# MODEL
# ==================================

class Proyecto(db.Model):

    __tablename__ = "proyectos"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    nombre = db.Column(
        db.String(100)
    )

    estado = db.Column(
        db.String(50)
    )

    checkpoint = db.Column(
        db.Text
    )

    proximo_paso = db.Column(
        db.Text
    )

    prioridad = db.Column(
        db.String(20)
    )

    salud = db.Column(
        db.String(20)
    )

    progreso = db.Column(
        db.Integer
    )

    descripcion = db.Column(
    db.Text
   )

# ==================================
# HEALTH
# ==================================

@app.route("/health")
def health():

    return {
        "status": "ok",
        "backend": "Flask"
    }

# ==================================
# PROYECTOS
# ==================================
@app.route("/proyectos")
def obtener_proyectos():

    proyectos = Proyecto.query.all()

    return [
        {
            "id": p.id,
            "nombre": p.nombre,
            "estado": p.estado,
            "checkpoint": p.checkpoint,
            "proximo_paso": p.proximo_paso,
            "prioridad": p.prioridad,
            "salud": p.salud,
            "progreso": p.progreso,
            "descripcion": p.descripcion
        }
        for p in proyectos
    ]

# ==================================
# MAIN
# ==================================

if __name__ == "__main__":

    app.run(
        debug=True
    )