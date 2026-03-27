# Clean Metal Surface Dataset Guide

This guide helps you collect undamaged metal surface images for the **no_damage** category.

## Why You Need This

The damage detection model needs to learn what **healthy, undamaged metal** looks like so it can distinguish between damaged and clean surfaces.

## Quick Start

Run the helper script:

\`\`\`bash
python scripts/download_clean_metal_images.py
\`\`\`

## Best Sources for Clean Metal Images

### 1. Free Stock Photo Websites

**Unsplash** (Best Quality)
- URL: https://unsplash.com
- Search terms:
  - "clean steel surface"
  - "polished metal texture"
  - "stainless steel"
  - "aluminum sheet"
  - "chrome surface"

**Pexels**
- URL: https://www.pexels.com
- Great for industrial metal textures
- High-resolution downloads

**Pixabay**
- URL: https://pixabay.com
- Royalty-free images
- Various metal types

### 2. Texture Websites

**Textures.com** (formerly CGTextures)
- URL: https://www.textures.com
- Search: "metal clean", "steel plate"
- Free tier available

**Poly Haven**
- URL: https://polyhaven.com/textures
- High-quality PBR textures
- CC0 license (completely free)

## Recommended Search Terms

Use these when searching for images:

- clean steel surface
- polished metal texture
- stainless steel surface
- aluminum sheet texture
- clean ship hull
- metal plate
- industrial metal surface
- chrome metal surface
- brushed metal
- clean steel plate
- galvanized steel
- metal panel texture

## Manual Download Steps

### Step 1: Visit Photo Website
Go to any of the recommended websites above.

### Step 2: Search for Clean Metal
Use the search terms listed above.

### Step 3: Download Images
1. Click on the image
2. Download the highest resolution available
3. Save to `dataset/no_damage/` folder

### Step 4: Repeat
Download **50-100 images** for best training results.

### Step 5: Verify
\`\`\`bash
python scripts/download_clean_metal_images.py
# Choose option 4 to check image count
\`\`\`

## Image Quality Guidelines

### Good Examples ✅
- Clean, smooth metal surfaces
- Well-lit, clear focus
- Various metal types (steel, aluminum, chrome)
- Different finishes (polished, brushed, matte)
- Close-up textures
- Industrial metal sheets

### Avoid ❌
- Rusty or corroded metal
- Dented or damaged surfaces
- Scratched or weathered metal
- Very dark or blurry images
- Images with logos or text
- Painted surfaces (unless you want to detect damage on painted metal)

## Automated Download (Advanced)

If you want to automate downloads, you can use the Unsplash API:

### 1. Register for Unsplash API
- Go to https://unsplash.com/developers
- Create a new application
- Get your API key

### 2. Install Python Package
\`\`\`bash
pip install python-unsplash
\`\`\`

### 3. Use the API
\`\`\`python
from unsplash.api import Api
from unsplash.auth import Auth

# Your credentials
client_id = "YOUR_UNSPLASH_ACCESS_KEY"
client_secret = "YOUR_UNSPLASH_SECRET_KEY"

auth = Auth(client_id, client_secret, redirect_uri="")
api = Api(auth)

# Search and download
photos = api.search.photos("clean steel surface", per_page=30)
# Download photos['results'] to dataset/no_damage/
\`\`\`

## Dataset Balance

After collecting clean metal images, check your dataset balance:

\`\`\`bash
python scripts/download_dataset.py
# Choose option 4: Show dataset statistics
\`\`\`

Expected output:
\`\`\`
📊 Dataset Statistics:
----------------------------------------
rust                :   80 images
dent                :   75 images
corrosion           :   90 images
fatigue_crack       :   70 images
no_damage           :  100 images  ← Should be 50-100+
----------------------------------------
TOTAL               :  415 images
\`\`\`

## Training After Collection

Once you have 50+ clean metal images:

\`\`\`bash
# Check dataset
python scripts/download_clean_metal_images.py  # Option 4

# Train model
python scripts/train.py

# Export to ONNX
python scripts/export_to_onnx.py

# Use in web app
cp damage_model.onnx public/
\`\`\`

## Tips for Best Results

1. **Variety is key:** Get different types of metal (steel, aluminum, chrome)
2. **Different lighting:** Indoor, outdoor, natural, artificial
3. **Various angles:** Straight-on, angled, close-up
4. **Different finishes:** Polished, brushed, matte, satin
5. **Balance dataset:** Try to match the quantity of damage images

## Quick Reference

| Task | Command |
|------|---------|
| Run helper script | `python scripts/download_clean_metal_images.py` |
| Check image count | Select option 4 in helper script |
| View instructions | Select option 1 in helper script |
| Create folder | Script creates it automatically |

## Troubleshooting

**"Not enough images" during training:**
- Download more images (aim for 50-100+)
- Check images are in correct format (jpg, png, etc.)

**Model detects damage in clean images:**
- Add more diverse clean images
- Ensure images are truly undamaged
- Balance with other categories

**Download issues:**
- Check internet connection
- Try different websites
- Use manual download instead of automated
