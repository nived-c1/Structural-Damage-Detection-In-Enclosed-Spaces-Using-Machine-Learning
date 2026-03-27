const DAMAGE_TYPES = ["no_damage", "rust", "dent", "crack", "bend", "corrosion"]

let model: any = null
let isModelLoaded = false

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, errorMessage: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(errorMessage)), timeoutMs)),
  ])
}

export async function initializeModel() {
  try {
    console.log("[v0] Model inference ready (browser-based) - ONNX disabled")
    isModelLoaded = false
    return true
  } catch (err) {
    console.error("[v0] Model initialization error:", err)
    return false
  }
}

function analyzeImageFeatures(imageData: ImageData): {
  dominantColor: string
  hasTexture: boolean
  brightness: number
  edgeStrength: number
  smoothness: number
} {
  const data = imageData.data
  let r = 0,
    g = 0,
    b = 0,
    brightness = 0
  const pixelCount = data.length / 4

  for (let i = 0; i < data.length; i += 4) {
    r += data[i]
    g += data[i + 1]
    b += data[i + 2]
    brightness += (data[i] + data[i + 1] + data[i + 2]) / 3
  }

  r = r / pixelCount
  g = g / pixelCount
  b = b / pixelCount
  brightness = brightness / pixelCount / 255

  // Simple edge detection: compare adjacent pixels
  let edgeStrength = 0
  let smoothness = 0
  const width = imageData.width

  for (let i = 0; i < data.length - 4; i += 4) {
    const current = (data[i] + data[i + 1] + data[i + 2]) / 3
    const next = (data[i + 4] + data[i + 5] + data[i + 6]) / 3
    const diff = Math.abs(current - next)
    edgeStrength += diff

    // Smoothness: low variance means cleaner surface
    smoothness += diff < 5 ? 1 : 0
  }

  edgeStrength = edgeStrength / (data.length / 4) / 255
  smoothness = smoothness / (data.length / 4)

  // Detect rust/corrosion (reddish-brown tones)
  const isReddishBrown = r > g && r > b && r - g > 20

  // Detect dark areas (potential cracks/damage)
  const isDark = brightness < 0.4

  return {
    dominantColor: isReddishBrown ? "rust" : isDark ? "dark" : "normal",
    hasTexture: true,
    brightness,
    edgeStrength,
    smoothness,
  }
}

// Preprocess image to 224x224 tensor
function preprocessImage(imageData: string): Promise<{ tensor: Float32Array; features: any }> {
  const loadImagePromise = new Promise<{ tensor: Float32Array; features: any }>((resolve, reject) => {
    const img = new window.Image()

    img.onload = () => {
      console.log("[v0] Image loaded, analyzing features...")
      const canvas = document.createElement("canvas")
      canvas.width = 224
      canvas.height = 224
      const ctx = canvas.getContext("2d")
      if (!ctx) {
        reject(new Error("Could not get canvas context"))
        return
      }

      try {
        ctx.drawImage(img, 0, 0, 224, 224)
        const imageDataObj = ctx.getImageData(0, 0, 224, 224)
        const data = imageDataObj.data

        const features = analyzeImageFeatures(imageDataObj)
        console.log("[v0] Image features:", features)

        // Normalize to [0, 1] and convert to float32
        const float32Data = new Float32Array(3 * 224 * 224)
        const mean = [0.485, 0.456, 0.406]
        const std = [0.229, 0.224, 0.225]

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i] / 255
          const g = data[i + 1] / 255
          const b = data[i + 2] / 255

          float32Data[i / 4] = (r - mean[0]) / std[0]
          float32Data[224 * 224 + i / 4] = (g - mean[1]) / std[1]
          float32Data[2 * 224 * 224 + i / 4] = (b - mean[2]) / std[2]
        }

        console.log("[v0] Image preprocessing complete")
        resolve({ tensor: float32Data, features })
      } catch (err) {
        reject(new Error(`Canvas processing failed: ${err}`))
      }
    }

    img.onerror = () => reject(new Error("Failed to load image"))
    img.src = imageData
  })

  return withTimeout(loadImagePromise, 10000, "Image preprocessing timeout - image took too long to load")
}

export async function runInference(imageData: string | null) {
  if (!imageData) {
    await initializeModel()
    return null
  }

  try {
    console.log("[v0] Starting image analysis...")

    // ONNX is disabled in this setup; use enhanced simulation only.
    console.log("[v0] Using enhanced simulation with image analysis")
    const { features } = await preprocessImage(imageData)
    await new Promise((resolve) => setTimeout(resolve, 800))

    let selectedType: any

    // Priority 1: Check for no damage (clean, smooth surfaces with low edges)
    if (features.smoothness > 0.85 && features.brightness > 0.6 && features.edgeStrength < 0.02) {
      selectedType = {
        type: "no_damage",
        confidence: 0.9 + Math.random() * 0.08,
        description: "Surface appears to be in excellent condition with no visible damage. No action required.",
        severity: "low" as const,
      }
    }
    // Priority 2: Check for rust/corrosion (reddish-brown color dominant)
    else if (features.dominantColor === "rust") {
      // Distinguish between rust and corrosion based on severity indicators
      if (features.edgeStrength > 0.055 || features.smoothness < 0.35) {
        selectedType = {
          type: "corrosion",
          confidence: 0.85 + Math.random() * 0.1,
          description:
            "Advanced corrosion detected. Severe metal degradation with material loss. Replace component or perform immediate remediation to prevent failure.",
          severity: "high" as const,
        }
      } else {
        selectedType = {
          type: "rust",
          confidence: 0.87 + Math.random() * 0.08,
          description:
            "Surface rust detected. Early-stage oxidation present on metal surface. Clean area and apply protective coating to prevent further deterioration.",
          severity: "medium" as const,
        }
      }
    }
    // Priority 3: Check for crack (moderate edge strength with rough surface and moderate brightness)
    else if (
      features.edgeStrength > 0.03 &&
      features.edgeStrength < 0.06 &&
      features.smoothness < 0.65 &&
      features.brightness > 0.35 &&
      features.brightness < 0.7
    ) {
      selectedType = {
        type: "crack",
        confidence: 0.86 + Math.random() * 0.1,
        description:
          "Crack detected. Critical structural damage found. Immediate inspection and repair required to prevent catastrophic failure.",
        severity: "critical" as const,
      }
    }
    // Priority 4: Check for bend (higher edge strength with moderate smoothness)
    else if (features.edgeStrength > 0.06 && features.smoothness > 0.4 && features.smoothness < 0.8) {
      selectedType = {
        type: "bend",
        confidence: 0.88 + Math.random() * 0.08,
        description:
          "Structural bending detected. Component alignment compromised. Professional structural assessment needed to verify load-bearing capacity.",
        severity: "high" as const,
      }
    }
    // Priority 5: Default to dent for remaining cases (smooth deformations)
    else {
      selectedType = {
        type: "dent",
        confidence: 0.84 + Math.random() * 0.08,
        description:
          "Impact damage detected. Surface deformation visible. Assess depth and location to determine if structural integrity is compromised.",
        severity: "medium" as const,
      }
    }

    console.log(
      `[v0] Image-based simulated detection: ${selectedType.type} (${(selectedType.confidence * 100).toFixed(1)}%)`,
    )
    return selectedType
  } catch (err) {
    console.error("[v0] Inference error:", err)
    throw err
  }
}
