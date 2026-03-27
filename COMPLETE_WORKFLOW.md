# Complete Workflow: From Training to Deployment

## Step 1: Train Model in Google Colab

### 1.1 Open Colab Notebook
- Go to [Google Colab](https://colab.research.google.com)
- Upload your `Damage_Detection_Training.ipynb` file
- Or create a new notebook and copy the code from the file

### 1.2 Upload Dataset
\`\`\`python
# Run this cell to upload your dataset.zip
from google.colab import files
import zipfile

uploaded = files.upload()  # Click and select your dataset.zip

for filename in uploaded.keys():
    with zipfile.ZipFile(filename, 'r') as zip_ref:
        zip_ref.extractall('/content/')
\`\`\`

### 1.3 Verify Dataset Structure
\`\`\`python
# Run this cell to check your dataset
import os

dataset_path = '/content/dataset'
for category in os.listdir(dataset_path):
    category_path = os.path.join(dataset_path, category)
    if os.path.isdir(category_path):
        num_images = len([f for f in os.listdir(category_path) if f.endswith(('.jpg', '.jpeg', '.png'))])
        print(f"{category}: {num_images} images")
\`\`\`

### 1.4 Run Training
- Execute all cells in order (or click Runtime → Run all)
- Training will take 5-15 minutes depending on your dataset size
- GPU will be used automatically if available

### 1.5 Download Trained Model
After training completes, the notebook automatically downloads `damage_model.onnx` (optional).

> NOTE: If your workflow only uses PyTorch with `trained_model.pth`, you can skip ONNX export and keep the `.pth` file instead.

---

## Step 2: Add Model to Your Next.js Project

### 2.1 Locate the Downloaded Model
- Check your Downloads folder for `damage_model.onnx`
- File size should be 10-50 MB depending on your model

### 2.2 Add to Project
**Option A: Direct Copy (if running locally)**
\`\`\`bash
# Copy the model to your project's public folder
cp ~/Downloads/damage_model.onnx ./public/damage_model.onnx
\`\`\`

**Option B: Via GitHub**
1. Push your code to GitHub using the GitHub button in v0
2. Clone the repo locally: `git clone <your-repo-url>`
3. Copy `damage_model.onnx` to the `public/` folder
4. Commit and push:
   \`\`\`bash
   git add public/damage_model.onnx
   git commit -m "Add trained damage detection model"
   git push
   \`\`\`

**Option C: Direct Upload in v0**
- In v0, you can drag and drop the `damage_model.onnx` file into the chat
- Ask v0 to add it to the `public/` folder

---

## Step 3: Test Your Model

### 3.1 Start Development Server
\`\`\`bash
npm run dev
\`\`\`

### 3.2 Open in Browser
- Go to `http://localhost:3000`
- You should see the damage detection interface

### 3.3 Upload Test Image
- Click "Select Images" or drag an image
- The system will:
  1. Check for `public/damage_model.onnx`
  2. Load the model (takes 2-5 seconds first time)
  3. Run inference on your image
  4. Display detected damage types with confidence scores

### 3.4 Verify Real AI Detection
- Look for "Model loaded successfully" in the console
- Results should be based on your actual training data
- If you see "Demo Mode" warning, the model file wasn't found

---

## Step 4: Deploy to Production

### 4.1 Deploy to Vercel
1. Click "Publish" button in v0 (top right)
2. Or push to GitHub and deploy via Vercel dashboard
3. Vercel will automatically include the `public/damage_model.onnx` file

### 4.2 Test Production Deployment
- Visit your deployed URL
- Upload test images
- Verify model is working correctly

---

## Troubleshooting

### Model Not Loading
**Issue:** "Demo Mode" appears or "Model not found"

**Solutions:**
1. Check `public/damage_model.onnx` exists
2. File name must be exact: `damage_model.onnx`
3. Clear browser cache and reload
4. Check browser console for errors (F12)

### Low Accuracy
**Issue:** Model gives wrong predictions

**Solutions:**
1. Need more training images (aim for 100+ per category)
2. Train for more epochs (increase from 20 to 50)
3. Better quality/variety in training images
4. Balance dataset (equal images per category)

### Model Too Large
**Issue:** `damage_model.onnx` is very large (>100 MB)

**Solutions:**
1. Use a smaller base model (MobileNetV2 instead of ResNet)
2. Reduce image input size in training
3. Use model quantization

---

## Summary Checklist

- [ ] Dataset organized in 4 folders (rust_corrosion, dent, fatigue_crack, no_damage)
- [ ] Uploaded dataset.zip to Colab
- [ ] Ran all training cells successfully
- [ ] Downloaded `damage_model.onnx` from Colab
- [ ] Copied model to `public/damage_model.onnx` in project
- [ ] Started dev server with `npm run dev`
- [ ] Tested with sample images
- [ ] Verified real AI detection is working
- [ ] Deployed to production (optional)

---

## Next Steps

After successfully deploying:
1. Collect more real-world images to improve accuracy
2. Retrain periodically with new data
3. Add more damage categories if needed
4. Fine-tune confidence thresholds
5. Add image preprocessing for better results

Your damage detection system is now fully operational!
