import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef } from 'react';

import './CircularGallery.css';

function lerp(p1, p2, t) {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance) {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach(key => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = instance[key].bind(instance);
    }
  });
}

const DEFAULT_FONT_URL = 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap';

function deriveFontFamilyFromUrl(url) {
  const fileName = (url.split('/').pop() || 'custom-font').split('?')[0];
  const base = fileName.replace(/\.(woff2?|ttf|otf|eot)$/i, '');
  return base.replace(/[^a-zA-Z0-9-_ ]/g, '').trim() || 'GalleryFont';
}

async function loadFontFromStylesheet(url) {
  const response = await fetch(url);
  if (!response.ok) return 'sans-serif';
  const cssText = await response.text();
  const faceBlocks = cssText.match(/@font-face\s*{[^}]*}/g) || [];
  let family = null;
  const fontFaces = [];
  for (const block of faceBlocks) {
    const familyMatch = block.match(/font-family:\s*['"]?([^;'"]+)['"]?/);
    const urlMatch = block.match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/);
    if (!familyMatch || !urlMatch) continue;
    family = familyMatch[1].trim();
    const descriptors = {};
    const weightMatch = block.match(/font-weight:\s*([^;]+);/);
    if (weightMatch) descriptors.weight = weightMatch[1].trim();
    fontFaces.push(new FontFace(family, `url(${urlMatch[1]})`, descriptors));
  }
  if (!family) return 'sans-serif';
  await Promise.allSettled(fontFaces.map(async face => { await face.load(); document.fonts.add(face); }));
  return family;
}

async function resolveFont(fontUrl) {
  const url = fontUrl || DEFAULT_FONT_URL;
  try {
    const family = await loadFontFromStylesheet(url);
    const resolved = `600 18px "${family}"`;
    if (document.fonts && document.fonts.load) {
      try { await document.fonts.load(resolved); } catch {}
    }
    return resolved;
  } catch {
    return '600 18px sans-serif';
  }
}

function createTextTexture(gl, lines, font, color) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get 2d context');

  const fontSize = parseInt(font.match(/(\d+)px/)?.[1] || '18', 10);
  const lineHeight = fontSize * 1.35;
  const paddingX = 20;
  const paddingY = 14;

  let maxWidth = 0;
  for (const line of lines) {
    context.font = font;
    const w = context.measureText(line).width;
    if (w > maxWidth) maxWidth = w;
  }

  canvas.width = Math.ceil(maxWidth) + paddingX * 2;
  canvas.height = Math.ceil(lineHeight * lines.length) + paddingY * 2;

  context.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < lines.length; i++) {
    context.font = font;
    context.fillStyle = color;
    context.textBaseline = 'middle';
    context.textAlign = 'left';
    context.fillText(lines[i], paddingX, paddingY + lineHeight * i + lineHeight / 2);
  }

  const texture = new Texture(gl, { generateMipmaps: false });
  texture.image = canvas;
  return { texture, width: canvas.width, height: canvas.height };
}

class Title {
  constructor({ gl, plane, renderer, lines, textColor, font }) {
    autoBind(this);
    this.gl = gl;
    this.plane = plane;
    this.lines = lines;
    this.textColor = textColor;
    this.font = font;
    this.createMesh();
  }

  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.lines, this.font, this.textColor);
    const geometry = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true
    });
    this.mesh = new Mesh(this.gl, { geometry, program });
    const aspect = width / height;
    const textH = this.plane.scale.y * 0.28;
    const textW = textH * aspect;
    this.mesh.scale.set(textW, textH, 1);
    this.mesh.position.set(0, -this.plane.scale.y * 0.5 + textH * 0.5 + 0.1, 0.01);
    this.mesh.setParent(this.plane);
  }
}

class Media {
  constructor({
    geometry, gl, image, index, length, renderer, scene, screen, text, viewport,
    bend, textColor, borderRadius, font, onSelect
  }) {
    this.extra = 0;
    this.geometry = geometry;
    this.gl = gl;
    this.image = image;
    this.index = index;
    this.length = length;
    this.renderer = renderer;
    this.scene = scene;
    this.screen = screen;
    this.text = text;
    this.viewport = viewport;
    this.bend = bend;
    this.textColor = textColor;
    this.borderRadius = borderRadius;
    this.font = font;
    this.onSelect = onSelect;
    this.speed = 0;
    this.isBefore = false;
    this.isAfter = false;
    this.selected = false;
    this.selectProgress = 0;
    this.createShader();
    this.createMesh();
    this.createTitle();
    this.onResize();
  }

