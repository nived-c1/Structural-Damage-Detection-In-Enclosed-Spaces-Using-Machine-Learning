# Dataset Preparation Guide

This guide helps you prepare a dataset for training the damage detection model.

## Quick Start

### Option 1: Use the Dataset Helper Script (Recommended)

\`\`\`bash
python scripts/download_dataset.py
\`\`\`

This interactive script will help you:
- Create the proper folder structure
- Download datasets from Kaggle
- Organize images into categories
- Check dataset statistics

### Option 2: Manual Setup

1. **Create folder structure:**
   \`\`\`
   dataset/
   ├── rust/
   ├── dent/
   ├── corrosion/
   ├── fatigue_crack/
   └── no_damage/
   \`\`\`

2. **Add images to each folder** (50-100+ per category)

3. **Train the model:**
   \`\`\`bash
   python scripts/train.py
   \`\`\`

## Public Damage Detection Datasets

### Kaggle Datasets (Free)
1. **Vehicle Damage Classification**
   - Username: `ultralyticsassist/vechicle-damage-classification`
   - Good for: dents, scratches, general damage

2. **Car Damage Detection**
   - Username: `anujms/car-damage-detection`
   - Good for: dents, scratches, broken parts

3. **COCO Car Damage**
   - Username: `lplenka/coco-car-damage-detection-dataset`
   - Good for: various vehicle damage types

### How to Download from Kaggle

1. **Install Kaggle CLI:**
   \`\`\`bash
   pip install kaggle
   \`\`\`

2. **Get API credentials:**
   - Go to https://www.kaggle.com/settings/account
   - Click "Create New API Token"
   - Save `kaggle.json` to:
     - Linux/Mac: `~/.kaggle/`
     - Windows: `C:\Users\<username>\.kaggle\`

3. **Download dataset:**
   \`\`\`bash
   kaggle datasets download -d ultralyticsassist/vechicle-damage-classification
   unzip vechicle-damage-classification.zip -d downloads/
   \`\`\`

## Organizing Your Dataset

### Image Requirements
- **Format:** JPG, PNG, BMP, or WebP
- **Size:** Any size (will be resized to 224x224 during training)
- **Quality:** Clear, well-lit images work best
- **Quantity:** Minimum 50 images per category, 100+ recommended

### Category Guidelines

#### 1. Rust (`dataset/rust/`)
- Surface rust, corrosion patches
- Oxidized metal surfaces
- Reddish-brown deterioration

#### 2. Dent (`dataset/dent/`)
- Physical deformations
- Impact damage
- Concave surface damage

#### 3. Corrosion (`dataset/corrosion/`)
- Chemical degradation
- Pitting corrosion
- Advanced deterioration

#### 4. Fatigue Crack (`dataset/fatigue_crack/`)
- Stress fractures
- Linear cracks
- Material failure lines

#### 5. No Damage (`dataset/no_damage/`)
- Clean, healthy surfaces
- Properly maintained areas
- Undamaged metal/paint

## Dataset Statistics

Check your dataset status:
\`\`\`bash
python scripts/download_dataset.py
# Select option 4: Show dataset statistics
\`\`\`

Expected output:
\`\`\`
📊 Dataset Statistics:
----------------------------------------
rust                :   80 images
dent                :   75 images
corrosion           :   90 images
fatigue_crack       :   70 images
no_damage           :  100 images
----------------------------------------
TOTAL               :  415 images
\`\`\`

## Using Your Own Images

If you're taking your own photos:

1. **Camera settings:**
   - Good lighting (natural or artificial)
   - Clear focus
   - Multiple angles of the same damage

2. **Organize by damage type:**
   - Review each image
   - Move to appropriate category folder
   - Remove blurry or unclear images

3. **Balance the dataset:**
   - Try to have similar numbers in each category
   - More variety = better model performance

## Training After Dataset Setup

Once you have 50+ images per category:

\`\`\`bash
# Train the model
python scripts/train.py

# Export to ONNX
python scripts/export_to_onnx.py

# Copy to web app
cp damage_model.onnx public/
\`\`\`

## Troubleshooting

**"Not enough images" error:**
- Add more images to categories with fewer than 50 images
- Check that images are in supported formats (jpg, png, etc.)

**"Kaggle API error":**
- Verify kaggle.json is in the correct location
- Check your internet connection
- Ensure you have accepted the dataset terms on Kaggle website

**Poor model accuracy:**
- Add more diverse images
- Balance the dataset (similar counts per category)
- Ensure images are clear and properly labeled
