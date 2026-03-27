# Offline Damage Detection System - Complete Setup Guide

## Overview
This system trains a custom damage detection model on your local machine and runs inference completely offline using a local Flask server.

## Prerequisites
- Python 3.8+
- PyTorch (with optional GPU support for faster training)
- Node.js 16+ (for the web app)

## Step 1: Setup Python Environment

\`\`\`bash
# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install torch torchvision torchaudio
pip install flask flask-cors pillow numpy
\`\`\`

## Step 2: Organize Your Dataset

Create a `dataset` folder in the project root with this structure:

\`\`\`
dataset/
├── rust/
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── dent/
│   ├── image1.jpg
│   └── ...
├── corrosion/
│   ├── ...
├── fatigue_crack/
│   ├── ...
└── no_damage/
    ├── ...
\`\`\`

**Requirements:**
- At least 50-100 images per category (more is better)
- Images should be 224x224 pixels (or larger, they'll be resized)
- Supported formats: JPG, PNG

## Step 3: Train the Model

From the project root with venv activated:

\`\`\`bash
python scripts/train.py
\`\`\`

This will:
- Load images from your `dataset` folder
- Split into 80% training, 20% validation
- Train for 50 epochs (adjust EPOCHS in the script if needed)
- Save the best model to `trained_model.pth`

**Training takes:**
- CPU: 30-60 minutes
- GPU: 5-15 minutes

### Monitor Training
The script outputs metrics each epoch. Look for:
- **Val Loss** decreasing (lower is better)
- **Accuracy** increasing (higher is better)

## Step 4: Start the Inference Server

With venv still activated:

\`\`\`bash
python scripts/inference_server.py
\`\`\`

You should see:
\`\`\`
[v0] Starting inference server on http://localhost:5000
[v0] Running on device: cpu (or cuda if GPU available)
\`\`\`

**Keep this terminal window open** while using the web app.

## Step 5: Run the Web App

In a **new terminal** (keep the server running):

\`\`\`bash
npm install
npm run dev
\`\`\`

The app will open at `http://localhost:3000`

## Step 6: Test Detection

1. Upload an image from the web interface
2. The app will send it to the local server
3. You should see results in 1-5 seconds

## Troubleshooting

### "Local server not running" error
- Make sure you ran `python scripts/inference_server.py` in a separate terminal
- Check that it's showing "Starting inference server on http://localhost:5000"

### Model not training or very slow
- Check you have enough GPU memory if using GPU
- Try reducing BATCH_SIZE in `scripts/train.py`
- CPU training is normal but takes longer

### Poor detection accuracy
- Add more training images (aim for 200+ per category)
- Check that images are properly labeled in folder structure
- Train for more epochs (increase EPOCHS in train.py)
- Use images similar to real ship inspection photos

### CORS or connection errors
- Ensure Flask server is running
- Check port 5000 is not in use: `lsof -i :5000` (Mac/Linux)
- Try `netstat -ano | findstr :5000` (Windows)

## Using the System

### For Daily Use:
1. Terminal 1: `python scripts/inference_server.py` (keep running)
2. Terminal 2: `npm run dev` (opens web app)
3. Upload images to detect damage

### Model Updates:
If you add more training data:
1. Add images to `dataset/` folder
2. Run `python scripts/train.py` again
3. Restart the inference server to load new model

## Performance Tips

- **Faster inference**: Use GPU if available
- **Better accuracy**: Add more training images
- **Faster training**: Use a GPU
- **Reduce model size**: Edit `scripts/train.py` to use `efficientnet_b1` instead of `efficientnet_b0`

## System Architecture

\`\`\`
Your Computer:
├── Web Browser (Next.js app on localhost:3000)
├── Local Flask Server (localhost:5000)
└── Trained Model (trained_model.pth)

Everything runs locally - no internet needed!
\`\`\`

## Next Steps

- Deploy model to production: Convert ONNX and use TensorFlow.js for pure browser inference
- Add database to store inspection results
- Add user authentication for multi-user access
- Create API endpoint for mobile apps
