document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('shader-canvas');
    const gl = canvas.getContext('webgl2'); 

    if (!gl) {
        alert('WebGL2 is not supported by your browser.');
        return;
    }

    const fragmentShaderSource = `
        precision highp float;
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec3 u_color;
        uniform float u_distortionIntensity;
        uniform float u_lightIntensity;
        void main() {
            vec2 uv = gl_FragCoord.xy / u_resolution.xy;
            uv -= 0.5;
            uv *= 2.0;
            uv.x *= u_resolution.x / u_resolution.y;
            float angle = sin(u_time + uv.x * u_distortionIntensity) * cos(u_time + uv.y * u_distortionIntensity);
            uv.x += 0.2 * sin(angle);
            uv.y += 0.2 * cos(angle);
            float fractal = sin(uv.x * 10.0 + u_time) * cos(uv.y * 10.0 + u_time);
            float light = abs(fractal) * u_lightIntensity * 2.0;
            vec3 color = u_color * light;
            gl_FragColor = vec4(color, 1.0);
        }
    `;

    const vertexShaderSource = `
        attribute vec2 a_position;
        void main() {
            gl_Position = vec4(a_position, 0.0, 1.0);
        }
    `;

    function compileShader(source, type) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error('Shader compilation failed:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }

        return shader;
    }

    const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Program linking failed:', gl.getProgramInfoLog(program));
        return;
    }

    gl.useProgram(program);

    const vertices = new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1
    ]);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uColor = gl.getUniformLocation(program, 'u_color');
    const uDistortionIntensity = gl.getUniformLocation(program, 'u_distortionIntensity');
    const uLightIntensity = gl.getUniformLocation(program, 'u_lightIntensity');

    const state = {
        time: 0.0,
        resolution: [canvas.width, canvas.height],
        color: [0.28, 0.65, 0.84], // Updated to match #48a7d5
        distortionIntensity: 1.0,
        lightIntensity: 1.0
    };

    function updateUniforms() {
        gl.uniform1f(uTime, state.time);
        gl.uniform2fv(uResolution, state.resolution);
        gl.uniform3fv(uColor, state.color);
        gl.uniform1f(uDistortionIntensity, state.distortionIntensity);
        gl.uniform1f(uLightIntensity, state.lightIntensity);
    }

    function render(time) {
        state.time = time * 0.001;
        updateUniforms();
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);

    const distortionSlider = document.getElementById('distortion-intensity');
    const distortionValue = document.getElementById('distortion-value');
    distortionSlider.addEventListener('input', (e) => {
        state.distortionIntensity = parseFloat(e.target.value);
        distortionValue.textContent = state.distortionIntensity.toFixed(1);
        updateUniforms();
    });

    const lightSlider = document.getElementById('light-intensity');
    const lightValue = document.getElementById('light-value');
    lightSlider.addEventListener('input', (e) => {
        state.lightIntensity = parseFloat(e.target.value);
        lightValue.textContent = state.lightIntensity.toFixed(1);
        updateUniforms();
    });

    const colorPicker = document.getElementById('color-palette');
    colorPicker.addEventListener('input', (e) => {
        const hex = e.target.value;
        const r = parseInt(hex.substr(1, 2), 16) / 255;
        const g = parseInt(hex.substr(3, 2), 16) / 255;
        const b = parseInt(hex.substr(5, 2), 16) / 255;
        state.color = [r, g, b];
        updateUniforms(); // Ensure color change is immediately reflected on the canvas
    });

    const randomizeButton = document.getElementById('randomize-button');
    randomizeButton.addEventListener('click', () => {
        state.distortionIntensity = parseFloat((Math.random() * (10 - 0.1) + 0.1).toFixed(1));
        state.lightIntensity = parseFloat((Math.random() * 5).toFixed(1));
        state.color = [Math.random(), Math.random(), Math.random()];
        distortionSlider.value = state.distortionIntensity;
        distortionValue.textContent = state.distortionIntensity.toFixed(1);
        lightSlider.value = state.lightIntensity;
        lightValue.textContent = state.lightIntensity.toFixed(1);
        const hexColor = `#${state.color.map(c => Math.round(c * 255).toString(16).padStart(2, '0')).join('')}`;
        colorPicker.value = hexColor;
        updateUniforms();
    });
});