# How to Upload Dataset to Google Colab

## **Method 1: Upload ZIP File (RECOMMENDED)**

### Step 1: Compress your dataset folder
On your computer, compress the `dataset/` folder into a ZIP file:
- **Windows:** Right-click dataset folder → Send to → Compressed (zipped) folder
- **Mac:** Right-click dataset folder → Compress "dataset"

### Step 2: Upload to Colab
\`\`\`python
# Run this in a Colab cell
from google.colab import files
import zipfile
import os

# Upload the ZIP file
print("Click 'Choose Files' and select your dataset.zip")
uploaded = files.upload()

# Extract the ZIP
for filename in uploaded.keys():
    print(f'Extracting {filename}...')
    with zipfile.ZipFile(filename, 'r') as zip_ref:
        zip_ref.extractall('/content/')
    print('Done!')

# Verify the structure
print("\nDataset structure:")
os.system('ls -R /content/dataset/')
\`\`\`

---

## **Method 2: Google Drive (For Large Datasets)**

### Step 1: Upload dataset to Google Drive
1. Go to Google Drive
2. Upload your entire `dataset/` folder

### Step 2: Mount Drive in Colab
\`\`\`python
# Run this in a Colab cell
from google.colab import drive
drive.mount('/content/drive')

# Copy dataset from Drive to Colab
import shutil
shutil.copytree('/content/drive/MyDrive/dataset', '/content/dataset')

print("Dataset copied successfully!")
\`\`\`

---

## **Method 3: Upload Individual Folders**

\`\`\`python
# Run this in a Colab cell
from google.colab import files
import os

# Create dataset structure
categories = ['rust_corrosion', 'dent', 'fatigue_crack', 'no_damage']
os.makedirs('/content/dataset', exist_ok=True)

for category in categories:
    os.makedirs(f'/content/dataset/{category}', exist_ok=True)
    print(f'\n--- Upload images for {category} ---')
    uploaded = files.upload()
    
    # Move uploaded files to the correct folder
    for filename in uploaded.keys():
        os.rename(filename, f'/content/dataset/{category}/{filename}')
    
    print(f'✓ {len(uploaded)} images uploaded to {category}/')

print("\n✓ All categories uploaded!")
\`\`\`

---

## **Method 4: Download from URL (Kaggle/Web)**

\`\`\`python
# For Kaggle datasets
!pip install -q kaggle

# Upload your kaggle.json
from google.colab import files
files.upload()  # Upload kaggle.json

!mkdir -p ~/.kaggle
!cp kaggle.json ~/.kaggle/
!chmod 600 ~/.kaggle/kaggle.json

# Download dataset
!kaggle datasets download -d fantacher/neu-metal-surface-defects-data
!unzip neu-metal-surface-defects-data.zip -d /content/dataset/
\`\`\`

---

## **Verify Upload Success**

\`\`\`python
import os

def count_images(directory):
    count = 0
    for root, dirs, files in os.walk(directory):
        count += len([f for f in files if f.lower().endswith(('.jpg', '.jpeg', '.png'))])
    return count

categories = ['rust_corrosion', 'dent', 'fatigue_crack', 'no_damage']
print("Dataset Summary:")
print("-" * 40)
for category in categories:
    path = f'/content/dataset/{category}'
    if os.path.exists(path):
        count = count_images(path)
        print(f"{category:20s}: {count:4d} images")
    else:
        print(f"{category:20s}: NOT FOUND")
print("-" * 40)
\`\`\`

---

## **Quick Start: Use Method 1 (ZIP Upload)**

It's the fastest and most reliable method for most datasets under 100MB.
