// Object that stores all filter settings and their limits
let filters = {
    brightness: { value: 100, min: 0, max: 200, unit: "%" },
    contrast: { value: 100, min: 0, max: 200, unit: "%" },
    saturation: { value: 100, min: 0, max: 200, unit: "%" },
    hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
    blur: { value: 0, min: 0, max: 20, unit: "px" },
    grayscale: { value: 0, min: 0, max: 100, unit: "%" },
    sepia: { value: 0, min: 0, max: 100, unit: "%" },
    opacity: { value: 100, min: 0, max: 100, unit: "%" },
    invert: { value: 0, min: 0, max: 100, unit: "%" },
}

// Preset filter combinations for quick editing
const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 105,
        contrast: 110,
        saturation: 120,
        hueRotation: -10,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 80,
        hueRotation: 0,
        blur: 1,
        grayscale: 10,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 95,
        contrast: 120,
        saturation: 60,
        hueRotation: 0,
        blur: 0,
        grayscale: 30,
        sepia: 40,
        opacity: 100,
        invert: 0
    },

    cold: {
        brightness: 95,
        contrast: 110,
        saturation: 85,
        hueRotation: 10,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    dramatic: {
        brightness: 90,
        contrast: 140,
        saturation: 130,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }
};

// Get main DOM elements
const imageCanvas = document.getElementById('image-canvas');
const imageInput = document.getElementById('image-input');
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.getElementById('reset-btn');
const downloadButton = document.getElementById('download-btn');

// Variables to store image data
let file = null;
let image = null;

// Containers for UI elements
const filterContainer = document.querySelector('.filters');
const presetsContainer = document.querySelector('.presets');

// Creates one filter slider element
function createFilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    // Update filter value when slider moves
    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        applyFilter();
    })

    return div;
}

// Creates all filter sliders dynamically
function createFilters() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
        filterContainer.appendChild(filterElement);
    })
}

// Creates preset buttons dynamically
function createPresets() {
    Object.keys(presets).forEach(presetName => {
        const presetButton = document.createElement("button");
        presetButton.classList.add("btn")
        presetButton.innerText = presetName;
        presetsContainer.appendChild(presetButton);

        // Apply preset on click
        presetButton.addEventListener('click', () => {
            const preset = presets[presetName];

            Object.keys(preset).forEach(filterName => {
                filters[filterName].value = preset[filterName];
                applyFilter();
            })
        })
    })
}

// Initialize UI
createFilters();
createPresets();

// Load selected image
imageInput.addEventListener("change", (event) => {
    file = event.target.files[0];

    const imagePlaceholder = document.querySelector(".placeholder");
    imageCanvas.style.display = "block";
    imagePlaceholder.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = image.width;
        imageCanvas.height = image.height;
        canvasCtx.drawImage(image, 0, 0);
    }
})

// Apply all selected filters to the canvas
function applyFilter() {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})`.trim();
    canvasCtx.drawImage(image, 0, 0);
}

// Reset all filters to default values
resetButton.addEventListener('click', () => {
    filters = {
        brightness: { value: 100, min: 0, max: 200, unit: "%" },
        contrast: { value: 100, min: 0, max: 200, unit: "%" },
        saturation: { value: 100, min: 0, max: 200, unit: "%" },
        hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
        blur: { value: 0, min: 0, max: 20, unit: "px" },
        grayscale: { value: 0, min: 0, max: 100, unit: "%" },
        sepia: { value: 0, min: 0, max: 100, unit: "%" },
        opacity: { value: 100, min: 0, max: 100, unit: "%" },
        invert: { value: 0, min: 0, max: 100, unit: "%" },
    }
    applyFilter();

    filterContainer.innerHTML = "";
    createFilters();
})

// Download edited image
downloadButton.addEventListener('click', () => {
    const link = document.createElement("a");
    link.download = "edited-img.png"
    link.href = imageCanvas.toDataURL();
    link.click();
})
