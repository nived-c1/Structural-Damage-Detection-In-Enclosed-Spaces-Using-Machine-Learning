# Step 1: Download and Organize Dataset (30 minutes)

## Part A: Download NEU Metal Surface Dataset (5 minutes)

1. **Go to Kaggle:**
   - Open: https://www.kaggle.com/datasets/fantacher/neu-metal-surface-defects-data
   
2. **Sign in to Kaggle** (create free account if needed)

3. **Click the "Download" button** at the top right (73 MB)

4. **Wait for download** - file will be named something like `neu-metal-surface-defects-data.zip`

5. **Extract the ZIP file** to your computer (right-click → Extract All)

## Part B: Create Your Dataset Folder Structure (2 minutes)

1. **In your project folder**, create this structure:
   \`\`\`
   your-project/
   └── dataset/
       ├── rust_corrosion/
       ├── dent/
       ├── fatigue_crack/
       └── no_damage/
   \`\`\`

2. **How to create folders:**
   - Windows: Right-click → New → Folder
   - Mac: Right-click → New Folder
   - Or use terminal: `mkdir -p dataset/rust_corrosion dataset/dent dataset/fatigue_crack dataset/no_damage`

## Part C: Organize Images (20 minutes)

After extracting the NEU dataset, you'll see folders like:
- `crazing/`
- `inclusion/`
- `patches/`
- `pitted_surface/`
- `rolled-in_scale/`
- `scratches/`

**Copy images like this:**

### 1. rust_corrosion folder (100 images):
- Copy ALL images from `rolled-in_scale/` (looks rusty/oxidized)
- Copy 50 images from `patches/` (chemical corrosion patterns)
- Total: ~100 images

### 2. dent folder (100 images):
- Copy ALL images from `pitted_surface/` (indentations/dents)
- Copy 50 images from `patches/` (remaining ones with deformations)
- Total: ~100 images

### 3. fatigue_crack folder (100 images):
- Copy ALL images from `crazing/` (crack patterns)
- Copy ALL images from `scratches/` (linear damage)
- Total: ~100 images

### 4. no_damage folder (50 images):
- Copy 50 cleanest images from `inclusion/` (these have minimal visible defects)
- OR download 50 clean metal images from:
  - https://unsplash.com/s/photos/clean-metal-surface
  - Save as JPG to `dataset/no_damage/`

## Part D: Create ZIP File (3 minutes)

1. **Right-click the `dataset` folder**
2. **Select "Send to → Compressed (zipped) folder"** (Windows)
   - Or **"Compress"** (Mac)
3. **Name it:** `dataset.zip`
4. **This file is ready for Colab upload!**

## Quick Check:

Your `dataset.zip` should contain:
\`\`\`
dataset/
├── rust_corrosion/    (~100 images)
├── dent/              (~100 images)
├── fatigue_crack/     (~100 images)
└── no_damage/         (~50 images)
\`\`\`

**Total: ~350 images minimum**

---

## If You Don't Have Time for NEU Dataset:

**Ultra-Fast Alternative (Google Images):**

1. Search Google Images for:
   - "metal rust" → Download 100 images → Save to `rust_corrosion/`
   - "metal dent" → Download 100 images → Save to `dent/`
   - "metal crack" → Download 100 images → Save to `fatigue_crack/`
   - "clean metal surface" → Download 50 images → Save to `no_damage/`

2. Use filter: Tools → Usage Rights → Creative Commons licenses

3. ZIP the dataset folder

---

## Next Step:

Once you have `dataset.zip`, move to Step 2 in `EMERGENCY_TONIGHT.md` → Upload to Colab and train!
