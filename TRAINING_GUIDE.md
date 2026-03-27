# Ship Damage Detection System - Training Guide

This guide walks you through training a custom damage detection model on your dataset and deploying it offline.

## Prerequisites

- Python 3.8+
- PyTorch (CPU or GPU)
- Your labeled dataset organized by damage type

## Dataset Structure

Organize your images in the following folder structure:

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
│   ├── image1.jpg
│   └── ...
├── fatigue_crack/
│   ├── image1.jpg
│   └── ...
└── no_damage/
    ├── image1.jpg
    └── ...
\`\`\`

Each category should have at least 50-100 images for reasonable results. More images = better model.

## Step 1: Install Dependencies

\`\`\`bash
# Install Python dependencies
pip install torch torchvision onnx onnxruntime

# Or if you have a GPU:
# pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118 onnx onnxruntime
\`\`\`

## Step 2: Place Your Dataset

1. Create a `dataset` folder in the project root
2. Copy your organized images into the `dataset` folder
3. Verify the structure matches the format above

## Step 3: Train the Model

\`\`\`bash
# Run the training script
python scripts/train.py
\`\`\`

The script will:
- Load images from the dataset folder
- Split data into 80% training, 20% validation
- Train an EfficientNet-B0 model for 50 epochs
- Save the best model to `trained_model.pth`
- Display accuracy and loss metrics

**Expected output:**
\`\`\`
[v0] Loading dataset...
[v0] Loaded 500 images
[v0] Train samples: 400, Val samples: 100
[v0] Training on device: cuda (or cpu)
[v0] Epoch 1/50 - Train Loss: 1.2345, Val Loss: 1.0234, Accuracy: 65.00%
...
[v0] Epoch 50/50 - Train Loss: 0.1234, Val Loss: 0.2145, Accuracy: 94.50%
[v0] Training complete! Best model saved to ./trained_model.pth
\`\`\`

### Training Tips

- **More epochs**: If training loss is still decreasing at epoch 50, increase EPOCHS in the script
- **GPU**: Training is much faster on GPU. If available, it will use automatically
- **Learning rate**: If accuracy plateaus, try reducing LEARNING_RATE (e.g., 0.0005)
- **Batch size**: Increase BATCH_SIZE if you have GPU memory available (default 16)

## Step 4: Export Model to ONNX

ONNX format allows the model to run in the browser without needing Python:

\`\`\`bash
# Export the trained model
python scripts/export_to_onnx.py
\`\`\`

This creates `public/damage_model.onnx` - the model your web app will use.

**Expected output:**
\`\`\`
[v0] Loading trained model...
[v0] Converting to ONNX format...
[v0] Model exported to ./public/damage_model.onnx
[v0] ONNX model verified successfully!
\`\`\`

## Step 5: Run the Web App

\`\`\`bash
# Install dependencies (if not done yet)
npm install

# Start development server
npm run dev
\`\`\`

Visit `http://localhost:3000` to see your app.

When you upload an image, it will:
1. Load your custom trained model
2. Run inference completely offline (no API calls)
3. Display damage classification with confidence scores

## How It Works

1. **Training** (`train.py`):
   - Uses EfficientNet-B0 pretrained on ImageNet
   - Fine-tunes on your damage dataset
   - Outputs PyTorch model checkpoint

2. **Export** (`export_to_onnx.py`):
   - Converts PyTorch model to ONNX format
   - ONNX runs in browsers via WebAssembly
   - No server needed, 100% offline

3. **Inference** (`lib/model-inference.ts`):
   - Loads ONNX model in browser
   - Preprocesses images (resize to 224x224, normalize)
   - Runs model, returns damage classification

## Troubleshooting

### "No module named 'torch'"
\`\`\`bash
pip install torch torchvision
\`\`\`

### Dataset not found
- Ensure `dataset/` folder exists in project root
- Verify folder names match exactly: `rust`, `dent`, `corrosion`, `fatigue_crack`, `no_damage`
- Check that images are in subfolders, not the root

### ONNX export fails
- Make sure `trained_model.pth` exists
- Check that `public/` folder exists
- Try deleting `public/damage_model.onnx` if it exists and re-export

### Model not loading in browser
- Check browser console (F12 → Console tab) for errors
- Ensure `public/damage_model.onnx` file is ~50-100MB
- Try refreshing the page to clear cache

### Low accuracy after training
- **More data**: Collect more images per category
- **Better quality**: Ensure images show actual damage clearly
- **More epochs**: Increase EPOCHS in train.py to 100+
- **Data augmentation**: The script already includes flips/rotations; consider more

## Deploying Your Model

### Option 1: GitHub (Recommended)
\`\`\`bash
# Push code to GitHub
git push origin main
\`\`\`

Then click "Publish" in v0 UI to deploy to Vercel.

### Option 2: Local Deployment
Your model runs 100% offline. To share:
1. Download the project (ZIP)
2. Share `public/damage_model.onnx` with others
3. They extract and run `npm install && npm run dev`

## Advanced Configuration

Edit `scripts/train.py` to customize:

\`\`\`python
# Change these values
DAMAGE_TYPES = ["rust", "dent", "corrosion", "fatigue_crack", "no_damage"]
BATCH_SIZE = 16        # Increase for faster training (needs GPU memory)
EPOCHS = 50            # More epochs = more training time
LEARNING_RATE = 0.001  # Lower = slower but more stable
\`\`\`

## Next Steps

- Add more damage categories by creating new folders in `dataset/`
- Collect more images for better accuracy
- Tune hyperparameters and retrain
- Deploy to production with your trained model

Good luck!
