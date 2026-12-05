from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication


@app.route("/api/generate-card", methods=["POST"])
def generate_card():
  # Extract form/JSON data from the POST request
  data = request.get_json() or request.form

  name = data.get("name", "").strip()
  bio = data.get("bio", "").strip()
  image_url = data.get("imageUrl", "").strip()

  # Basic validation
  if not name or not bio:
    return (
        jsonify({"error": "Name and Bio are required fields."}),
        400,
    )

  # Provide a fallback default image if URL is missing
  if not image_url:
    image_url = "https://via.placeholder.com/150"

  # Package data for rendering / returning to UI
  profile_data = {
      "name": name,
      "bio": bio,
      "imageUrl": image_url,
      "status": "Success",
  }

  return jsonify(profile_data), 200


if __name__ == "__main__":
  app.run(debug=True, port=5000)