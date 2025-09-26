uniform float uTime;
varying vec2 vUv;

void main() {
  float dist = distance(vUv, vec2(0.5));
  float alpha = smoothstep(0.3, 0.1, dist);
  vec3 color = mix(vec3(0.1, 0.6, 1.0), vec3(1.0, 0.2, 0.6), sin(uTime));
  gl_FragColor = vec4(color, alpha);
}
