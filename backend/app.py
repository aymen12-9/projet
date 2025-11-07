from flask import Flask, jsonify, request
from flask_cors import CORS
from bson.json_util import dumps
from bson import ObjectId
from utils.mongo_client import employees_col

app = Flask(__name__)
CORS(app)  # Autoriser les requêtes du frontend React

# --- ROUTE DE TEST / BASE ---
@app.route("/")
def home():
    return jsonify({"message": "Bienvenue sur l’API Flask - MongoDB Employés"}), 200


# --- 1. Lister tous les employés ---
@app.route("/api/employes", methods=["GET"])
def list_employes():
    docs = list(employees_col.find().limit(100))
    return dumps(docs), 200


# --- 2. Ajouter un employé ---
@app.route("/api/employes", methods=["POST"])
def create_employe():
    data = request.json
    if not data.get("nom") or not data.get("prenom"):
        return jsonify({"error": "Les champs 'nom' et 'prenom' sont obligatoires"}), 400
    res = employees_col.insert_one(data)
    return jsonify({"message": "Employé ajouté avec succès", "id": str(res.inserted_id)}), 201


# --- 3. Incrémenter la prime d’un employé ---
@app.route("/api/employes/<id>/increment_prime", methods=["PATCH"])
def increment_prime(id):
    try:
        res = employees_col.update_one(
            {"_id": ObjectId(id), "prime": {"$exists": True}},
            {"$inc": {"prime": 200}}
        )
        if res.matched_count == 0:
            return jsonify({"message": "Aucun employé trouvé ou sans champ 'prime'"}), 404
        return jsonify({"message": "Prime augmentée de 200", "modified": res.modified_count}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# --- 4. Rechercher employés (par prénom et ville) ---
@app.route("/api/employes/search", methods=["GET"])
def search_employes():
    prenom_start = request.args.get("prenom_start", "")
    villes = request.args.getlist("ville")

    query = {}
    if prenom_start:
        query["prenom"] = {"$regex": f"^{prenom_start}", "$options": "i"}
    if villes:
        query["adresse.ville"] = {"$in": villes}

    docs = list(employees_col.find(query))
    return dumps(docs), 200


# --- 5. Modifier un employé ---
@app.route("/api/employes/<id>", methods=["PUT"])
def update_employe(id):
    data = request.json
    try:
        res = employees_col.update_one({"_id": ObjectId(id)}, {"$set": data})
        if res.matched_count == 0:
            return jsonify({"message": "Aucun employé trouvé"}), 404
        return jsonify({"message": "Employé mis à jour"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# --- 6. Supprimer un employé ---
@app.route("/api/employes/<id>", methods=["DELETE"])
def delete_employe(id):
    try:
        res = employees_col.delete_one({"_id": ObjectId(id)})
        if res.deleted_count == 0:
            return jsonify({"message": "Aucun employé trouvé"}), 404
        return jsonify({"message": "Employé supprimé avec succès"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# --- Lancer le serveur ---
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