  createShader() {
    const texture = new Texture(this.gl, { generateMipmaps: true });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uSelectProgress;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z = uSelectProgress * 4.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        uniform float uSelectProgress;
        uniform float uTime;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);

          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.003;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);

          float gradientMix = smoothstep(0.25, 0.75, vUv.y);
          color.rgb = mix(color.rgb, color.rgb * 0.45, gradientMix * 0.55);

          float shineAngle = vUv.x - vUv.y * 0.35;
          float shinePos = fract(uTime * 0.12) * 1.8 - 0.4;
          float shineWidth = 0.1;
          float shine = smoothstep(shinePos - shineWidth, shinePos, shineAngle)
                      * smoothstep(shinePos + shineWidth, shinePos, shineAngle);
          shine *= uSelectProgress * 0.22;
          color.rgb += vec3(1.0, 0.97, 0.92) * shine;

          float lift = uSelectProgress * 0.04;
          color.rgb += vec3(lift);

          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [0, 0] },
        uImageSizes: { value: [0, 0] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uBorderRadius: { value: this.borderRadius },
        uSelectProgress: { value: 0 }
      },
      transparent: true
    });
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program
    });
    this.plane.setParent(this.scene);
  }

  createTitle() {
    const cat = this.text.category || '';
    const title = this.text.title || '';
    const date = this.text.date || '';
    const lines = [cat.toUpperCase(), title, date].filter(Boolean);
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      lines,
      textColor: this.textColor,
      font: this.font
    });
  }

  setSelected(sel) {
    this.selected = sel;
  }

  update(scroll, direction) {
    this.plane.position.x = this.x - scroll.current - this.extra;

    const x = this.plane.position.x;
    const H = this.viewport.width / 2;

    if (this.bend === 0) {
      this.plane.position.y = 0;
      this.plane.rotation.z = 0;
    } else {
      const B_abs = Math.abs(this.bend);
      const R = (H * H + B_abs * B_abs) / (2 * B_abs);
      const effectiveX = Math.min(Math.abs(x), H);
      const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
      if (this.bend > 0) {
        this.plane.position.y = -arc;
        this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
      } else {
        this.plane.position.y = arc;
        this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
      }
    }

    const targetSel = this.selected ? 1 : 0;
    this.selectProgress = lerp(this.selectProgress, targetSel, 0.06);
    if (Math.abs(this.selectProgress - targetSel) < 0.001) this.selectProgress = targetSel;
    this.program.uniforms.uSelectProgress.value = this.selectProgress;

    this.program.uniforms.uTime.value += 0.04;

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2;
    this.isBefore = this.plane.position.x + planeOffset < -viewportOffset;
    this.isAfter = this.plane.position.x - planeOffset > viewportOffset;
    if (direction === 'right' && this.isBefore) {
      this.extra -= this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
    if (direction === 'left' && this.isAfter) {
      this.extra += this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
  }

  onResize({ screen, viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) this.viewport = viewport;
    this.scale = this.screen.height / 1500;
    this.plane.scale.y = (this.viewport.height * (750 * this.scale)) / this.screen.height;
    this.plane.scale.x = this.plane.scale.y * 1.75;
    this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
    this.padding = 1.8;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

class App {
  constructor(container, { items, bend, textColor, borderRadius, font, autoScrollSpeed }) {
    this.container = container;
    this.autoScrollSpeed = autoScrollSpeed;
    this.scroll = { ease: 0.04, current: 0, target: 0, last: 0 };
    this.isDown = false;
    this.start = 0;
    this.startTarget = 0;
    this.medias = [];
    this.raf = 0;
    this.selectedMedia = null;
    this.paused = false;
    this.dragUsed = false;

    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, textColor, borderRadius, font);
    this.update();
    this.addEventListeners();
  }

  createRenderer() {
    this.renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2)
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.renderer.gl.canvas);
  }

  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }

  createScene() {
    this.scene = new Transform();
  }

  createGeometry() {
    this.planeGeometry = new Plane(this.gl, {
      heightSegments: 1,
      widthSegments: 1
    });
  }

  createMedias(items, bend, textColor, borderRadius, font) {
    const galleryItems = items && items.length ? items : [];
    this.mediasImages = galleryItems.concat(galleryItems);
    this.medias = this.mediasImages.map((data, index) => {
      return new Media({
        geometry: this.planeGeometry,
        gl: this.gl,
        image: data.image,
        index,
        length: this.mediasImages.length,
        renderer: this.renderer,
        scene: this.scene,
        screen: this.screen,
        text: data.text,
        viewport: this.viewport,
        bend,
        textColor,
        borderRadius,
        font,
        onSelect: (idx) => this.handleSelect(idx)
      });
    });
  }

  handleSelect(index) {
    if (this.selectedMedia === index) {
      this.selectedMedia = null;
      this.paused = false;
      this.medias.forEach(m => m.setSelected(false));
    } else {
      this.selectedMedia = index;
      this.paused = true;
      this.medias.forEach(m => m.setSelected(m.index === index));

      const media = this.medias[index];
      if (media) {
        const targetScroll = media.x;
        this.scroll.target = targetScroll;
      }
    }
  }

  findClickedMedia(clientX, clientY) {
    const rect = this.container.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;

    const fov = (this.camera.fov * Math.PI) / 180;
    const halfH = Math.tan(fov / 2) * this.camera.position.z;
    const halfW = halfH * this.camera.aspect;

    let closest = null;
    let closestDist = Infinity;

    for (const media of this.medias) {
      const sx = media.plane.position.x / halfW;
      const sy = media.plane.position.y / halfH;
      const dx = ndcX - sx;
      const dy = ndcY - sy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const threshold = (media.plane.scale.x / halfW) * 0.6;
      if (dist < threshold && dist < closestDist) {
        closestDist = dist;
        closest = media;
      }
    }
    return closest;
  }

  onTouchDown(e) {
    this.isDown = true;
    this.dragUsed = false;
    this.scroll.position = this.scroll.current;
    this.start = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.startTarget = this.scroll.target;
  }

  onTouchMove(e) {
    if (!this.isDown) return;
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const dx = this.start - x;
    if (Math.abs(dx) > 5) this.dragUsed = true;
    const distance = dx * 1.5;
    this.scroll.target = this.scroll.position + distance;
  }

  onTouchUp(e) {
    if (this.isDown && !this.dragUsed) {
      const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
      const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
      const media = this.findClickedMedia(clientX, clientY);
      if (media) {
        this.handleSelect(media.index);
      } else if (this.selectedMedia !== null) {
        this.selectedMedia = null;
        this.paused = false;
        this.medias.forEach(m => m.setSelected(false));
      }
    }
    this.isDown = false;
  }

  onWheel(e) {
    e.preventDefault();
    if (this.selectedMedia !== null) {
      this.selectedMedia = null;
      this.paused = false;
      this.medias.forEach(m => m.setSelected(false));
    }
    const delta = e.deltaY || 0;
    this.scroll.target += (delta > 0 ? 2 : -2) * 0.4;
  }

  onResize() {
    this.screen = {
      width: this.container.clientWidth,
      height: this.container.clientHeight
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({ aspect: this.screen.width / this.screen.height });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }));
    }
  }

  update() {
    if (!this.paused) {
      this.scroll.target += this.autoScrollSpeed * 0.016;
    }

    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
    if (this.medias) {
      this.medias.forEach(media => media.update(this.scroll, direction));
    }
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = window.requestAnimationFrame(this.update.bind(this));
  }

  addEventListeners() {
    this._onResize = this.onResize.bind(this);
    this._onWheel = this.onWheel.bind(this);
    this._onDown = this.onTouchDown.bind(this);
    this._onMove = this.onTouchMove.bind(this);
    this._onUp = this.onTouchUp.bind(this);
    window.addEventListener('resize', this._onResize);
    this.container.addEventListener('wheel', this._onWheel, { passive: false });
    this.container.addEventListener('mousedown', this._onDown);
    window.addEventListener('mousemove', this._onMove);
    window.addEventListener('mouseup', this._onUp);
    this.container.addEventListener('touchstart', this._onDown, { passive: true });
    window.addEventListener('touchmove', this._onMove);
    window.addEventListener('touchend', this._onUp);
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this._onResize);
    this.container.removeEventListener('wheel', this._onWheel);
    this.container.removeEventListener('mousedown', this._onDown);
    window.removeEventListener('mousemove', this._onMove);
    window.removeEventListener('mouseup', this._onUp);
    this.container.removeEventListener('touchstart', this._onDown);
    window.removeEventListener('touchmove', this._onMove);
    window.removeEventListener('touchend', this._onUp);
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(this.renderer.gl.canvas);
    }
  }
}

export default function CircularGallery({
  items,
  bend = 2.5,
  textColor = '#ffffff',
  borderRadius = 0.035,
  fontUrl,
  autoScrollSpeed = 0.8
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let app;
    let isMounted = true;

    const font = '600 18px Outfit, Inter, sans-serif';

    resolveFont(fontUrl).then(resolvedFont => {
      if (!isMounted || !containerRef.current) return;
      app = new App(containerRef.current, {
        items,
        bend,
        textColor,
        borderRadius,
        font: resolvedFont,
        autoScrollSpeed
      });
    });

    return () => {
      isMounted = false;
      if (app) app.destroy();
    };
  }, [items, bend, textColor, borderRadius, fontUrl, autoScrollSpeed]);

  return <div className="circular-gallery" ref={containerRef} />;
}
