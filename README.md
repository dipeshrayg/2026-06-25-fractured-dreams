# Fractured Dreams

**Fractured Dreams** is a cinematic generative art experience built using WebGL and GLSL. This project showcases dynamic, interactive, and visually stunning geometries with vibrant lighting and smooth transitions. The art evolves in real-time based on user interactions, making each experience unique and captivating.

## Overview
Fractured Dreams is inspired by the interplay of light and geometric distortions, creating a mesmerizing visual display of fractured, morphing geometries. The design incorporates both desaturated base hues and vibrant, saturated accents to evoke a sense of depth, drama, and wonder. 

The project emphasizes:

- Dynamic domain warping for fluid, ever-changing geometries.
- Real-time lighting effects with adjustable intensity.
- Customizable color palettes for unique visual aesthetics.
- Randomized configurations for endless discovery.

## Features

### Interactive Controls
Fractured Dreams includes a set of controls that allow users to customize the visual experience in real-time:

1. **Distortion Intensity**:
   - **Control**: A range slider (min: 0.1, max: 10, step: 0.1).
   - **Effect**: Adjusts the intensity of the domain warping effect, making the geometries distort more or less dramatically.

2. **Light Intensity**:
   - **Control**: A range slider (min: 0.0, max: 5.0, step: 0.1).
   - **Effect**: Alters the brightness of the dynamic light sources, influencing the interplay of highlights and shadows.

3. **Color Palette**:
   - **Control**: A color picker input.
   - **Effect**: Dynamically changes the base and accent colors of the scene.

4. **Randomize**:
   - **Control**: A button.
   - **Effect**: Randomizes all adjustable parameters, instantly creating a new visual configuration.

### Visual Experience
- **Dynamic Lighting**: The light sources in the scene adapt in real-time to user input, creating dramatic contrasts and vibrant highlights.
- **Fractured Geometries**: The shader employs domain warping to generate intricate, ever-changing geometric patterns.
- **Cinematic Aesthetic**: A dark background, dynamic lighting, and a mix of desaturated and vibrant colors deliver a dramatic and immersive experience.

## Getting Started
To experience the generative art piece, simply open the `index.html` file in any modern web browser that supports WebGL. No additional software or installations are required.

### Running the Project
1. Clone this repository:
   ```
   git clone https://github.com/<your-repo>/fractured-dreams.git
   ```
2. Open `index.html` in your favorite modern browser (e.g., Chrome, Firefox, Edge).
3. Interact with the control panel below the canvas to explore the different visual effects.

### Browser Compatibility
Make sure you use a modern browser with WebGL enabled. The project has been tested on the latest versions of:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge

This project is not optimized for mobile devices and is best experienced on a desktop or laptop with hardware-accelerated graphics.

## Controls
The project features an interactive control panel that allows you to customize the visual effects in real-time. Below is a guide to the available controls:

| Control               | Description                                                                 |
|-----------------------|-----------------------------------------------------------------------------|
| **Distortion Intensity** | Adjust the intensity of the domain warping effect.                         |
| **Light Intensity**    | Change the brightness of dynamic light sources.                            |
| **Color Palette**      | Modify the base and accent colors of the scene using a color picker input. |
| **Randomize**          | Instantly randomizes all parameter values to create a new configuration.   |

## How It Works
The project leverages advanced WebGL technologies and GLSL shader programming. Here’s an overview of the architecture:

1. **WebGL Canvas**: The main visual experience is rendered on a full-screen WebGL canvas.
2. **Fragment Shader**: Written in GLSL, the shader generates the fractal geometries and controls their appearance, light interaction, and color schemes.
3. **JavaScript**: Handles user interactions and dynamically passes parameters from the control panel to the shader program.
4. **HTML/CSS**: Provides the user interface and design for the control panel, ensuring a clean and intuitive user experience.

The fragment shader uses techniques such as:
- **Domain warping** for the morphing, fractured geometries.
- **Dynamic lighting** with adjustable intensity.
- **Color palette mapping** to provide customizable aesthetics.

## Acknowledgments
This project draws inspiration from generative art techniques and cinematic aesthetics. Special thanks to the creative coding community for pushing the boundaries of WebGL and GLSL.

## License
This project is licensed under the MIT License. You are free to use, modify, and distribute the code, as long as proper attribution is given.

---

Enjoy exploring the **Fractured Dreams** experience!