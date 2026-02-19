from flask import Flask, render_template, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image
import os

app = Flask(__name__)
app.config["UPLOAD_FOLDER"] = "uploads"

model = tf.keras.models.load_model("model.h5")

NUM_CLASSES = 6

def preprocess_image(image_path):
    img = Image.open(image_path).convert("RGB")
    img = img.resize((128, 128))
    img = np.array(img) / 255.0   
    img = np.expand_dims(img, axis=0)
    return img

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files["file"]

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    filepath = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
    file.save(filepath)

    img = preprocess_image(filepath)
    preds = model.predict(img)[0]   

    sorted_indices = np.argsort(preds)[::-1]
    print( "Sorted Indices:", sorted_indices )

    sorted_predictions = [
        {
            "class_index": int(i),
            "confidence": float(preds[i])
        }
        for i in sorted_indices
    ]
    print( "Sorted Predictions:", sorted_predictions )

    return jsonify({
        "predictions": sorted_predictions
    })

if __name__ == "__main__":
    app.run(debug=True)
