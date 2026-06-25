precision highp float;

uniform vec2 u_resolution; // Canvas resolution
uniform float u_time; // Time in seconds
uniform float u_distortionIntensity; // User-controlled distortion intensity
uniform float u_lightIntensity; // User-controlled light intensity
uniform vec3 u_baseColor; // User-selected base color

// Function to generate pseudo-random values
float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Function to create Voronoi texture
float voronoi(vec2 st) {
    vec2 i_st = floor(st);
    vec2 f_st = fract(st);
    
    float min_dist = 1.0;
    vec2 m_point;

    for(int y = -1; y <= 1; y++) {
        for(int x = -1; x <= 1; x++) {
            vec2 neighbor = vec2(float(x), float(y));
            vec2 point = random(i_st + neighbor) + 0.5 * sin(u_time + 6.28318 * random(neighbor));
            vec2 diff = neighbor + point - f_st;
            float dist = length(diff);
            
            if (dist < min_dist) {
                min_dist = dist;
                m_point = point;
            }
        }
    }
    return min_dist;
}

// Function to apply domain warping for morphing effects
vec2 domainWarp(vec2 st) {
    float strength = 0.5 * u_distortionIntensity;
    vec2 offset1 = vec2(cos(u_time), sin(u_time)) * strength;
    vec2 offset2 = vec2(-sin(u_time), cos(u_time)) * strength;

    st += vec2(voronoi(st + offset1), voronoi(st + offset2)) * strength;
    return st;
}

// Function for dynamic lighting effect
float lightEffect(vec3 color, vec2 coord, vec2 lightPos) {
    float dist = distance(coord, lightPos);
    return u_lightIntensity / (1.0 + dist * dist) * dot(color, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv -= 0.5;
    uv.x *= u_resolution.x / u_resolution.y;

    // Apply domain warping
    uv = domainWarp(uv * 5.0);

    // Base Voronoi texture
    float voronoiValue = voronoi(uv);

    // Create dynamic color with distortion
    vec3 color = mix(u_baseColor, vec3(0.0, 0.0, 0.0), voronoiValue);

    // Add dynamic lighting
    vec3 lightPosition = vec3(0.5 + 0.3 * cos(u_time * 0.5), 0.5 + 0.3 * sin(u_time * 0.5), 0.5);
    float light = lightEffect(color, uv, lightPosition.xy);
    color += vec3(light);

    // Apply final color
    gl_FragColor = vec4(color, 1.0);
}