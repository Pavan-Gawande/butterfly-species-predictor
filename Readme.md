# Butterfly Species Predictor

A Flask-based web application that predicts butterfly species from an uploaded image using a trained CNN (`.h5` model). The app provides an interactive UI with image preview, prediction results, and confidence percentages for each species.



## Features
- Drag & drop or browse image upload
- CNN-based butterfly species classification
- Displays top prediction with confidence
- Shows confidence percentages for other species
- Clean, responsive UI



## Tech Stack
- **Backend:** Flask, TensorFlow (Keras)
- **Frontend:** HTML, CSS, JavaScript
- **Model:** CNN (`.h5`)
- **Others:** NumPy, Pillow



## Project Structure
```

.
├── app.py
├── model.h5
├── templates/
│   └── index.html
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
├── uploads/          # created at runtime
├── requirements.txt
└── README.md

````



## How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Pavan-Gawande/butterfly-species-predictor.git
cd butterfly-species-predictor
````

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Flask app

```bash
python app.py
```

### 4. Open in browser

```
http://127.0.0.1:5000/
```



## Model Details

* Input size: **128 × 128**
* Normalized input (`/255`)
* Number of classes: **6**
* Predictions returned in **descending confidence order**

### Classes

* Blue_Tiger
* Common_Grass_Yellow
* Common_Jezebel
* Common_Rose
* Indian_Red_Pierrot
* Plain_Tiger

## Future Improvements

* Animated confidence bars
* Mobile UI optimizations
* Model deployment on cloud (Render / Railway)
* Top-k prediction filtering