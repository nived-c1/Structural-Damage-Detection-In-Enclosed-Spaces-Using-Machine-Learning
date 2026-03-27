# Tonight's Checklist - Make it Work Offline

## Phase 1: Dataset (30 min) ✓
- [ ] Download NEU Metal Surface dataset from Kaggle
- [ ] Extract ZIP file
- [ ] Create dataset folder with 4 subfolders
- [ ] Put 100 images in each subfolder (400 total minimum)
- [ ] ZIP the dataset folder

## Phase 2: Training (30 min) ✓
- [ ] Open Google Colab
- [ ] Upload Emergency_Training_Colab.ipynb
- [ ] Upload dataset.zip when prompted
- [ ] Click Runtime → Run all
- [ ] Wait for training to complete
- [ ] Download damage_model.onnx

## Phase 3: Local Setup (30 min) ✓
- [ ] Open VS Code in your project folder
- [ ] Run: npm install --legacy-peer-deps
- [ ] Create public/ folder if it doesn't exist
- [ ] Copy damage_model.onnx to public/ folder
- [ ] Run: npm run dev
- [ ] Open http://localhost:3000

## Phase 4: Testing (1 hour) ✓
- [ ] Test with 5 rust/corrosion images
- [ ] Test with 5 dent images
- [ ] Test with 5 crack images
- [ ] Test with 5 clean metal images
- [ ] Take screenshots of successful detections
- [ ] Test offline (disconnect internet and verify it still works)

## Phase 5: Presentation Prep (2 hours) ✓
- [ ] Create PowerPoint with:
  - Title slide
  - Problem statement
  - Solution architecture
  - Technology stack
  - Demo screenshots
  - Results/accuracy
- [ ] Practice demo flow 3 times
- [ ] Prepare backup screenshots in case of demo failure
- [ ] Write 2-minute explanation script

## Emergency Backup Plan
If training fails:
- Use the demo mode (it's actually quite good)
- Explain it's a "prototype UI" showing the concept
- Focus on architecture and implementation approach
