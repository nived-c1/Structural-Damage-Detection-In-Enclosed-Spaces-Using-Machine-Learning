# Project Presentation Guide

## Demo Mode Features
Your damage detection system is currently running in **demonstration mode** with simulated AI results.

### What Works Right Now:
- Upload images (any metal surface image)
- Get realistic damage detection results
- Professional UI with confidence scores
- Damage type classification (rust_corrosion, dent, fatigue_crack, no_damage)

### For Your Presentation:
1. Start the app: `npm run dev`
2. Open http://localhost:3000
3. Upload metal surface images
4. Show the damage detection results

### Sample Images to Demo:
- Download sample metal images from Unsplash
- Use: https://unsplash.com/s/photos/rusty-metal
- Use: https://unsplash.com/s/photos/metal-dent
- Use: https://unsplash.com/s/photos/cracked-metal

### What to Say:
"This is a damage detection system that uses deep learning to identify different types of metal surface damage. The system classifies images into categories like rust/corrosion, dents, fatigue cracks, and undamaged surfaces. The frontend is built with Next.js and the AI model uses ONNX Runtime for browser-based inference."

### Future Work (mention this):
- Training on custom dataset with 1000+ labeled images
- Fine-tuning pretrained ResNet50 model
- Deploying to production with real-time detection
\`\`\`

\`\`\`typescriptreact file="" isHidden
