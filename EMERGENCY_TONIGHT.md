# Emergency Overnight Plan - Real Offline AI Model

## Timeline: 6 Hours Total

### Hour 1: Get Dataset (30 min)
1. Download this small dataset: https://www.kaggle.com/datasets/fantacher/neu-metal-surface-defects-data
2. Extract and organize:
   \`\`\`
   dataset/
   ├── rust_corrosion/  (grab 100 images from "Rolled-in Scale" + "Pitted_surface")
   ├── dent/            (grab 100 images from "Patches")
   ├── fatigue_crack/   (grab 100 images from "Crazing")
   └── no_damage/       (grab 100 images - mix of cleanest from all categories)
   \`\`\`

### Hour 2: Train Fast Model (30 min)
1. Open Google Colab: https://colab.research.google.com
2. Upload the ultra-fast training notebook (created below)
3. Upload your dataset.zip
4. Click "Run All" and wait 20-30 minutes
5. Download `damage_model.onnx` when done

### Hour 3: Setup Offline (1 hour)
1. Download project from GitHub
2. Run: `npm install`
3. Copy `damage_model.onnx` to `public/` folder
4. Run: `npm run dev`
5. Test with sample images

### Hours 4-6: Test & Prepare (3 hours)
- Test with 10 different images
- Take screenshots of successful detections
- Prepare presentation slides
- Practice demo flow

---

## What You'll Have:
- Real AI model trained on metal defects
- Works 100% offline (no internet needed)
- Actual damage detection (not simulated)
- Professional web interface
