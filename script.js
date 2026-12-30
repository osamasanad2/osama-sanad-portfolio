document.addEventListener('DOMContentLoaded', () => {
    initializeNetworkBackground();

    const galleryGrid = document.getElementById('galleryGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightboxContent');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const themeToggle = document.getElementById('themeToggle');
    const palettePicker = document.getElementById('palettePicker');
    const paletteToggle = document.getElementById('paletteToggle');
    const paletteMenu = document.getElementById('paletteMenu');
    const paletteOptions = document.querySelectorAll('.palette-option');
    const nameInteraction = document.getElementById('nameInteraction');
    const skillCategories = document.getElementById('skillCategories');
    const learningGoals = document.getElementById('learningGoals');
    const programmingHighlights = document.getElementById('programmingHighlights');
    const programmingProjects = document.getElementById('programmingProjects');
    const experienceItems = document.getElementById('experienceItems');
    const professionalInterests = document.getElementById('professionalInterests');
    const githubCard = document.getElementById('githubCard');
    const githubContact = document.getElementById('githubContact');
    const githubContactText = document.getElementById('githubContactText');
    const linkedinContact = document.getElementById('linkedinContact');
    const linkedinContactText = document.getElementById('linkedinContactText');
    const langToggle = document.getElementById('langToggle');
    const languagePicker = document.getElementById('languagePicker');
    const languageMenu = document.getElementById('languageMenu');
    const languageOptions = document.querySelectorAll('.language-option');
    const interactionTimers = new WeakMap();

    function replayInteraction(element, activeClass, duration) {
        window.clearTimeout(interactionTimers.get(element));
        element.classList.remove(activeClass);
        window.requestAnimationFrame(() => element.classList.add(activeClass));
        interactionTimers.set(element, window.setTimeout(() => {
            element.classList.remove(activeClass);
            interactionTimers.delete(element);
        }, duration));
    }

    document.querySelectorAll('[data-contact-effect]').forEach((action) => {
        action.addEventListener('click', () => replayInteraction(action, 'is-activating', 1000));
    });

    nameInteraction.addEventListener('click', () => replayInteraction(nameInteraction, 'is-activating', 1100));

    function initializeNetworkBackground() {
        const canvas = document.getElementById('networkBackground');
        const context = canvas.getContext('2d');

        if (!context) {
            console.error('Unable to initialize the animated network background.');
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const maxConnectionDistance = 180;
        const codeSamples = [
            { text: 'const app = ready;', language: 'javascript' },
            { text: 'async function build()', language: 'javascript' },
            { text: 'return result;', language: 'javascript' },
            { text: 'items.map(item => item.name)', language: 'javascript' },
            { text: 'def create_app():', language: 'python' },
            { text: 'print("Hello, world")', language: 'python' },
            { text: 'for item in projects:', language: 'python' },
            { text: 'return {"status": "ok"}', language: 'python' },
            { text: '<main class="portfolio">', language: 'html' },
            { text: '<section id="projects">', language: 'html' },
            { text: '<button aria-label="Explore">', language: 'html' },
            { text: '</section>', language: 'html' },
            { text: 'display: grid;', language: 'css' },
            { text: 'gap: 1.25rem;', language: 'css' },
            { text: 'color: var(--primary);', language: 'css' },
            { text: '@media (max-width: 768px)', language: 'css' },
            { text: '0101 0010 1101', language: 'binary' },
            { text: '1010 1100 0101', language: 'binary' },
            { text: '0011 1010 0110', language: 'binary' },
            { text: '1101 0010 1001', language: 'binary' }
        ];
        const mobileCodeSamples = [
            { text: 'const', language: 'javascript' },
            { text: 'return', language: 'javascript' },
            { text: 'async', language: 'javascript' },
            { text: 'def()', language: 'python' },
            { text: 'print', language: 'python' },
            { text: 'for x', language: 'python' },
            { text: '<main>', language: 'html' },
            { text: '</div>', language: 'html' },
            { text: '<form>', language: 'html' },
            { text: 'grid', language: 'css' },
            { text: '@media', language: 'css' },
            { text: 'flex', language: 'css' },
            { text: '010101', language: 'binary' },
            { text: '101010', language: 'binary' }
        ];
        const languageOrder = ['javascript', 'python', 'html', 'css', 'binary'];
        let nodes = [];
        let codeParticles = [];
        let cosmicStars = [];
        let galaxies = [];
        let width = 0;
        let height = 0;
        let animationFrame = 0;
        let pointer = null;
        let sectionPulse = null;
        let lastPulseSide = 'right';

        function getCodeBandTop() {
            return height * (width <= 600 ? 0.86 : 0.79);
        }

        function encodeBinarySnippet(text) {
            const bits = Array.from(text, (character) => character.charCodeAt(0).toString(2).padStart(8, '0')).join('');
            return bits.slice(0, width <= 600 ? 6 : 16);
        }

        function resizeCanvas() {
            if (animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            }

            const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            const nodeCount = Math.min(100, Math.max(24, Math.round((width * height) / 11000)));
            nodes = Array.from({ length: nodeCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.36,
                vy: (Math.random() - 0.5) * 0.36
            }));

            const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
            const availableSamples = width <= 1000 ? mobileCodeSamples : codeSamples;
            const codeCount = width <= 600
                ? 8
                : Math.min(16, Math.max(12, Math.round((width * height) / 55000)));
            const codeBandTop = getCodeBandTop();
            codeParticles = Array.from({ length: codeCount }, (_, index) => {
                const sample = availableSamples[Math.floor(index * availableSamples.length / codeCount)];
                const size = 10.5 + Math.random() * 2.5;
                const side = index % 2 === 0 ? 'left' : 'right';
                const textWidth = sample.text.length * size * 0.62 + size;
                const edgeStart = side === 'left' ? 0 : width - edgeBandWidth;
                const edgeSpace = Math.max(0, edgeBandWidth - textWidth);

                return {
                    ...sample,
                    availableSamples,
                    binaryText: encodeBinarySnippet(sample.text),
                    x: edgeStart + Math.random() * edgeSpace,
                    y: codeBandTop + Math.random() * Math.max(0, height - codeBandTop - 14),
                    side,
                    textWidth,
                    nextLanguageChangeAt: performance.now() + 4000 + Math.random() * 2200,
                    pendingSample: null,
                    transitionStartedAt: 0,
                    transitionSampleApplied: false,
                    vx: (Math.random() - 0.5) * 0.18,
                    vy: (Math.random() - 0.5) * 0.18,
                    visibleChars: reducedMotion
                        ? sample.text.length
                        : sample.text.length * (0.45 + Math.random() * 0.5),
                    pauseFrames: 45 + Math.random() * 90,
                    opacity: 0.34 + Math.random() * 0.14,
                    size
                };
            });

            const starBandWidth = Math.min(260, Math.max(68, width * 0.19));
            const starCount = Math.min(48, Math.max(18, Math.round((width * height) / 36000)));
            cosmicStars = Array.from({ length: starCount }, (_, index) => {
                const isLeftStar = index % 2 === 0;
                return {
                    x: isLeftStar ? Math.random() * starBandWidth : width - Math.random() * starBandWidth,
                    y: Math.random() * height,
                    radius: 0.5 + Math.random() * 1.1,
                    opacity: 0.22 + Math.random() * 0.4,
                    phase: Math.random() * Math.PI * 2,
                    speed: 0.5 + Math.random() * 1.3,
                    colorIndex: index % 3
                };
            });

            const galaxyRadius = Math.min(72, Math.max(30, Math.min(width, height) * 0.085));
            galaxies = [
                { x: Math.max(galaxyRadius, width * 0.055), y: height * 0.28, radius: galaxyRadius, phase: 0.35, direction: 1 },
                { x: Math.min(width - galaxyRadius, width * 0.945), y: height * 0.72, radius: galaxyRadius * 0.82, phase: 1.8, direction: -1 }
            ];

            drawNetwork();
        }

        function drawNetwork() {
            const now = performance.now();
            context.clearRect(0, 0, width, height);
            const accentColor = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
            const accentRgb = getComputedStyle(document.body).getPropertyValue('--primary-rgb').trim();
            const endColor = getComputedStyle(document.body).getPropertyValue('--palette-end-bright').trim()
                || getComputedStyle(document.body).getPropertyValue('--palette-end').trim();
            const endRgb = getComputedStyle(document.body).getPropertyValue('--palette-end-bright-rgb').trim()
                || getComputedStyle(document.body).getPropertyValue('--palette-end-rgb').trim();
            const codeColors = document.body.getAttribute('data-theme') === 'dark'
                ? { javascript: endColor, python: accentColor, html: endColor, css: accentColor, binary: accentColor }
                : { javascript: accentColor, python: endColor, html: accentColor, css: endColor, binary: accentColor };
            const galaxyColors = [accentColor, endColor, accentColor];
            const codeBandTop = getCodeBandTop();
            const sectionPulseAge = sectionPulse ? now - sectionPulse.startedAt : Infinity;

            if (!reducedMotion && sectionPulseAge > 1500) {
                sectionPulse = null;
            }

            const sectionGlow = sectionPulse && sectionPulseAge < 1300
                ? 1 - sectionPulseAge / 1300
                : 0;
            galaxies.forEach((galaxy) => {
                const rotation = reducedMotion ? 0 : now * 0.000052 * galaxy.direction;
                const nebula = context.createRadialGradient(
                    galaxy.x, galaxy.y, 0,
                    galaxy.x, galaxy.y, galaxy.radius
                );
                nebula.addColorStop(0, `rgba(${accentRgb}, ${document.body.getAttribute('data-theme') === 'dark' ? 0.16 : 0.09})`);
                nebula.addColorStop(0.48, `rgba(${endRgb}, ${document.body.getAttribute('data-theme') === 'dark' ? 0.065 : 0.045})`);
                nebula.addColorStop(1, `rgba(${endRgb}, 0)`);
                context.globalAlpha = 1;
                context.fillStyle = nebula;
                context.fillRect(
                    galaxy.x - galaxy.radius,
                    galaxy.y - galaxy.radius,
                    galaxy.radius * 2,
                    galaxy.radius * 2
                );

                for (let arm = 0; arm < 2; arm += 1) {
                    for (let step = 1; step <= 20; step += 1) {
                        const progress = step / 20;
                        const angle = galaxy.phase + arm * Math.PI + progress * 4.6 + rotation;
                        const radius = progress * galaxy.radius * 0.78;
                        const x = galaxy.x + Math.cos(angle) * radius;
                        const y = galaxy.y + Math.sin(angle) * radius * 0.48;

                        context.globalAlpha = (0.11 + progress * 0.2) * (1 + sectionGlow * 0.65);
                        context.fillStyle = galaxyColors[arm];
                        context.beginPath();
                        context.arc(x, y, 0.55 + progress * 0.7, 0, Math.PI * 2);
                        context.fill();
                    }
                }

                context.globalAlpha = 0.22 + sectionGlow * 0.12;
                context.strokeStyle = galaxyColors[0];
                context.lineWidth = 1;
                context.beginPath();
                context.ellipse(
                    galaxy.x,
                    galaxy.y,
                    galaxy.radius * 0.88,
                    galaxy.radius * 0.3,
                    rotation,
                    0,
                    Math.PI * 2
                );
                context.stroke();

                const planetAngle = galaxy.phase + (reducedMotion ? 0 : now * 0.00030 * galaxy.direction);
                context.globalAlpha = 0.75 + sectionGlow * 0.2;
                context.fillStyle = galaxyColors[0];
                context.shadowColor = galaxyColors[0];
                context.shadowBlur = 10;
                context.beginPath();
                context.arc(
                    galaxy.x + Math.cos(planetAngle) * galaxy.radius * 0.88,
                    galaxy.y + Math.sin(planetAngle) * galaxy.radius * 0.3,
                    2,
                    0,
                    Math.PI * 2
                );
                context.fill();
                context.shadowBlur = 0;
            });

            cosmicStars.forEach((star) => {
                const twinkle = reducedMotion
                    ? 0.65
                    : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(now * 0.001 * star.speed + star.phase));
                context.globalAlpha = star.opacity * twinkle * (1 + sectionGlow * 0.45);
                context.fillStyle = galaxyColors[star.colorIndex];
                context.beginPath();
                context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                context.fill();

                if (star.radius > 1.25) {
                    context.globalAlpha *= 0.4;
                    context.strokeStyle = galaxyColors[star.colorIndex];
                    context.beginPath();
                    context.moveTo(star.x - star.radius * 2, star.y);
                    context.lineTo(star.x + star.radius * 2, star.y);
                    context.moveTo(star.x, star.y - star.radius * 2);
                    context.lineTo(star.x, star.y + star.radius * 2);
                    context.stroke();
                }
            });

            context.fillStyle = accentColor;
            context.strokeStyle = accentColor;
            context.lineWidth = 1.2;

            nodes.forEach((node, index) => {
                if (!reducedMotion) {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x < 0 || node.x > width) node.vx *= -1;
                    if (node.y < 0 || node.y > height) node.vy *= -1;
                }

                for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
                    const other = nodes[otherIndex];
                    const distance = Math.hypot(node.x - other.x, node.y - other.y);

                    if (distance < maxConnectionDistance) {
                        context.globalAlpha = (1 - distance / maxConnectionDistance) * 0.4 + 0.06;
                        context.beginPath();
                        context.moveTo(node.x, node.y);
                        context.lineTo(other.x, other.y);
                        context.stroke();
                    }
                }

                context.globalAlpha = 0.85;
                context.beginPath();
                context.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
                context.fill();
            });

            let hoveredCodeParticle = null;
            codeParticles.forEach((particle, index) => {
                let languageOpacity = 1;

                if (!reducedMotion) {
                    if (!particle.pendingSample && now >= particle.nextLanguageChangeAt) {
                        const languageIndex = languageOrder.indexOf(particle.language);
                        const nextLanguage = languageOrder[(languageIndex + 1) % languageOrder.length];
                        const nextSamples = particle.availableSamples.filter((sample) => sample.language === nextLanguage);

                        if (nextSamples.length) {
                            particle.pendingSample = nextSamples[Math.floor(Math.random() * nextSamples.length)];
                            particle.transitionStartedAt = now;
                            particle.transitionSampleApplied = false;
                        }
                    }

                    if (particle.pendingSample) {
                        const transitionAge = now - particle.transitionStartedAt;
                        const fadeDuration = 240;

                        if (transitionAge < fadeDuration) {
                            languageOpacity = 1 - transitionAge / fadeDuration;
                        } else {
                            if (!particle.transitionSampleApplied) {
                                particle.text = particle.pendingSample.text;
                                particle.language = particle.pendingSample.language;
                                particle.binaryText = encodeBinarySnippet(particle.text);
                                particle.visibleChars = 0;
                                particle.pauseFrames = 0;
                                particle.textWidth = particle.text.length * particle.size * 0.62 + particle.size;
                                particle.nextLanguageChangeAt = now + 5300 + Math.random() * 2200;
                                particle.transitionSampleApplied = true;

                                const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
                                const minX = particle.side === 'left' ? 0 : width - edgeBandWidth;
                                const maxX = Math.max(minX, (particle.side === 'left' ? edgeBandWidth : width) - particle.textWidth);
                                particle.x = Math.min(maxX, Math.max(minX, particle.x));
                            }

                            languageOpacity = Math.min(1, (transitionAge - fadeDuration) / fadeDuration);
                            if (transitionAge >= fadeDuration * 2) {
                                particle.pendingSample = null;
                                particle.transitionSampleApplied = false;
                            }
                        }
                    }

                    const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
                    const minX = particle.side === 'left' ? 0 : width - edgeBandWidth;
                    const maxX = (particle.side === 'left' ? edgeBandWidth : width) - particle.textWidth;
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x < minX || particle.x > maxX) {
                        particle.x = Math.min(maxX, Math.max(minX, particle.x));
                        particle.vx *= -1;
                    }
                    if (particle.y < codeBandTop) particle.y = height + 12;
                    if (particle.y > height + 12) particle.y = codeBandTop;

                    if (sectionPulse && sectionPulseAge < 500) {
                        const bandHeight = height - codeBandTop;
                        const targetY = codeBandTop + bandHeight * 0.5
                            + ((index % 5) - 2) * Math.min(18, bandHeight * 0.12);
                        particle.y += (targetY - particle.y) * 0.06;
                    }

                    if (particle.visibleChars < particle.text.length) {
                        particle.visibleChars = Math.min(particle.text.length, particle.visibleChars + 0.09);
                    } else if (particle.pauseFrames > 0) {
                        particle.pauseFrames -= 1;
                    } else {
                        particle.visibleChars = 0;
                        particle.pauseFrames = 45 + Math.random() * 90;
                    }
                }

                let visibleText = particle.text.slice(0, Math.floor(particle.visibleChars));
                let showBinaryNodes = false;
                const pointerOverCode = !hoveredCodeParticle
                    && pointer
                    && pointer.x >= particle.x - 4
                    && pointer.x <= particle.x + Math.max(
                        particle.textWidth,
                        particle.binaryText.length * particle.size * 0.62 + particle.size
                    )
                    && pointer.y >= particle.y - particle.size * 1.25
                    && pointer.y <= particle.y + particle.size * 0.25;
                const projectTransformation = sectionPulse?.id === 'projects'
                    && particle.language === 'binary'
                    && sectionPulseAge < 1400
                    && !reducedMotion;

                if (projectTransformation) {
                    if (sectionPulseAge < 450) {
                        visibleText = particle.text;
                    } else if (sectionPulseAge < 900) {
                        visibleText = '';
                        showBinaryNodes = true;
                    } else {
                        visibleText = width <= 1000 ? '<proj>' : '</project>';
                    }
                }

                if (pointerOverCode) {
                    visibleText = particle.binaryText;
                    showBinaryNodes = false;
                    hoveredCodeParticle = {
                        particle,
                        text: particle.binaryText,
                        opacity: Math.min(0.9, particle.opacity + 0.28)
                    };
                }

                const typing = !reducedMotion && !pointerOverCode && particle.visibleChars < particle.text.length;
                const caret = typing && !projectTransformation && !pointerOverCode && Math.floor(now / 450) % 2 === 0 ? '|' : '';

                if (showBinaryNodes) {
                    const nodeX = particle.x + particle.textWidth * 0.5;
                    const nodeY = particle.y - 5;
                    context.globalAlpha = particle.opacity * languageOpacity * 1.8;
                    context.strokeStyle = codeColors.binary;
                    context.fillStyle = codeColors.binary;
                    context.beginPath();
                    context.moveTo(nodeX - 7, nodeY);
                    context.lineTo(nodeX, nodeY - 5);
                    context.lineTo(nodeX + 7, nodeY);
                    context.stroke();
                    [nodeX - 7, nodeX, nodeX + 7].forEach((x, nodeIndex) => {
                        context.beginPath();
                        context.arc(x, nodeY - (nodeIndex === 1 ? 5 : 0), 1.8, 0, Math.PI * 2);
                        context.fill();
                    });
                    context.strokeStyle = accentColor;
                    context.fillStyle = accentColor;
                }

                context.globalAlpha = pointerOverCode
                    ? Math.min(0.9, particle.opacity + 0.28)
                    : particle.opacity * languageOpacity;
                context.fillStyle = codeColors[pointerOverCode ? 'binary' : particle.language];
                context.font = `500 ${particle.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = pointerOverCode ? 9 : 5;
                if (!pointerOverCode && (visibleText || caret)) {
                    context.fillText(`${visibleText}${caret}`, particle.x, particle.y);
                }
                context.shadowBlur = 0;
            });

            if (sectionPulse && (reducedMotion || sectionPulseAge < 1500)) {
                const sectionTag = width <= 1000
                    ? `#${sectionPulse.id.slice(0, 4)}`
                    : `<${sectionPulse.id}>`;
                const visibleLength = reducedMotion
                    ? sectionTag.length
                    : Math.min(sectionTag.length, Math.floor(sectionPulseAge / 55));
                const visibleTag = sectionTag.slice(0, visibleLength);
                const fade = reducedMotion
                    ? 0.28
                    : Math.min(1, sectionPulseAge / 180) * Math.max(0, 1 - Math.max(0, sectionPulseAge - 900) / 600) * 0.45;

                context.font = '600 12px ui-monospace, SFMono-Regular, Consolas, monospace';
                context.globalAlpha = fade;
                context.fillStyle = codeColors.css;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = 5;
                const tagX = sectionPulse.side === 'left' ? 8 : width - context.measureText(sectionTag).width - 8;
                context.fillText(visibleTag, tagX, height - 14);
                context.shadowBlur = 0;
            }

            if (pointer) {
                const pointerNetworkRadius = 240;
                const nearbyNodes = nodes
                    .map((node) => ({
                        node,
                        distance: Math.hypot(node.x - pointer.x, node.y - pointer.y)
                    }))
                    .filter(({ distance }) => distance < pointerNetworkRadius);

                context.save();
                context.lineCap = 'round';
                context.strokeStyle = galaxyColors[0];
                context.fillStyle = galaxyColors[0];
                context.shadowColor = galaxyColors[0];

                nearbyNodes.forEach(({ node, distance }) => {
                    const strength = 1 - distance / pointerNetworkRadius;
                    context.globalAlpha = 0.22 + strength * 0.58;
                    context.lineWidth = 0.8 + strength * 1.1;
                    context.shadowBlur = 3 + strength * 8;
                    context.beginPath();
                    context.moveTo(node.x, node.y);
                    context.lineTo(pointer.x, pointer.y);
                    context.stroke();

                    if (distance < 125) {
                        context.globalAlpha = 0.35 + strength * 0.5;
                        context.beginPath();
                        context.arc(node.x, node.y, 1.4 + strength * 1.2, 0, Math.PI * 2);
                        context.fill();
                    }
                });

                nearbyNodes.forEach((first, index) => {
                    nearbyNodes.slice(index + 1).forEach((second) => {
                        const distance = Math.hypot(first.node.x - second.node.x, first.node.y - second.node.y);
                        if (distance >= 125) return;

                        const strength = Math.min(
                            1 - first.distance / pointerNetworkRadius,
                            1 - second.distance / pointerNetworkRadius
                        );
                        context.globalAlpha = strength * 0.24;
                        context.lineWidth = 0.65;
                        context.shadowBlur = 2;
                        context.beginPath();
                        context.moveTo(first.node.x, first.node.y);
                        context.lineTo(second.node.x, second.node.y);
                        context.stroke();
                    });
                });

                context.globalAlpha = 1;
                context.shadowBlur = 14;
                context.beginPath();
                context.arc(pointer.x, pointer.y, 2.6, 0, Math.PI * 2);
                context.fill();
                context.restore();
            }

            if (hoveredCodeParticle) {
                context.save();
                context.globalAlpha = hoveredCodeParticle.opacity;
                context.fillStyle = codeColors.binary;
                context.font = `600 ${hoveredCodeParticle.particle.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = 10;
                context.fillText(
                    hoveredCodeParticle.text,
                    hoveredCodeParticle.particle.x,
                    hoveredCodeParticle.particle.y
                );
                context.restore();
            }

            context.globalAlpha = 1;

            if (!reducedMotion && !document.hidden) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        }

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('pointermove', (event) => {
            if (event.pointerType === 'touch') return;

            pointer = { x: event.clientX, y: event.clientY };
            if (reducedMotion) drawNetwork();
        });
        window.addEventListener('pointerleave', () => {
            pointer = null;
            if (reducedMotion) drawNetwork();
        });
        window.addEventListener('portfolio:sectionchange', (event) => {
            const sectionId = event.detail?.sectionId;
            if (!sectionId) return;

            lastPulseSide = lastPulseSide === 'left' ? 'right' : 'left';
            sectionPulse = { id: sectionId, side: lastPulseSide, startedAt: performance.now() };
            if (reducedMotion) drawNetwork();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            } else if (!document.hidden && !reducedMotion && !animationFrame) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        });

        if (reducedMotion) {
            new MutationObserver(drawNetwork).observe(document.body, {
                attributes: true,
                attributeFilter: ['data-theme', 'data-palette']
            });
        }

        resizeCanvas();
    }

    const translations = {
        en: {
            title: "Osama Saleh Sanad | Software Developer",
            keywords: "Osama Saleh Sanad, Software Developer, Computer Science Student, University of the People, Software Engineering, Artificial Intelligence, Cybersecurity, Quantum Computing, AI Security, AI-Driven Cybersecurity, Machine Learning, Intelligent Cyber Defense, Full-Stack Development, Mobile Application Development, Flutter Developer, Web Development, Computer Networking, UI/UX Design",
            locale: "en_US",
            brand_home_aria: "Osama Saleh Sanad home",
            meta_description: "Osama Saleh Sanad is a software developer and University of the People computer science student exploring web and mobile applications, AI-driven cybersecurity, and intelligent cyber defense.",
            og_description: "Software developer and University of the People computer science student exploring how artificial intelligence and cybersecurity can strengthen each other.",
            twitter_description: "Connecting software development, artificial intelligence, and cybersecurity through a long-term academic and technical journey.",
            name: "Osama Saleh Sanad",
            profile_title: "Software Engineer | Founder of Sanad Arc & Sanad Academy | AI & Cybersecurity Interests | Architectural & Graphic Designer",
            summary: "I build software to understand how things work—and how they can work better. As a computer science student, I am developing my software foundations while exploring how artificial intelligence and cybersecurity can shape safer, more capable applications.",
            location: "Giza, Egypt",
            view_cv: "View CV",
            nav_home: "Home",
            nav_about: "About",
            nav_skills: "Skills",
            nav_research: "AI & Security",
            nav_projects: "Projects",
            nav_design: "Design",
            nav_contact: "Contact",
            nav_aria: "Main navigation",
            about_eyebrow: "About",
            about_heading: "A developer shaped by both code and design.",
            about_intro: "I am Osama, a Computer Science student at the University of the People and a software developer building toward a career in software engineering. I explore web and mobile application development while strengthening my foundations in programming and computer systems.",
            about_approach_heading: "How I approach the work",
            about_approach: "I learn by turning concepts into working projects, breaking problems into smaller steps, and refining the result. My background in architectural design and visualization gives me an additional perspective on structure, usability, and communicating ideas clearly.",
            about_ai_interest: "I am especially interested in the intersection of artificial intelligence and cybersecurity: how intelligent methods may help identify threats, and how AI applications themselves can be designed and protected responsibly. These are long-term learning and research interests, not areas in which I claim advanced expertise.",
            research_eyebrow: "Academic & Technical Interest",
            research_heading: "AI and cybersecurity—stronger in conversation.",
            research_intro: "My long-term technical interest is the relationship between artificial intelligence and cybersecurity. I want to build sound foundations in both fields before pursuing deeper study and research.",
            ai_for_security_heading: "AI for Cybersecurity",
            ai_for_security: "Exploring how machine learning and data analysis could support threat and anomaly detection, network intrusion monitoring, malware classification, and security analysis.",
            security_for_ai_heading: "Cybersecurity for AI",
            security_for_ai: "Learning how to secure AI applications and models, including AI security, adversarial machine learning, privacy-preserving approaches, and large language model security.",
            intelligent_defense_heading: "Intelligent Cyber Defense",
            intelligent_defense: "Interested in how intelligent systems, automation, and careful analysis may help security teams identify, understand, and respond to threats.",
            research_note: "These are areas I aim to explore through future coursework and research; they are not claims of advanced practical expertise.",
            skills_eyebrow: "Technical Toolkit",
            skills_heading: "Skills, with context.",
            skills_intro: "A toolkit matched to the projects below—every skill here is one I have actually used in them. Labels indicate the level of experience I can currently substantiate—not a claim of mastery.",
            skill_levels_aria: "Skill experience levels",
            roadmap_heading: "Current Learning Roadmap",
            roadmap_intro: "What I am learning now through Sanad Arc, Sanad Academy, and my mobile apps — and the research directions I want to grow into next. Now means in progress in a live project; Later means a long-term research interest, not claimed expertise.",
            experience_eyebrow: "Experience",
            experience_heading: "Experience built through practice.",
            experience_intro: "My current experience is represented by independent software projects, academic development, and practical engineering-design work.",
            education_eyebrow: "Education",
            education_heading: "Computer Science, in progress.",
            education_program: "Computer Science",
            education_status: "Undergraduate studies · 2028",
            education_description: "Developing academic foundations in computing while extending my learning through independent projects and technical exploration.",
            academic_eyebrow: "Future Academic Direction",
            academic_heading: "Building toward deeper study.",
            academic_intro: "My long-term ambition is to pursue postgraduate study, potentially at the master’s level, in a field connecting artificial intelligence and cybersecurity. I want to first strengthen my foundations in computer science, machine learning, and security.",
            academic_ai_security: "Artificial Intelligence for Cybersecurity",
            academic_secure_ai: "Cybersecurity for AI Systems",
            academic_intelligent_defense: "Intelligent Cyber Defense",
            academic_research: "AI & Cybersecurity Research",
            academic_note: "This is a future academic goal, not a completed qualification or confirmed program of study.",
            interests_eyebrow: "Areas of Interest",
            interests_heading: "Questions I want to keep exploring.",
            academy_eyebrow: "Founder · Sanad Academy",
            academy_heading: "Sanad Academy — multilingual technology learning in 16 languages.",
            academy_stats_aria: "Sanad Academy in numbers",
            academy_stat_courses: "Courses",
            academy_stat_lessons: "Lessons",
            academy_stat_fields: "Fields",
            academy_stat_languages: "Languages",
            academy_video_pause: "Pause preview — scrolling preview of the Sanad Academy homepage",
            academy_video_play: "Play preview — scrolling preview of the Sanad Academy homepage",
            gallery_eyebrow: "Engineering & Visual Design",
            gallery_heading: "A second lens: space, form, and visual communication.",
            gallery_description: "Selected architectural, interior, graphic, and UI/UX work. This design background complements my software development journey.",
            project_site: "Official Website",
            academy_description: "Sanad Academy is a multilingual technology-learning platform, rooted in Arabic-first teaching and now available in 16 languages for learners worldwide. It offers learning paths across AI, cybersecurity, computing, programming, and mathematics, with courses, lessons, an in-browser code editor, progress tracking, and certificates.",
            academy_live_link: "Visit Sanad Academy",
            academy_link: "View the Sanad Academy repository",
            impact_aria: "Key highlights",
            impact_projects: "Software Projects",
            impact_lessons: "Lessons in Sanad Academy",
            impact_questions: "Interactive Questions in SanadLingo",
            impact_languages: "Languages (AR · EN · DE)",
            project_filters_aria: "Filter software projects",
            proj_filter_all: "All",
            proj_filter_web: "Web",
            proj_filter_mobile: "Mobile",
            proj_filter_automation: "Automation",
            projects_eyebrow: "Selected Work",
            projects_heading: "Projects that make the learning tangible.",
            projects_intro: "A selection of software and application projects. Open Details on any card for its purpose, key features, and my contribution.",
            gallery_filters_aria: "Filter visual portfolio",
            gallery_aria: "Engineering and visual design portfolio",
            contact_eyebrow: "Contact",
            contact_heading: "Have a thoughtful project in mind?",
            contact_description: "I welcome conversations about software development opportunities, AI-related projects, cybersecurity learning and research, engineering technology, and thoughtful product collaboration.",
            contact_button: "Start a Conversation",
            whatsapp_button: "Chat on WhatsApp",
            email: "Email",
            whatsapp: "WhatsApp",
        copy_email: "Kopieren",
        copy_email_copied: "Kopiert!",
        copy_email_aria: "E-Mail-Adresse kopieren",
        back_to_top_aria: "Nach oben",
        project_details: "Details",
        cf_name_placeholder: "Ihr Name",
        cf_topic_placeholder: "Projekt oder Thema (z. B. Web, Flutter, Design)",
        cf_message_placeholder: "Erzählen Sie kurz von Ihrem Projekt oder Anliegen...",
        cf_send_whatsapp: "Über WhatsApp senden",
        cf_send_email: "Per E-Mail senden",
            copy_email: "Copy",
            copy_email_copied: "Copied!",
            copy_email_aria: "Copy email address",
            back_to_top_aria: "Back to top",
            project_details: "Details",
            cf_name_placeholder: "Your name",
            cf_topic_placeholder: "Project or topic (e.g. Web, Flutter, Design)",
            cf_message_placeholder: "Tell me briefly about your project or inquiry...",
            cf_send_whatsapp: "Send via WhatsApp",
            cf_send_email: "Send via Email",
            footer_tagline: "Building thoughtfully. Learning continuously.",
            close_preview: "Close preview",
            switch_language: "Switch language",
            theme_toggle: "Toggle color theme",
            palette_toggle: "Choose a color palette",
            palette_heading: "Color palettes",
            palette_blue: "Electric Blue",
            palette_emerald: "Midnight Emerald",
            palette_coral: "Sunset Coral",
            palette_arctic: "Arctic Ice",
            palette_champagne: "Champagne Gold",
            palette_rose: "Dusty Rose",
            palette_lime: "Cyber Lime",
            palette_teal: "Teal Ocean",
            palette_amethyst: "Amethyst",
            palette_copper: "Burnt Copper",
            skill_level_project: "Used in projects",
            skill_level_working: "Working knowledge",
            skill_level_foundational: "Foundational knowledge",
            filter_all: "All",
            filter_decor: "Interior Design",
            filter_facad: "Facades",
            filter_graphic: "Graphic Design",
            filter_plan: "Technical Plans",
            filter_uiux: "UI/UX",
            filter_villa: "Villas",
            github_ready: "GitHub Profile",
            github_missing: "GitHub Profile",
            github_card_title: "Explore my code",
            github_card_description: "Browse repositories and follow the projects behind my ongoing development practice.",
            github_cta: "Visit GitHub",
            github_setup_note: "My GitHub profile is the home for code and project updates.",
            project_repo: "View Repository",
            project_live: "Live Project",
            project_repo_missing: "Repository link not provided",
            project_live_missing: "Live demo not provided",
            stack_label: "Technologies",
            project_overview: "Overview",
            project_problem: "Purpose",
            project_features: "Key Features",
            project_contribution: "My Contribution",
            project_type: "Project",
            empty_state: "No work is available in this section yet.",
            error_state: "Error loading data. Make sure the generate_data.py script has run.",
            content: {}
        },
        ar: {
            title: "أسامة صالح سند | مطور برمجيات",
            keywords: "أسامة صالح سند، مطور برمجيات، طالب علوم حاسوب، جامعة الشعب، هندسة البرمجيات، الذكاء الاصطناعي، الأمن السيبراني، الحوسبة الكمومية، أمن الذكاء الاصطناعي، تعلم الآلة، الدفاع السيبراني الذكي، تطوير الويب، تطوير تطبيقات الهواتف، Flutter، شبكات الحاسوب، تصميم واجهات وتجربة المستخدم",
            locale: "ar_EG",
            brand_home_aria: "الصفحة الرئيسية لأسامة صالح سند",
            meta_description: "أسامة صالح سند مطور برمجيات وطالب علوم حاسوب في جامعة الشعب، يهتم بتطوير تطبيقات الويب والهواتف، والأمن السيبراني المعزز بالذكاء الاصطناعي والدفاع السيبراني الذكي.",
            og_description: "مطور برمجيات وطالب علوم حاسوب في جامعة الشعب، يستكشف سبل التكامل بين الذكاء الاصطناعي والأمن السيبراني.",
            twitter_description: "أجمع بين تطوير البرمجيات والذكاء الاصطناعي والأمن السيبراني ضمن مسار أكاديمي وتقني طويل الأمد.",
            name: "أسامة صالح سند",
            profile_title: "مهندس برمجيات | مؤسس Sanad Arc وأكاديمية سند | مهتم بالذكاء الاصطناعي والأمن السيبراني | مصمم معماري وجرافيك",
            summary: "أطوّر البرمجيات لأفهم كيف تعمل وكيف يمكن تحسينها. بصفتي طالب علوم حاسوب، أبني أساسًا متينًا في تطوير البرمجيات، وأستكشف دور الذكاء الاصطناعي والأمن السيبراني في إنشاء تطبيقات أكثر أمانًا وكفاءة.",
            location: "الجيزة، مصر",
            view_cv: "عرض السيرة الذاتية",
            nav_home: "الرئيسية",
            nav_about: "نبذة عني",
            nav_skills: "المهارات",
            nav_research: "الذكاء الاصطناعي والأمن",
            nav_projects: "المشاريع",
            nav_design: "التصميم",
            nav_contact: "تواصل معي",
            nav_aria: "التنقل الرئيسي",
            about_eyebrow: "نبذة عني",
            about_heading: "مطور تصوغ خبرته البرمجة والتصميم معًا.",
            about_intro: "أنا أسامة، طالب علوم حاسوب في جامعة الشعب ومطور برمجيات أعمل على بناء مساري المهني في هندسة البرمجيات. أستكشف تطوير تطبيقات الويب والهواتف، بالتوازي مع تعزيز أساسي في البرمجة وأنظمة الحاسوب.",
            about_approach_heading: "كيف أتعامل مع العمل",
            about_approach: "أتعلم بتحويل المفاهيم إلى مشاريع عملية، وتقسيم المشكلات إلى خطوات أصغر، ثم تحسين النتائج. وتمنحني خلفيتي في التصميم المعماري والتصور البصري منظورًا إضافيًا للبنية وسهولة الاستخدام ووضوح عرض الأفكار.",
            about_ai_interest: "أهتم خصوصًا بالتقاطع بين الذكاء الاصطناعي والأمن السيبراني: كيف يمكن للأساليب الذكية أن تساعد في اكتشاف التهديدات، وكيف نصمم تطبيقات الذكاء الاصطناعي ونحميها بمسؤولية. هذه اهتمامات تعليمية وبحثية طويلة الأمد، وليست ادعاءً بخبرة متقدمة.",
            research_eyebrow: "اهتمامات أكاديمية وتقنية",
            research_heading: "الذكاء الاصطناعي والأمن السيبراني: مجالان يتكاملان.",
            research_intro: "يتمثل اهتمامي التقني طويل الأمد في العلاقة بين الذكاء الاصطناعي والأمن السيبراني. أسعى إلى بناء أساس معرفي راسخ في المجالين قبل التعمق في الدراسة والبحث.",
            ai_for_security_heading: "الذكاء الاصطناعي في الأمن السيبراني",
            ai_for_security: "استكشاف دور تعلم الآلة وتحليل البيانات في دعم اكتشاف التهديدات والشذوذ، ومراقبة اختراق الشبكات، وتصنيف البرمجيات الخبيثة، والتحليل الأمني.",
            security_for_ai_heading: "الأمن السيبراني للذكاء الاصطناعي",
            security_for_ai: "التعلم حول تأمين تطبيقات ونماذج الذكاء الاصطناعي، بما يشمل أمن الذكاء الاصطناعي، وتعلم الآلة التنافسي، وحماية الخصوصية، وأمن النماذج اللغوية الكبيرة.",
            intelligent_defense_heading: "الدفاع السيبراني الذكي",
            intelligent_defense: "أهتم بكيفية مساعدة الأنظمة الذكية والأتمتة والتحليل الدقيق لفرق الأمن على اكتشاف التهديدات وفهمها والاستجابة لها.",
            research_note: "أسعى إلى استكشاف هذه المجالات عبر مقررات وأبحاث مستقبلية؛ ولا أقدمها على أنها خبرة عملية متقدمة.",
            skills_eyebrow: "أدواتي التقنية",
            skills_heading: "مهاراتي في سياقها الصحيح.",
            skills_intro: "مهارات مطابقة للمشاريع المعروضة أسفلها — كل مهارة هنا استخدمتها فعليًا فيها. توضّح التصنيفات مستوى الخبرة الذي أستطيع إثباته حاليًا، ولا تعني الإتقان.",
            skill_levels_aria: "مستويات الخبرة بالمهارات",
            skill_level_project: "استخدمتها في مشاريع",
            skill_level_working: "معرفة عملية",
            skill_level_foundational: "معرفة أساسية",
            roadmap_heading: "مسار التعلم الحالي",
            roadmap_intro: "ما أتعلمه الآن من خلال Sanad Arc وأكاديمية سند وتطبيقاتي للجوال، والاتجاهات البحثية التي أريد النمو نحوها لاحقًا. «الآن» يعني قيد التنفيذ في مشروع حي، و«لاحقًا» اهتمام بحثي طويل الأمد لا ادعاء خبرة.",
            experience_eyebrow: "الخبرة",
            experience_heading: "خبرة تتشكل بالممارسة.",
            experience_intro: "تتمثل خبرتي الحالية في مشاريع برمجية مستقلة، وتطور أكاديمي، وأعمال عملية في التصميم الهندسي.",
            education_eyebrow: "التعليم",
            education_heading: "علوم الحاسوب — قيد الدراسة.",
            education_program: "علوم الحاسوب",
            education_status: "دراسة جامعية · 2028",
            education_description: "أبني أسسًا أكاديمية في الحوسبة وأوسّع تعلمي من خلال المشاريع المستقلة والاستكشاف التقني.",
            academic_eyebrow: "التوجه الأكاديمي المستقبلي",
            academic_heading: "خطوات نحو دراسة أعمق.",
            academic_intro: "أطمح على المدى البعيد إلى متابعة الدراسات العليا، وربما على مستوى الماجستير، في مجال يجمع الذكاء الاصطناعي والأمن السيبراني. وأرغب أولًا في تعزيز أساسي في علوم الحاسوب وتعلم الآلة والأمن.",
            academic_ai_security: "الذكاء الاصطناعي للأمن السيبراني",
            academic_secure_ai: "الأمن السيبراني لأنظمة الذكاء الاصطناعي",
            academic_intelligent_defense: "الدفاع السيبراني الذكي",
            academic_research: "أبحاث الذكاء الاصطناعي والأمن السيبراني",
            academic_note: "هذا هدف أكاديمي مستقبلي، وليس مؤهلًا حاصلًا عليه أو برنامجًا دراسيًا مؤكدًا.",
            interests_eyebrow: "مجالات الاهتمام",
            interests_heading: "أسئلة أواصل استكشافها.",
            academy_eyebrow: "مؤسس · أكاديمية سند",
            academy_heading: "أكاديمية سند — تعلّم التقنية بـ16 لغة.",
            academy_stats_aria: "أكاديمية سند بالأرقام",
            academy_stat_courses: "مقررًا",
            academy_stat_lessons: "درسًا",
            academy_stat_fields: "مجالًا",
            academy_stat_languages: "لغة",
            academy_video_pause: "إيقاف المعاينة — معاينة متحركة لصفحة أكاديمية سند الرئيسية",
            academy_video_play: "تشغيل المعاينة — معاينة متحركة لصفحة أكاديمية سند الرئيسية",
            gallery_eyebrow: "الهندسة والتصميم البصري",
            gallery_heading: "عدسة ثانية: الفراغ والشكل والتواصل البصري.",
            gallery_description: "أعمال مختارة في العمارة والتصميم الداخلي والجرافيك وواجهات وتجربة المستخدم. تكمل هذه الخلفية التصميمية مسيرتي في تطوير البرمجيات.",
            project_site: "الموقع الرسمي",
            academy_description: "أكاديمية سند منصة متعددة اللغات لتعلم التقنية، بدأت بالعربية أولًا وأصبحت متاحة الآن بـ16 لغة للمتعلمين حول العالم. تقدم مسارات في الذكاء الاصطناعي والأمن السيبراني والحوسبة والبرمجة والرياضيات، مع دورات ودروس ومحرر برمجي داخل المتصفح وتتبع للتقدم وشهادات.",
            academy_live_link: "زيارة موقع أكاديمية سند",
            academy_link: "عرض مستودع أكاديمية سند",
            impact_aria: "أبرز الأرقام",
            impact_projects: "مشاريع برمجية",
            impact_lessons: "درسًا في أكاديمية سند",
            impact_questions: "سؤالًا تفاعليًا في SanadLingo",
            impact_languages: "لغات (العربية · الإنجليزية · الألمانية)",
            project_filters_aria: "تصفية المشاريع البرمجية",
            proj_filter_all: "الكل",
            proj_filter_web: "الويب",
            proj_filter_mobile: "الموبايل",
            proj_filter_automation: "الأتمتة",
            projects_eyebrow: "أعمال مختارة",
            projects_heading: "مشاريع تحوّل التعلم إلى تطبيق.",
            projects_intro: "مجموعة من مشاريع البرمجيات والتطبيقات. افتح «التفاصيل» في أي بطاقة لترى غاية المشروع وميزاته ومساهمتي فيه.",
            gallery_filters_aria: "تصفية معرض الأعمال البصرية",
            gallery_aria: "معرض الهندسة والتصميم البصري",
            filter_all: "الكل",
            filter_decor: "التصميم الداخلي",
            filter_facad: "الواجهات",
            filter_graphic: "التصميم الجرافيكي",
            filter_plan: "المخططات الفنية",
            filter_uiux: "تصميم UI/UX",
            filter_villa: "الفلل",
            contact_eyebrow: "تواصل",
            contact_heading: "هل لديك فكرة مشروع تستحق النقاش؟",
            contact_description: "يسعدني الحديث عن فرص تطوير البرمجيات، ومشاريع الذكاء الاصطناعي، والتعلم والبحث في الأمن السيبراني، والتقنيات الهندسية، والتعاون في بناء منتجات مدروسة.",
            contact_button: "ابدأ محادثة",
            whatsapp_button: "تواصل عبر واتساب",
            email: "البريد الإلكتروني",
            whatsapp: "واتساب",
            copy_email: "نسخ",
            copy_email_copied: "تم النسخ!",
            copy_email_aria: "نسخ البريد الإلكتروني",
            back_to_top_aria: "العودة للأعلى",
            project_details: "التفاصيل",
            cf_name_placeholder: "اسمك",
            cf_topic_placeholder: "نوع المشروع أو الموضوع (ويب، Flutter، تصميم...)",
            cf_message_placeholder: "اكتب نبذة سريعة عن مشروعك أو استفسارك...",
            cf_send_whatsapp: "إرسال عبر واتساب",
            cf_send_email: "إرسال عبر البريد",
            footer_tagline: "أبني بعناية، وأتعلم باستمرار.",
            close_preview: "إغلاق المعاينة",
            switch_language: "Switch to English",
            theme_toggle: "تبديل السمة اللونية",
            palette_toggle: "اختيار لوحة الألوان",
            palette_heading: "لوحات الألوان",
            palette_blue: "أزرق كهربائي",
            palette_emerald: "زمرد منتصف الليل",
            palette_coral: "مرجان الغروب",
            palette_arctic: "جليد القطب",
            palette_champagne: "ذهب الشمبانيا",
            palette_rose: "وردي هادئ",
            palette_lime: "ليموني سيبراني",
            palette_teal: "محيط فيروزي",
            palette_amethyst: "جمشت",
            palette_copper: "نحاس محروق",
            github_ready: "حساب GitHub",
            github_missing: "حساب GitHub",
            github_card_title: "تصفّح شيفرتي",
            github_card_description: "تصفّح المستودعات وتابع المشاريع التي توثق مسيرتي المستمرة في التطوير.",
            github_cta: "زيارة GitHub",
            github_setup_note: "أستخدم حساب GitHub لنشر الشيفرة وتحديثات المشاريع.",
            project_repo: "عرض المستودع",
            project_live: "عرض المشروع",
            project_repo_missing: "لم يُضف رابط المستودع",
            project_live_missing: "لم يُضف رابط للعرض المباشر",
            stack_label: "التقنيات المستخدمة",
            project_overview: "نبذة",
            project_problem: "الهدف",
            project_features: "الميزات الرئيسية",
            project_contribution: "مساهمتي",
            project_type: "مشروع",
            empty_state: "لا توجد أعمال متاحة في هذا القسم حاليًا.",
            error_state: "تعذر تحميل البيانات. تأكد من تشغيل generate_data.py.",
            content: {
                "Programming Languages": "لغات البرمجة",
                "Languages I use in coursework and projects, with experience that varies by language.": "لغات أستخدمها في الدراسة والمشاريع، مع تفاوت مستوى خبرتي في كل منها.",
                "Web Development": "تطوير الويب",
                "Frontend and backend technologies I am learning and applying across web projects.": "تقنيات الواجهات الأمامية والخلفية التي أتعلمها وأطبقها في مشاريع الويب.",
                "Mobile Development": "تطوير تطبيقات الهواتف",
                "Mobile application development through Flutter projects and continued exploration of native and cross-platform tools.": "تطوير تطبيقات الهواتف عبر مشاريع Flutter واستكشاف أدوات التطوير الأصلية ومتعددة المنصات.",
                "Networking & Cybersecurity": "الشبكات والأمن السيبراني",
                "Foundational knowledge developed through computer science studies and hands-on practice with networking tools.": "معرفة تأسيسية أطورها عبر دراسة علوم الحاسوب والتطبيق العملي باستخدام أدوات الشبكات.",
                "Artificial Intelligence": "الذكاء الاصطناعي",
                "An emerging area of study, focused on understanding AI fundamentals and how AI can support useful software.": "مجال أتعلمه، مع التركيز على أساسيات الذكاء الاصطناعي وكيفية توظيفه في برمجيات مفيدة.",
                "Engineering & Technical Design": "التصميم الهندسي والتقني",
                "A practical design background that brings spatial thinking and visual communication to technical work.": "خلفية عملية في التصميم تضيف التفكير المكاني والتواصل البصري إلى العمل التقني.",
                "Creative & Professional": "المهارات الإبداعية والمهنية",
                "Design, collaboration, and problem-solving skills developed through creative and software projects.": "مهارات التصميم والتعاون وحل المشكلات التي طورتها عبر مشاريع إبداعية وبرمجية.",
                "Object-Oriented Programming": "البرمجة كائنية التوجه",
                "Problem Solving": "حل المشكلات",
                "Android Development": "تطوير تطبيقات Android",
                "Cross-Platform App Development": "تطوير التطبيقات متعددة المنصات",
                "UI/UX Design": "تصميم واجهات وتجربة المستخدم",
                "Graphic Design": "التصميم الجرافيكي",
                "Cybersecurity": "الأمن السيبراني",
                "Artificial Intelligence": "الذكاء الاصطناعي",
                "Quantum Computing": "الحوسبة الكمومية",
                "AI Technologies": "تقنيات الذكاء الاصطناعي",
                "Engineering Technology": "التقنيات الهندسية",
                "Git & GitHub": "Git وGitHub",
                "Computer Networking": "شبكات الحاسوب",
                "Networking Fundamentals": "أساسيات الشبكات",
                "Cybersecurity Fundamentals": "أساسيات الأمن السيبراني",
                "Network Security Concepts": "مفاهيم أمن الشبكات",
                "Linux Terminal": "سطر أوامر Linux",
                "Artificial Intelligence Fundamentals": "أساسيات الذكاء الاصطناعي",
                "Machine Learning Fundamentals": "أساسيات تعلم الآلة",
                "Intelligent Software Applications": "التطبيقات البرمجية الذكية",
                "AI-Powered Application Development": "تطوير تطبيقات مدعومة بالذكاء الاصطناعي",
                "3D Visualization": "التصور ثلاثي الأبعاد",
                "Architectural Visualization": "التصور المعماري",
                "Technical Design": "التصميم التقني",
                "Digital Product Design": "تصميم المنتجات الرقمية",
                "Software Engineering": "هندسة البرمجيات",
                "Software Design Principles": "مبادئ تصميم البرمجيات",
                "Software Architecture": "معمارية البرمجيات",
                "Design Patterns": "أنماط التصميم",
                "Software Testing": "اختبار البرمجيات",
                "Requirements Analysis": "تحليل المتطلبات",
                "Agile Methodologies": "منهجيات أجايل",
                "Big Data": "البيانات الضخمة",
                "Machine Learning": "تعلم الآلة",
                "AI Security": "أمن الذكاء الاصطناعي",
                "Adversarial Machine Learning": "تعلم الآلة التنافسي",
                "Privacy-Preserving Machine Learning": "تعلم الآلة المحافظ على الخصوصية",
                "Large Language Model Security": "أمن النماذج اللغوية الكبيرة",
                "Intelligent Cyber Defense": "الدفاع السيبراني الذكي",
                "Now · Rust & WebAssembly core for Sanad Arc — in progress": "الآن · نواة Rust وWebAssembly في Sanad Arc — قيد التنفيذ",
                "Now · BIM modeling & Three.js 3D in Sanad Arc — in progress": "الآن · نمذجة BIM وثلاثي الأبعاد بـThree.js في Sanad Arc — قيد التنفيذ",
                "Now · Next.js with Django & PostgreSQL backend for Sanad Academy — in progress": "الآن · Next.js مع خلفية Django وPostgreSQL لأكاديمية سند — قيد التنفيذ",
                "Now · Flutter & Firebase mobile development — in progress": "الآن · تطوير تطبيقات الجوال بـFlutter وFirebase — قيد التنفيذ",
                "Next · AI command proposals through a single Command Bus": "التالي · مقترحات أوامر بالذكاء الاصطناعي عبر Command Bus واحد",
                "Next · IFC interoperability for BIM models": "التالي · التوافقية مع IFC لنماذج BIM",
                "Next · Software architecture & testing for larger projects": "التالي · معمارية البرمجيات واختبارها للمشاريع الأكبر",
                "Next · Multilingual platform quality — 16 languages, RTL/LTR": "التالي · جودة المنصة متعددة اللغات — 16 لغة، RTL/LTR",
                "Later · Machine learning fundamentals — research interest": "لاحقًا · أساسيات تعلم الآلة — اهتمام بحثي",
                "Later · AI security & large language model security — research interest": "لاحقًا · أمن الذكاء الاصطناعي وأمن النماذج اللغوية الكبيرة — اهتمام بحثي",
                "Later · Adversarial & privacy-preserving machine learning — research interest": "لاحقًا · تعلم الآلة التنافسي والمحافظ على الخصوصية — اهتمام بحثي",
                "Later · Intelligent cyber defense — research interest": "لاحقًا · الدفاع السيبراني الذكي — اهتمام بحثي",
                "Computer Science Student": "طالب علوم حاسوب",
                "Building a strong foundation through academic study and practical software projects.": "أبني أساسًا معرفيًا متينًا عبر الدراسة الأكاديمية والمشاريع البرمجية العملية.",
                "Engineering Mindset": "عقلية هندسية",
                "Approaching problems by understanding the need, exploring options, and improving through iteration.": "أتعامل مع المشكلات بفهم الحاجة، واستكشاف الحلول، وتحسين النتائج بصورة متتابعة.",
                "Technology Meets Design": "التقنية تلتقي بالتصميم",
                "Combining software development with an established interest in architecture and visual communication.": "أجمع بين تطوير البرمجيات واهتمامي بالعمارة والتواصل البصري.",
                "AI & Cybersecurity": "الذكاء الاصطناعي والأمن السيبراني",
                "A long-term academic interest in how intelligent systems can strengthen security—and how AI systems can be protected.": "اهتمام أكاديمي طويل الأمد بكيفية تعزيز الأنظمة الذكية للأمن، وكيفية حماية أنظمة الذكاء الاصطناعي.",
                "Independent Software Projects": "مشاريع برمجية مستقلة",
                "Hands-on development across web and mobile applications, including a personal portfolio, a Python gallery-data utility, and application projects linked below.": "تطوير عملي لتطبيقات الويب والهواتف، يشمل معرضًا شخصيًا وأداة Python لبيانات المعرض ومشاريع التطبيقات المعروضة أدناه.",
                "Project-based": "مشاريع تطبيقية",
                "Engineering & Visual Design": "الهندسة والتصميم البصري",
                "Practical work and portfolio experience in architectural design, technical drawings, interior visualization, and graphic design.": "خبرة عملية وأعمال في التصميم المعماري والمخططات الفنية والتصور الداخلي والتصميم الجرافيكي.",
                "Design practice": "ممارسة التصميم",
                "Sanad Tech": "Sanad Tech",
                "Founder of an initiative bringing together technology, engineering, and design. The Sanad Tech Platform project is included in the portfolio.": "مؤسس مبادرة تجمع التقنية والهندسة والتصميم. يتضمن المعرض مشروع منصة Sanad Tech.",
                "Technology initiative": "مبادرة تقنية",
                "Web Applications": "تطبيقات الويب",
                "Mobile Application Development": "تطوير تطبيقات الهواتف",
                "AI for Cybersecurity": "الذكاء الاصطناعي للأمن السيبراني",
                "Cybersecurity for AI Systems": "الأمن السيبراني لأنظمة الذكاء الاصطناعي",
                "AI and Cybersecurity Research": "أبحاث الذكاء الاصطناعي والأمن السيبراني",
                "Gallery Data Generator": "مولّد بيانات المعرض",
                "A Python utility that scans project folders and generates the JavaScript data used by the portfolio gallery.": "أداة Python تفحص مجلدات المشاريع وتنشئ بيانات JavaScript المستخدمة في معرض الموقع.",
                "Manually maintaining a gallery catalog becomes repetitive as images, videos, and documents are added.": "يصبح تحديث قائمة المعرض يدويًا متكررًا عند إضافة الصور ومقاطع الفيديو والمستندات.",
                "Scans gallery asset folders": "تفحص مجلدات ملفات المعرض",
                "Generates data for images, videos, and documents": "تنشئ بيانات الصور ومقاطع الفيديو والمستندات",
                "Created the Python utility that builds the gallery data file.": "أنشأت أداة Python التي تولّد ملف بيانات المعرض.",
                "Sanad Islamic App": "تطبيق سند الإسلامي",
                "An Android application project centered on daily Islamic practices and prayer information.": "مشروع تطبيق Android يركز على العبادات اليومية ومعلومات الصلاة.",
                "Brings commonly used daily worship features together in one mobile application.": "يجمع ميزات شائعة للعبادة اليومية في تطبيق واحد للهواتف.",
                "Morning and evening adhkar, daily wird, and tasbeeh": "أذكار الصباح والمساء والورد اليومي والتسبيح",
                "Prayer times and adhan notifications": "مواقيت الصلاة وتنبيهات الأذان",
                "Duas and reminders": "الأدعية والتذكيرات",
                "Built the Flutter mobile interface, daily worship dashboard, prayer times view, and interactive adhkar and tasbeeh modules.": "بنيت واجهة تطبيق Flutter ولوحة العبادات اليومية وعرض مواقيت الصلاة ووحدات الأذكار والتسبيح التفاعلية.",
                "Sanad Tech Platform": "منصة Sanad Tech",
                "A bilingual website for Sanad Tech, presenting technology, engineering, and design services.": "موقع ثنائي اللغة لمنصة Sanad Tech يعرض خدمات التقنية والهندسة والتصميم.",
                "Provides a central online presence for the platform and a way to explore its services and creative work.": "يوفر حضورًا إلكترونيًا موحدًا للمنصة ومساحة لاستكشاف خدماتها وأعمالها الإبداعية.",
                "Sanad Academy": "أكاديمية سند",
                "A multilingual technology-learning platform in 16 languages, rooted in Arabic-first teaching and designed for learners worldwide.": "منصة متعددة اللغات لتعلم التقنية بـ16 لغة، بدأت بالعربية أولًا وصُممت للمتعلمين حول العالم.",
                "Provide structured learning paths across programming and technology, from computer science fundamentals and algorithms to AI, cybersecurity, computing, and mathematics.": "توفير مسارات تعليمية منظمة في البرمجة والتقنية، من أساسيات علوم الحاسوب والخوارزميات إلى الذكاء الاصطناعي والأمن السيبراني والحوسبة والرياضيات.",
                "88 courses and 1,958 lessons across 17 fields, from programming fundamentals to AI and cybersecurity": "88 مقررًا و1,958 درسًا في 17 مجالًا، من أساسيات البرمجة إلى الذكاء الاصطناعي والأمن السيبراني",
                "Interactive in-browser code editors, gated unit quizzes, final exams, and printable certificates": "محررات شيفرة تفاعلية داخل المتصفح، واختبارات اجتياز للوحدات، وامتحانات نهائية، وشهادات قابلة للطباعة",
                "Multilingual interface in 16 languages with full RTL/LTR support and Django 5 & OpenAPI backend architecture": "واجهة متعددة اللغات بـ16 لغة بدعم كامل لـ RTL/LTR مع واجهة خلفية مبنية بـ Django 5 وعقد OpenAPI",
                "Founder and full-stack developer; architected the multilingual Next.js platform, course curriculum, interactive editors, and Django backend API.": "المؤسس ومطور Full-Stack؛ صممت معمارية منصة Next.js متعددة اللغات ومنهج المقررات والمحررات التفاعلية وواجهة Django الخلفية.",
                "Interactive portfolio gallery": "معرض أعمال تفاعلي",
                "Service detail views": "صفحات تفصيلية للخدمات",
                "WhatsApp integration": "تكامل مع WhatsApp",
                "Designed and built the bilingual responsive website, GSAP scroll animations, interactive portfolio modal, and WhatsApp contact integration.": "صممت وطوّرت الموقع المتجاوب ثنائي اللغة، وحركات التمرير بـ GSAP، ونافذة عرض الأعمال التفاعلية، والتكامل المباشر مع WhatsApp.",
                "Ibrahim Islamic App": "تطبيق إبراهيم الإسلامي",
                "A Flutter application project bringing together Quran, prayer, spiritual, and community tools.": "مشروع تطبيق Flutter يجمع أدوات القرآن والصلاة والعبادات وخدمات المجتمع.",
                "Offers a range of everyday Islamic resources within one mobile experience.": "يوفر مجموعة من الموارد الإسلامية اليومية ضمن تجربة واحدة للهواتف.",
                "Prayer times, Quran reading, audio, and tafsir": "مواقيت الصلاة وقراءة القرآن والاستماع إليه والتفسير",
                "Azkar, tasbeeh, duas, and qibla tools": "الأذكار والتسبيح والأدعية وأدوات القبلة",
                "Additional tools including zakat calculation and a Hijri calendar": "أدوات إضافية تشمل حساب الزكاة والتقويم الهجري",
                "SanadLingo": "SanadLingo",
                "A gamified Flutter app for learning programming through bite-sized lessons, interactive coding challenges, and progress-based rewards.": "تطبيق Flutter تفاعلي لتعلم البرمجة بأسلوب اللعب عبر دروس قصيرة وتحديات برمجية ومكافآت قائمة على التقدم.",
                "Makes programming fundamentals approachable through short interactive missions, instant feedback, and a clear learning path.": "يجعل أساسيات البرمجة سهلة الوصول من خلال مهام تفاعلية قصيرة وتغذية راجعة فورية ومسار تعليمي واضح.",
                "16 beginner programming tracks (112 lessons and 704 questions)": "16 مسارًا تأسيسيًا في البرمجة (112 درسًا و704 أسئلة)",
                "Interactive question formats: multiple choice, fill-in-the-blank, true/false, and output prediction": "أنماط أسئلة تفاعلية: اختيار من متعدد، ملء الفراغ، صح أو خطأ، وتوقع المخرجات",
                "Unit checkpoints, XP and crown-based progression, and English/Arabic UI": "اختبارات نهاية الوحدات، ونظام نقاط XP والتيجان للتقدم، وواجهة بالعربية والإنجليزية",
                "Languages used across my projects below, from web and mobile apps to the Sanad Arc core.": "Sprachen aus meinen unten gezeigten Projekten, von Web- und Mobil-Apps bis zum Sanad-Arc-Kern.",
            "Frontend and backend technologies behind Sanad Arc, Sanad Academy, and Sanad Tech.": "Frontend- und Backend-Technologien hinter Sanad Arc, der Sanad Academy und Sanad Tech.",
            "Flutter applications and Android tools used in SanadLingo, Ibrahim, and Sanad Islamic.": "Flutter-Anwendungen und Android-Werkzeuge aus SanadLingo, Ibrahim und Sanad Islamic.",
            "AI & Automation": "KI & Automatisierung",
            "AI integration and automation applied inside real projects, not just studied.": "KI-Integration und Automatisierung in echten Projekten, nicht nur im Studium.",
            "Gemini AI Integration": "Gemini-KI-Integration",
            "AI-Assisted Product Design": "KI-gestütztes Produktdesign",
            "Python Automation": "Python-Automatisierung",
            "Engineering & BIM Design": "Ingenieurwesen & BIM-Design",
            "Architectural engineering practice, now feeding the BIM model inside Sanad Arc.": "Architektur-Ingenieurpraxis, die heute das BIM-Modell in Sanad Arc speist.",
            "BIM Modeling": "BIM-Modellierung",
            "Product design skills evidenced by the applications and multilingual interfaces below.": "Produktdesign-Fähigkeiten, belegt durch die unten gezeigten Anwendungen und mehrsprachigen Oberflächen.",
            "Multilingual RTL/LTR Interfaces": "Mehrsprachige RTL/LTR-Oberflächen",
            "3D Visualization": "3D-Visualisierung",
            "Architectural Visualization": "Architekturvisualisierung",
            "Technical Design": "Technisches Design",
            "Digital Product Design": "Digitales Produktdesign",
            "Designed and developed the Flutter application, course structure, and interactive learning flow.": "تصميم وتطوير تطبيق Flutter وبنية المسارات وتجربة التعلم التفاعلية.",
                "Developed the Flutter application architecture, Quran and prayer-times modules, AI assistant integration, and offline-first local storage.": "طوّرت معمارية تطبيق Flutter ووحدات القرآن ومواقيت الصلاة، ودمجت المساعد الذكي والتخزين المحلي للعمل دون إنترنت.",
                "Sanad Arc": "سند آرك",
                "An AI-supported BIM (Building Information Modeling) program in active development, bringing architecture, structure, and engineering disciplines together in one project model. The villa in this image was modeled inside Sanad Arc itself.": "برنامج نمذجة معلومات بناء (BIM) مدعوم بالذكاء الاصطناعي، قيد التطوير النشط، يجمع تخصصات العمارة والإنشاء والهندسة في نموذج مشروع واحد. الفلة في هذه الصورة نُمذجت داخل سند آرك نفسه.",
                "Engineering tools are fragmented across separate programs; Sanad Arc explores one unified, manual-first BIM workspace where AI proposes commands and a deterministic core executes them.": "أدوات الهندسة مشتتة بين برامج منفصلة؛ يستكشف سند آرك مساحة عمل BIM موحدة تعتمد على العمل اليدوي أولًا، حيث يقترح الذكاء الاصطناعي الأوامر وينفذها نواة حتمية.",
                "2D plan editor and interactive 3D view of the same building model (levels, grids, walls, floors, columns, beams, openings)": "محرر مسقط ثنائي الأبعاد وعرض ثلاثي الأبعاد تفاعلي لنموذج المبنى نفسه (مستويات ومحاور وجدران وأرضيات وأعمدة وكمرات وفتحات)",
                "Deterministic Rust core compiled to WebAssembly; every edit runs through a single Command Bus with undo/redo": "نواة حتمية بلغة Rust تُجمَّع إلى WebAssembly؛ وكل تعديل يمر عبر ناقل أوامر واحد مع التراجع والإعادة",
                "English-first interface with an Arabic RTL locale, local project save, and an official project website": "واجهة بالإنجليزية أولًا مع دعم عربي RTL، وحفظ محلي للمشروع، وموقع رسمي للمشروع",
                "Languages used across my projects below, from web and mobile apps to the Sanad Arc core.": "لغات مستخدمة في مشاريعي المعروضة أسفلها، من تطبيقات الويب والهواتف إلى نواة سند آرك.",
                "Frontend and backend technologies behind Sanad Arc, Sanad Academy, and Sanad Tech.": "تقنيات الواجهات الأمامية والخلفية خلف سند آرك وأكاديمية سند وسند تك.",
                "Flutter applications and Android tools used in SanadLingo, Ibrahim, and Sanad Islamic.": "تطبيقات Flutter وأدوات Android المستخدمة في سند لينجو وإبراهيم وسند الإسلامي.",
                "AI & Automation": "الذكاء الاصطناعي والأتمتة",
                "AI integration and automation applied inside real projects, not just studied.": "دمج الذكاء الاصطناعي والأتمتة داخل مشاريع حقيقية، لا مجرد دراسة نظرية.",
                "Gemini AI Integration": "دمج Gemini AI",
                "AI-Assisted Product Design": "تصميم منتجات بمساعدة الذكاء الاصطناعي",
                "Python Automation": "الأتمتة بلغة Python",
                "Engineering & BIM Design": "الهندسة وتصميم BIM",
                "Architectural engineering practice, now feeding the BIM model inside Sanad Arc.": "ممارسة الهندسة المعمارية التي تغذي الآن نموذج BIM داخل سند آرك.",
                "BIM Modeling": "نمذجة معلومات البناء BIM",
                "Product design skills evidenced by the applications and multilingual interfaces below.": "مهارات تصميم منتجات تثبتها التطبيقات والواجهات متعددة اللغات المعروضة أسفلها.",
                "Multilingual RTL/LTR Interfaces": "واجهات متعددة اللغات RTL/LTR",
                "Founder and lead developer; designed the product vision and architecture, and direct its development milestone by milestone. It is a work in progress, not a finished product.": "المؤسس والمطور الرئيسي؛ صممت رؤية المنتج ومعماريته وأدير تطويره مرحلة بعد مرحلة. هو عمل قيد التقدم، وليس منتجًا مكتملًا."
            }
        }
    };

    translations.de = {
        ...translations.en,
        title: "Osama Saleh Sanad | Softwareentwickler",
        keywords: "Osama Saleh Sanad, Softwareentwickler, Informatikstudent, University of the People, Softwareentwicklung, Künstliche Intelligenz, Cybersicherheit, Quantencomputing, KI-Sicherheit, KI-gesteuerte Cybersicherheit, Maschinelles Lernen, Intelligente Cybersicherheit",
        locale: "de_DE",
        brand_home_aria: "Startseite von Osama Saleh Sanad",
        meta_description: "Osama Saleh Sanad ist Softwareentwickler und Informatikstudent an der University of the People mit Interesse an Web- und mobilen Anwendungen, KI-gesteuerter Cybersicherheit und intelligentem Cyberabwehr.",
        og_description: "Softwareentwickler und Informatikstudent an der University of the People, der die Verbindung von künstlicher Intelligenz und Cybersicherheit untersucht.",
        twitter_description: "Eine langfristige akademische und technische Entwicklung mit Fokus auf Softwareentwicklung, künstliche Intelligenz und Cybersicherheit.",
        name: "Osama Saleh Sanad",
        profile_title: "Softwareentwickler | Gründer von Sanad Arc und der Sanad Academy | Interesse an KI und Cybersicherheit | Architektur- und Grafikdesigner",
        summary: "Ich entwickle Software, um zu verstehen, wie Dinge funktionieren und wie sie besser werden können. Als Informatikstudent baue ich meine Grundlagen in der Softwareentwicklung aus und erkunde, wie künstliche Intelligenz und Cybersicherheit sicherere Anwendungen ermöglichen können.",
        location: "Gizeh, Ägypten",
        view_cv: "Lebenslauf ansehen",
        nav_home: "Startseite",
        nav_about: "Über mich",
        nav_skills: "Fähigkeiten",
        nav_research: "KI & Sicherheit",
        nav_projects: "Projekte",
        nav_design: "Design",
        nav_contact: "Kontakt",
        nav_aria: "Hauptnavigation",
        about_eyebrow: "Über mich",
        about_heading: "Ein Entwickler, geprägt von Code und Gestaltung.",
        about_intro: "Ich bin Osama, Informatikstudent an der University of the People und Softwareentwickler auf dem Weg zu einer Karriere in der Softwareentwicklung.",
        about_approach_heading: "Mein Arbeitsansatz",
        about_approach: "Ich lerne, indem ich Konzepte in praktische Projekte umsetze, Probleme in kleinere Schritte zerlege und das Ergebnis verbessere.",
        about_ai_interest: "Mein besonderes Interesse gilt dem Schnittpunkt von künstlicher Intelligenz und Cybersicherheit.",
        research_eyebrow: "Akademische & technische Interessen",
        research_heading: "KI und Cybersicherheit stärken sich gegenseitig.",
        research_intro: "Mein langfristiges Interesse liegt in der Beziehung zwischen künstlicher Intelligenz und Cybersicherheit.",
        ai_for_security_heading: "KI für Cybersicherheit",
        ai_for_security: "Erkundung, wie maschinelles Lernen und Datenanalyse Bedrohungs- und Anomalieerkennung sowie Sicherheitsanalysen unterstützen können.",
        security_for_ai_heading: "Cybersicherheit für KI",
        security_for_ai: "Erlernen der Absicherung von KI-Anwendungen und Modellen, einschließlich KI-Sicherheit und adversarialem maschinellem Lernen.",
        intelligent_defense_heading: "Intelligente Cyberabwehr",
        intelligent_defense: "Ich interessiere mich dafür, wie intelligente Systeme Sicherheitsteams beim Erkennen und Beheben von Bedrohungen unterstützen können.",
        research_note: "Dies sind Bereiche, die ich durch zukünftige Studien und Forschung vertiefen möchte.",
        skills_eyebrow: "Technisches Werkzeug",
        skills_heading: "Fähigkeiten im Kontext.",
        skills_intro: "Ein Werkzeugkasten, der zu den unten gezeigten Projekten passt – jede Fähigkeit hier habe ich in ihnen tatsächlich eingesetzt. Die Stufen zeigen die Erfahrung, die ich derzeit belegen kann, nicht Meisterschaft.",
        skill_levels_aria: "Erfahrungsstufen der Fähigkeiten",
        skill_level_project: "In Projekten verwendet",
        skill_level_working: "Praktische Kenntnisse",
        skill_level_foundational: "Grundkenntnisse",
        roadmap_heading: "Aktuelle Lernroute",
        roadmap_intro: "Was ich jetzt durch Sanad Arc, die Sanad Academy und meine mobilen Apps lerne – und die Forschungsrichtungen, in die ich als Nächstes wachsen möchte. „Jetzt“ bedeutet laufende Arbeit an einem echten Projekt; „Später“ ist ein langfristiges Forschungsinteresse, keine behauptete Expertise.",
        experience_eyebrow: "Erfahrung",
        experience_heading: "Erfahrung durch praktische Arbeit.",
        experience_intro: "Meine Erfahrung umfasst unabhängige Softwareprojekte, akademische Entwicklung und technische Gestaltungsarbeit.",
        education_eyebrow: "Ausbildung",
        education_heading: "Informatik — laufendes Studium.",
        education_program: "Informatik",
        education_status: "Universitätsstudium · 2028",
        education_description: "Ich entwickle akademische Grundlagen in der Informatik durch Studium und praktische Projekte.",
        academic_eyebrow: "Zukünftige akademische Ausrichtung",
        academic_heading: "Schritte zu vertiefter Forschung.",
        academic_intro: "Langfristig strebe ich weiterführende Studien im Bereich künstliche Intelligenz und Cybersicherheit an.",
        academic_ai_security: "KI für Cybersicherheit",
        academic_secure_ai: "Cybersicherheit für KI-Systeme",
        academic_intelligent_defense: "Intelligente Cyberabwehr",
        academic_research: "Forschung zu KI und Cybersicherheit",
        academic_note: "Dies ist ein zukünftiges akademisches Ziel, kein bestehender Abschluss oder bestätigtes Programm.",
        interests_eyebrow: "Interessengebiete",
        interests_heading: "Fragen, die ich weiter erforsche.",
        academy_eyebrow: "Gründer · Sanad Academy",
        academy_heading: "Sanad Academy — mehrsprachiges Technologie-Lernen in 16 Sprachen.",
        academy_stat_courses: "Kurse",
        academy_stat_lessons: "Lektionen",
        academy_stat_fields: "Bereiche",
        academy_stat_languages: "Sprachen",
        academy_video_pause: "Vorschau pausieren — scrollende Vorschau der Sanad-Academy-Startseite",
        academy_video_play: "Vorschau abspielen — scrollende Vorschau der Sanad-Academy-Startseite",
        academy_description: "Sanad Academy ist eine mehrsprachige Plattform zum Technologie-Lernen mit arabischen Wurzeln, jetzt in 16 Sprachen für Lernende weltweit verfügbar. Sie bietet Lernpfade zu KI, Cybersicherheit, Informatik, Programmierung und Mathematik sowie Kurse, Lektionen, einen Code-Editor im Browser, Lernfortschritt und Zertifikate.",
        academy_live_link: "Sanad Academy besuchen",
        academy_link: "Sanad-Academy-Repository ansehen",
        impact_aria: "Wichtige Kennzahlen",
        impact_projects: "Softwareprojekte",
        impact_lessons: "Lektionen in der Sanad Academy",
        impact_questions: "Interaktive Fragen in SanadLingo",
        impact_languages: "Sprachen (AR · EN · DE)",
        project_filters_aria: "Softwareprojekte filtern",
        proj_filter_all: "Alle",
        proj_filter_web: "Web",
        proj_filter_mobile: "Mobil",
        proj_filter_automation: "Automatisierung",
        projects_eyebrow: "Ausgewählte Arbeiten",
        projects_heading: "Projekte, die das Lernen greifbar machen.",
        projects_intro: "Eine Auswahl von Software- und Anwendungsprojekten. Öffnen Sie „Details“ auf einer Karte für Ziel, Hauptfunktionen und meinen Beitrag.",
        gallery_filters_aria: "Visual-Portfolio filtern",
        gallery_aria: "Portfolio für Ingenieur- und Visual Design",
        contact_eyebrow: "Kontakt",
        contact_heading: "Haben Sie ein durchdachtes Projekt im Sinn?",
        contact_description: "Ich freue mich über Gespräche über Softwareentwicklung, KI-Projekte, Cybersicherheit und technische Zusammenarbeit.",
        contact_button: "Gespräch beginnen",
        whatsapp_button: "Über WhatsApp schreiben",
        email: "E-Mail",
        whatsapp: "WhatsApp",
        footer_tagline: "Durchdacht entwickeln. Stetig lernen.",
        close_preview: "Vorschau schließen",
        switch_language: "Sprache wechseln",
        theme_toggle: "Farbschema wechseln",
        palette_toggle: "Farbpalette auswählen",
        palette_heading: "Farbpaletten",
        palette_blue: "Elektrisches Blau",
        palette_emerald: "Mitternachtsgrün",
        palette_coral: "Sonnenuntergangskoralle",
        palette_arctic: "Arktisches Eis",
        palette_champagne: "Champagnergold",
        palette_rose: "Gedämpftes Rosa",
        palette_lime: "Cyber-Limette",
        palette_teal: "Türkisfarbenes Meer",
        palette_amethyst: "Amethyst",
        palette_copper: "Gebranntes Kupfer",
        skill_level_project: "In Projekten verwendet",
        skill_level_working: "Praktische Kenntnisse",
        skill_level_foundational: "Grundkenntnisse",
        filter_all: "Alle",
        filter_decor: "Innenarchitektur",
        filter_facad: "Fassaden",
        filter_graphic: "Grafikdesign",
        filter_plan: "Technische Pläne",
        filter_uiux: "UI/UX",
        filter_villa: "Villen",
        github_ready: "GitHub-Profil",
        github_missing: "GitHub-Profil",
        github_card_title: "Meinen Code erkunden",
        github_card_description: "Durchstöbern Sie Repositorys und verfolgen Sie meine laufenden Projekte.",
        github_cta: "GitHub besuchen",
        github_setup_note: "Mein GitHub-Profil enthält Code und Projektupdates.",
        project_repo: "Repository ansehen",
        project_live: "Live-Projekt",
        project_repo_missing: "Repository-Link nicht angegeben",
        project_live_missing: "Live-Demo nicht angegeben",
        stack_label: "Technologien",
        project_overview: "Übersicht",
        project_problem: "Ziel",
        project_features: "Hauptfunktionen",
        project_contribution: "Mein Beitrag",
        project_type: "Projekt",
        empty_state: "In diesem Bereich sind noch keine Arbeiten verfügbar.",
        error_state: "Daten konnten nicht geladen werden. Prüfen Sie, ob das Skript generate_data.py ausgeführt wurde.",
        content: {
            "Programming Languages": "Programmiersprachen",
            "Web Development": "Webentwicklung",
            "Mobile Development": "Mobile Entwicklung",
            "Networking & Cybersecurity": "Netzwerke & Cybersicherheit",
            "Artificial Intelligence": "Künstliche Intelligenz",
            "Engineering & Technical Design": "Ingenieur- und Technisches Design",
            "Creative & Professional": "Kreativität & Berufliches",
            "Object-Oriented Programming": "Objektorientierte Programmierung",
            "Problem Solving": "Problemlösung",
            "Android Development": "Android-Entwicklung",
            "Cross-Platform App Development": "Plattformübergreifende App-Entwicklung",
            "UI/UX Design": "UI/UX-Design",
            "Graphic Design": "Grafikdesign",
            "Cybersecurity": "Cybersicherheit",
            "Quantum Computing": "Quantencomputing",
            "AI Technologies": "KI-Technologien",
            "Engineering Technology": "Ingenieurtechnik",
            "Git & GitHub": "Git und GitHub",
            "Computer Networking": "Computernetzwerke",
            "Networking Fundamentals": "Grundlagen von Netzwerken",
            "Cybersecurity Fundamentals": "Grundlagen der Cybersicherheit",
            "Network Security Concepts": "Netzwerksicherheitskonzepte",
            "Linux Terminal": "Linux-Terminal",
            "Artificial Intelligence Fundamentals": "Grundlagen der künstlichen Intelligenz",
            "Machine Learning Fundamentals": "Grundlagen des maschinellen Lernens",
            "AI Security": "KI-Sicherheit",
            "Intelligent Cyber Defense": "Intelligente Cyberabwehr",
            "Now · Rust & WebAssembly core for Sanad Arc — in progress": "Jetzt · Rust- und WebAssembly-Kern für Sanad Arc — in Arbeit",
            "Now · BIM modeling & Three.js 3D in Sanad Arc — in progress": "Jetzt · BIM-Modellierung und Three.js-3D in Sanad Arc — in Arbeit",
            "Now · Next.js with Django & PostgreSQL backend for Sanad Academy — in progress": "Jetzt · Next.js mit Django- und PostgreSQL-Backend für die Sanad Academy — in Arbeit",
            "Now · Flutter & Firebase mobile development — in progress": "Jetzt · Mobile Entwicklung mit Flutter und Firebase — in Arbeit",
            "Next · AI command proposals through a single Command Bus": "Als Nächstes · KI-Befehlsvorschläge über einen einzigen Command Bus",
            "Next · IFC interoperability for BIM models": "Als Nächstes · IFC-Interoperabilität für BIM-Modelle",
            "Next · Software architecture & testing for larger projects": "Als Nächstes · Softwarearchitektur und Tests für größere Projekte",
            "Next · Multilingual platform quality — 16 languages, RTL/LTR": "Als Nächstes · Qualität der mehrsprachigen Plattform — 16 Sprachen, RTL/LTR",
            "Later · Machine learning fundamentals — research interest": "Später · Grundlagen des maschinellen Lernens — Forschungsinteresse",
            "Later · AI security & large language model security — research interest": "Später · KI-Sicherheit und Sicherheit großer Sprachmodelle — Forschungsinteresse",
            "Later · Adversarial & privacy-preserving machine learning — research interest": "Später · Adversariales und datenschutzfreundliches maschinelles Lernen — Forschungsinteresse",
            "Later · Intelligent cyber defense — research interest": "Später · Intelligente Cyberabwehr — Forschungsinteresse",
            "Computer Science Student": "Informatikstudent",
            "Engineering Mindset": "Ingenieurmäßige Denkweise",
            "Technology Meets Design": "Technologie trifft Gestaltung",
            "AI & Cybersecurity": "KI & Cybersicherheit",
            "Independent Software Projects": "Unabhängige Softwareprojekte",
            "Engineering & Visual Design": "Ingenieur- und Visual Design",
            "Sanad Tech": "Sanad Tech",
            "Web Applications": "Webanwendungen",
            "Mobile Application Development": "Entwicklung mobiler Anwendungen",
            "AI for Cybersecurity": "KI für Cybersicherheit",
            "Cybersecurity for AI Systems": "Cybersicherheit für KI-Systeme",
            "AI and Cybersecurity Research": "Forschung zu KI und Cybersicherheit",
            "Gallery Data Generator": "Generator für Galerie-Daten",
            "Sanad Islamic App": "Islamische Sanad-App",
            "Sanad Tech Platform": "Sanad-Tech-Plattform",
            "Sanad Academy": "Sanad Academy",
            "Ibrahim Islamic App": "Islamische Ibrahim-App",
            "A multilingual technology-learning platform in 16 languages, rooted in Arabic-first teaching and designed for learners worldwide.": "Eine mehrsprachige Plattform zum Technologie-Lernen in 16 Sprachen mit arabischen Wurzeln, für Lernende weltweit.",
            "Provide structured learning paths across programming and technology, from computer science fundamentals and algorithms to AI, cybersecurity, computing, and mathematics.": "Strukturierte Lernpfade für Programmierung und Technologie anbieten – von Informatikgrundlagen und Algorithmen bis hin zu KI, Cybersicherheit, Informatik und Mathematik.",
            "88 courses and 1,958 lessons across 17 fields, from programming fundamentals to AI and cybersecurity": "88 Kurse und 1.958 Lektionen in 17 Bereichen, von Programmiergrundlagen bis KI und Cybersicherheit",
            "Interactive in-browser code editors, gated unit quizzes, final exams, and printable certificates": "Interaktive Code-Editoren im Browser, Einheiten-Quizze, Abschlussprüfungen und druckbare Zertifikate",
            "Multilingual interface in 16 languages with full RTL/LTR support and Django 5 & OpenAPI backend architecture": "Mehrsprachige Oberfläche in 16 Sprachen mit voller RTL/LTR-Unterstützung und Django-5- und OpenAPI-Backend-Architektur",
            "Founder and full-stack developer; architected the multilingual Next.js platform, course curriculum, interactive editors, and Django backend API.": "Gründer und Full-Stack-Entwickler; entwarf die mehrsprachige Next.js-Plattform, den Lehrplan, die interaktiven Editoren und die Django-Backend-API.",
            "Built the Flutter mobile interface, daily worship dashboard, prayer times view, and interactive adhkar and tasbeeh modules.": "Entwicklung der mobilen Flutter-Oberfläche, des täglichen Gottesdienst-Dashboards, der Gebetszeitenansicht sowie interaktiver Adhkar- und Tasbih-Module.",
            "Designed and built the bilingual responsive website, GSAP scroll animations, interactive portfolio modal, and WhatsApp contact integration.": "Entwurf und Entwicklung der zweisprachigen responsiven Webseite, GSAP-Scroll-Animationen, des interaktiven Portfolio-Modals und der WhatsApp-Kontaktintegration.",
            "Developed the Flutter application architecture, Quran and prayer-times modules, AI assistant integration, and offline-first local storage.": "Entwicklung der Flutter-Anwendungsarchitektur, der Koran- und Gebetszeiten-Module, der KI-Assistenten-Integration und des Offline-first-Speichers.",
            "SanadLingo": "SanadLingo",
            "A gamified Flutter app for learning programming through bite-sized lessons, interactive coding challenges, and progress-based rewards.": "Eine spielerische Flutter-App zum Programmierenlernen mit kurzen Lektionen, interaktiven Coding-Aufgaben und fortschrittsbezogenen Belohnungen.",
            "Makes programming fundamentals approachable through short interactive missions, instant feedback, and a clear learning path.": "Macht Programmiergrundlagen durch kurze interaktive Missionen, direktes Feedback und einen klaren Lernpfad leicht zugänglich.",
            "16 beginner programming tracks (112 lessons and 704 questions)": "16 Einsteiger-Programmierpfade (112 Lektionen und 704 Fragen)",
            "Interactive question formats: multiple choice, fill-in-the-blank, true/false, and output prediction": "Interaktive Frageformate: Multiple Choice, Lückentext, Richtig/Falsch und Ausgabevorhersage",
            "Unit checkpoints, XP and crown-based progression, and English/Arabic UI": "Einheiten-Checkpoints, XP- und Kronen-Fortschritt sowie englische und arabische Oberfläche",
            "Designed and developed the Flutter application, course structure, and interactive learning flow.": "Entwurf und Entwicklung der Flutter-Anwendung, Kursstruktur und des interaktiven Lernablaufs.",
        }
    };

    const defaultProfileConfig = {
        githubUrl: "",
        githubLabel: "",
        linkedinUrl: "",
        linkedinLabel: "",
        skillCategories: [],
        learningGoals: [],
        programmingHighlights: [],
        experience: [],
        interests: [],
        programmingProjects: []
    };

    const siteConfig = typeof profileConfig !== 'undefined' ? profileConfig : defaultProfileConfig;
    const supportedLanguages = ['en', 'ar', 'de'];
    const supportedPalettes = new Set([
        'blue', 'emerald', 'coral', 'arctic', 'champagne', 'rose',
        'lime', 'teal', 'amethyst', 'copper'
    ]);
    let currentLang = supportedLanguages.includes(localStorage.getItem('language'))
        ? localStorage.getItem('language')
        : 'en';
    let currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

    function getLocalizedText(value) {
        if (typeof value === 'string') {
            if (currentLang === 'ar') {
                return translations.ar.content[value] || value;
            }
            if (currentLang === 'de') {
                return translations.de.content[value] || value;
            }
            return value;
        }

        if (!value || typeof value !== 'object') {
            return '';
        }

        return value[currentLang] || value.ar || value.en || '';
    }

    function getCategoryName(category) {
        return translations[currentLang][`filter_${category}`] || category;
    }

    function getGalleryTitle(item) {
        if (item.title && typeof item.title === 'object') {
            return item.title[currentLang] || item.title.en || getCategoryName(item.category);
        }

        const categoryItems = typeof portfolioData === 'undefined'
            ? []
            : portfolioData.filter((entry) => entry.category === item.category);
        const itemNumber = categoryItems.findIndex((entry) => entry.id === item.id) + 1;
        const formattedNumber = String(itemNumber > 0 ? itemNumber : 1).padStart(2, '0');

        return `${getCategoryName(item.category)} — ${formattedNumber}`;
    }

    function getGithubLabel() {
        if (siteConfig.githubLabel) {
            return siteConfig.githubLabel;
        }

        if (siteConfig.githubUrl) {
            return siteConfig.githubUrl.replace(/^https?:\/\//, '').replace(/^www\./, '');
        }

        return 'GitHub';
    }

    function getLinkedinLabel() {
        if (siteConfig.linkedinLabel) {
            return siteConfig.linkedinLabel;
        }

        return 'LinkedIn';
    }


    function renderSkillCategories() {
        if (!skillCategories) {
            return;
        }

        const categories = Array.isArray(siteConfig.skillCategories) ? siteConfig.skillCategories : [];
        const levelLabels = {
            project: translations[currentLang].skill_level_project,
            working: translations[currentLang].skill_level_working,
            foundational: translations[currentLang].skill_level_foundational
        };

        skillCategories.innerHTML = categories
            .map((category) => `
                <article class="skill-category info-card skill-category-visible">
                    <h3>${getLocalizedText(category.title)}</h3>
                    <p>${getLocalizedText(category.description)}</p>
                    <ul class="skill-category-list">
                        ${category.skills.map((skill) => `
                            <li>
                                <span>${getLocalizedText(skill.name)}</span>
                                <span class="skill-level ${skill.level}">${levelLabels[skill.level] || levelLabels.foundational}</span>
                            </li>
                        `).join('')}
                    </ul>
                </article>
            `)
            .join('');
    }

    function renderLearningGoals() {
        if (!learningGoals) {
            return;
        }

        const goals = Array.isArray(siteConfig.learningGoals) ? siteConfig.learningGoals : [];
        learningGoals.innerHTML = goals
            .map((goal) => `<span class="roadmap-tag">${getLocalizedText(goal)}</span>`)
            .join('');
        learningGoals.closest('.learning-goals')?.classList.toggle('hidden', goals.length === 0);
    }

    function renderProgrammingHighlights() {
        if (!programmingHighlights) {
            return;
        }

        const highlights = Array.isArray(siteConfig.programmingHighlights) ? siteConfig.programmingHighlights : [];

        programmingHighlights.innerHTML = highlights
            .map((item) => `
                <article class="highlight-card">
                    <div class="highlight-icon"><i class="${item.icon}"></i></div>
                    <h4>${getLocalizedText(item.title)}</h4>
                    <p>${getLocalizedText(item.text)}</p>
                </article>
            `)
            .join('');
    }

    function renderExperience() {
        if (!experienceItems) {
            return;
        }

        const items = Array.isArray(siteConfig.experience) ? siteConfig.experience : [];
        experienceItems.innerHTML = items
            .map((item) => `
                <article class="info-card experience-card reveal">
                    <span class="project-badge">${getLocalizedText(item.type)}</span>
                    <h3>${getLocalizedText(item.title)}</h3>
                    <p>${getLocalizedText(item.description)}</p>
                </article>
            `)
            .join('');
    }

    function renderInterests() {
        if (!professionalInterests) {
            return;
        }

        const interests = Array.isArray(siteConfig.interests) ? siteConfig.interests : [];
        professionalInterests.innerHTML = interests
            .map((interest) => `<span class="interest-chip">${getLocalizedText(interest)}</span>`)
            .join('');
    }

    let currentProjectFilter = 'all';
    const projectFiltersEl = document.getElementById('projectFilters');
    if (projectFiltersEl) {
        projectFiltersEl.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-project-filter]');
            if (!btn) return;
            currentProjectFilter = btn.getAttribute('data-project-filter') || 'all';
            projectFiltersEl.querySelectorAll('[data-project-filter]').forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', String(isActive));
            });
            renderProgrammingProjects();
        });
    }

    function renderProgrammingProjects() {
        if (!programmingProjects) {
            return;
        }

        const allProjects = Array.isArray(siteConfig.programmingProjects) ? siteConfig.programmingProjects : [];
        const projects = currentProjectFilter === 'all'
            ? allProjects
            : allProjects.filter((project) => project.category === currentProjectFilter);

        programmingProjects.innerHTML = projects
            .map((project) => {
                const projectIndex = allProjects.indexOf(project);
                const stack = Array.isArray(project.stack) ? project.stack : [];
                const repoLink = project.repoUrl
                    ? `<a href="${project.repoUrl}" class="project-link" target="_blank" rel="noopener">${translations[currentLang].project_repo}</a>`
                    : '';
                const liveLink = project.liveUrl
                    ? `<a href="${project.liveUrl}" class="project-link secondary" target="_blank" rel="noopener">${translations[currentLang].project_live}</a>`
                    : '';
                const siteLink = project.siteUrl
                    ? `<a href="${project.siteUrl}" class="project-link secondary" target="_blank" rel="noopener">${translations[currentLang].project_site}</a>`
                    : '';
                const previewClass = project.imageType === 'mobile'
                    ? 'project-preview project-preview--mobile'
                    : 'project-preview';
                const previewImage = project.image
                    ? `<button type="button" class="${previewClass} project-preview-trigger" data-open-project="${projectIndex}" aria-label="${getLocalizedText(project.name)}"><img src="${project.image}" alt="${getLocalizedText(project.name)}" loading="lazy" decoding="async"></button>`
                    : `<button type="button" class="project-preview project-preview--empty project-preview-trigger" data-open-project="${projectIndex}" aria-label="${getLocalizedText(project.name)}"><i class="fas fa-code" aria-hidden="true"></i></button>`;
                return `
                    <article class="project-card">
                        ${previewImage}
                        <div class="project-card-top">
                            <h3>${getLocalizedText(project.name)}</h3>
                            <span class="project-badge">${translations[currentLang].project_type}</span>
                        </div>
                        <p class="project-short">${getLocalizedText(project.short || project.overview)}</p>
                        ${stack.length ? `<div class="project-stack">
                            ${stack.map((item) => `<span class="stack-tag">${item}</span>`).join('')}
                        </div>` : ''}
                        <div class="project-links">
                            ${repoLink}
                            ${liveLink}
                            ${siteLink}
                            <button type="button" class="project-link secondary project-details-btn" data-open-project="${projectIndex}"><i class="fas fa-expand" aria-hidden="true"></i> ${translations[currentLang].project_details || 'Details'}</button>
                        </div>
                    </article>
                `;
            })
            .join('');
    }

    function renderGithubCard() {
        if (!githubCard) {
            return;
        }

        const hasGithub = Boolean(siteConfig.githubUrl);
        const hasLinkedin = Boolean(siteConfig.linkedinUrl);
        const githubLabel = getGithubLabel();
        const linkedinLabel = getLinkedinLabel();

        githubCard.innerHTML = `
            <div class="card-heading">
                <span class="status-pill ${hasGithub ? 'ready' : 'pending'}">
                    ${hasGithub ? translations[currentLang].github_ready : translations[currentLang].github_missing}
                </span>
                <h3>${translations[currentLang].github_card_title}</h3>
                <p>${translations[currentLang].github_card_description}</p>
            </div>
            <div class="github-meta">
                <i class="fab fa-github"></i>
                <span>${githubLabel}</span>
            </div>
            ${hasLinkedin ? `
            <div class="github-meta">
                <i class="fab fa-linkedin"></i>
                <span>${linkedinLabel}</span>
            </div>
            ` : ''}
            ${hasGithub
                ? `<a href="${siteConfig.githubUrl}" class="cta-button" target="_blank" rel="noopener">${translations[currentLang].github_cta}</a>`
                : `<p class="setup-note">${translations[currentLang].github_setup_note}</p>`}
        `;

        if (githubContact) {
            if (hasGithub) {
                githubContact.href = siteConfig.githubUrl;
                githubContact.classList.remove('hidden');
                githubContactText.textContent = githubLabel;
            } else {
                githubContact.classList.add('hidden');
            }
        }

        if (linkedinContact) {
            if (hasLinkedin) {
                linkedinContact.href = siteConfig.linkedinUrl;
                linkedinContact.classList.remove('hidden');
                linkedinContactText.textContent = linkedinLabel;
            } else {
                linkedinContact.classList.add('hidden');
            }
        }
    }

    function renderGallery(items) {
        galleryGrid.innerHTML = '';

        if (!Array.isArray(items) || items.length === 0) {
            galleryGrid.innerHTML = `<div class="empty-state">${translations[currentLang].empty_state}</div>`;
            return;
        }

        items.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = `gallery-item ${item.type}-type`;
            itemElement.dataset.category = item.category;
            itemElement.style.animationDelay = `${index * 0.05}s`;

            let contentHTML = '';

            if (item.type === 'image') {
                contentHTML = `<img src="${item.path}" alt="${getGalleryTitle(item)}" loading="lazy">`;
            } else if (item.type === 'video') {
                contentHTML = `
                    <video src="${item.path}" muted loop playsinline></video>
                    <i class="fas fa-play-circle play-icon"></i>
                `;
            } else if (item.type === 'document') {
                contentHTML = `<i class="fas fa-file-pdf document-icon"></i>`;
            }

            itemElement.innerHTML = `
                <div class="gallery-item-inner">
                    ${contentHTML}
                    <div class="item-overlay">
                        <span class="item-category" data-cat="${item.category}">${getCategoryName(item.category)}</span>
                        <h3 class="item-title">${getGalleryTitle(item)}</h3>
                    </div>
                </div>
            `;

            if (item.type === 'video') {
                const video = itemElement.querySelector('video');
                itemElement.addEventListener('mouseenter', () => video.play().catch(() => {}));
                itemElement.addEventListener('mouseleave', () => video.pause());
            }

            itemElement.addEventListener('click', () => openLightbox(item, getGalleryTitle(item)));
            galleryGrid.appendChild(itemElement);
        });
    }

    function renderCurrentGallery() {
        if (typeof portfolioData === 'undefined') {
            galleryGrid.innerHTML = `<div class="empty-state">${translations[currentLang].error_state}</div>`;
            return;
        }

        const filteredItems = currentFilter === 'all'
            ? portfolioData
            : portfolioData.filter((item) => item.category === currentFilter);

        renderGallery(filteredItems);
    }

    function setActiveFilter(filterValue) {
        currentFilter = filterValue;

        filterBtns.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.filter === filterValue);
            btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterValue));
        });

        renderCurrentGallery();
    }

    function openLightbox(item, displayName) {
        lightboxContent.innerHTML = '';
        lightboxCaption.textContent = displayName;

        if (item.type === 'image') {
            const img = document.createElement('img');
            img.src = item.path;
            img.alt = displayName;
            lightboxContent.appendChild(img);
        } else if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = item.path;
            video.controls = true;
            video.autoplay = true;
            lightboxContent.appendChild(video);
        } else if (item.type === 'document') {
            const iframe = document.createElement('iframe');
            iframe.src = item.path;
            lightboxContent.appendChild(iframe);
        }

        lightbox.classList.add('active');
        window.requestAnimationFrame(() => {
            if (lightbox.classList.contains('active')) {
                lightbox.classList.add('is-visible');
            }
        });
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.classList.remove('is-visible');
        document.body.style.overflow = '';

        setTimeout(() => {
            lightboxContent.innerHTML = '';
        }, 300);
    }

    function toggleTheme() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        const themeIcon = themeToggle.querySelector('i');

        if (isDark) {
            document.body.removeAttribute('data-theme');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'dark');
        }
    }

    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldUseDarkTheme = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);

        if (shouldUseDarkTheme) {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.querySelector('i').className = 'fas fa-sun';
        }
    }

    function applyPalette(palette) {
        if (!supportedPalettes.has(palette)) {
            return;
        }

        document.body.setAttribute('data-palette', palette);
        localStorage.setItem('palette', palette);
        paletteOptions.forEach((option) => {
            option.setAttribute('aria-pressed', String(option.dataset.palette === palette));
        });
    }

    function applySavedPalette() {
        const savedPalette = localStorage.getItem('palette');
        const paletteVersion = localStorage.getItem('palette-version');

        if (paletteVersion !== '2') {
            localStorage.setItem('palette-version', '2');
            applyPalette('blue');
            return;
        }

        applyPalette(supportedPalettes.has(savedPalette) ? savedPalette : 'blue');
    }

    function setPaletteMenuOpen(isOpen) {
        paletteMenu.hidden = !isOpen;
        paletteToggle.setAttribute('aria-expanded', String(isOpen));
    }

    function applyLanguage() {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.title = translations[currentLang].title;

        document.querySelectorAll('[data-i18n-meta]').forEach((element) => {
            const key = element.getAttribute('data-i18n-meta');
            element.setAttribute('content', translations[currentLang][key]);
        });

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');

            if (translations[currentLang][key] !== undefined) {
                element.textContent = translations[currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[currentLang][key]) {
                element.setAttribute('placeholder', translations[currentLang][key]);
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
            const key = element.getAttribute('data-i18n-aria');
            if (translations[currentLang][key] !== undefined) {
                element.setAttribute('aria-label', translations[currentLang][key]);
            }
        });

        langToggle.textContent = currentLang.toUpperCase();
        langToggle.setAttribute('aria-label', translations[currentLang].switch_language);
        languageOptions.forEach((option) => {
            option.setAttribute('aria-pressed', String(option.dataset.language === currentLang));
        });
        themeToggle.setAttribute('aria-label', translations[currentLang].theme_toggle);
        paletteToggle.setAttribute('aria-label', translations[currentLang].palette_toggle);
        renderSkillCategories();
        renderLearningGoals();
        renderProgrammingHighlights();
        renderExperience();
        renderInterests();
        renderProgrammingProjects();
        renderGithubCard();
        renderCurrentGallery();
    }

    function setLanguageMenuOpen(isOpen) {
        languageMenu.hidden = !isOpen;
        langToggle.setAttribute('aria-expanded', String(isOpen));
    }

    langToggle.addEventListener('click', () => {
        setLanguageMenuOpen(languageMenu.hidden);
        setPaletteMenuOpen(false);
    });

    languageOptions.forEach((option) => {
        option.addEventListener('click', () => {
            currentLang = option.dataset.language;
            localStorage.setItem('language', currentLang);
            applyLanguage();
            // Direction flip can leave the viewport horizontally offset
            // (retained scrollLeft from the previous direction, reveal
            // transforms) — reset it, preserving vertical position.
            const resetHorizontalScroll = () => {
                const y = window.scrollY;
                window.scrollTo(0, y);
                document.documentElement.scrollLeft = 0;
                document.body.scrollLeft = 0;
                const navLinksEl = document.querySelector('.site-nav-links');
                if (navLinksEl) navLinksEl.scrollLeft = 0;
            };
            resetHorizontalScroll();
            requestAnimationFrame(resetHorizontalScroll);
            setLanguageMenuOpen(false);
            langToggle.focus();
        });
    });

    paletteToggle.addEventListener('click', () => {
        setPaletteMenuOpen(paletteMenu.hidden);
        setLanguageMenuOpen(false);
    });

    paletteOptions.forEach((option) => {
        option.addEventListener('click', () => {
            applyPalette(option.dataset.palette);
            setPaletteMenuOpen(false);
            paletteToggle.focus();
        });
    });

    document.addEventListener('click', (event) => {
        if (!palettePicker.contains(event.target)) {
            setPaletteMenuOpen(false);
        }
        if (!languagePicker.contains(event.target)) {
            setLanguageMenuOpen(false);
        }
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target === lightboxContent) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
        if (event.key === 'Escape' && !paletteMenu.hidden) {
            setPaletteMenuOpen(false);
            paletteToggle.focus();
        }
        if (event.key === 'Escape' && !languageMenu.hidden) {
            setLanguageMenuOpen(false);
            langToggle.focus();
        }
    });

    themeToggle.addEventListener('click', toggleTheme);

    applySavedTheme();
    applySavedPalette();
    applyLanguage();
    renderExperience();
    renderInterests();
    document.getElementById('currentYear').textContent = String(new Date().getFullYear());

    const glowCardSelector = '.info-card, .skills-panel, .project-card, .highlight-card';
    const supportsPointerGlow = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsPointerGlow) {
        let pointerFrame = 0;
        let activeGlowCard = null;
        let pointerX = 0;
        let pointerY = 0;

        document.addEventListener('pointermove', (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const card = target?.closest(glowCardSelector);

            if (!card) {
                if (activeGlowCard) {
                    activeGlowCard.style.removeProperty('--pointer-x');
                    activeGlowCard.style.removeProperty('--pointer-y');
                    activeGlowCard = null;
                }
                return;
            }

            const bounds = card.getBoundingClientRect();
            pointerX = `${event.clientX - bounds.left}px`;
            pointerY = `${event.clientY - bounds.top}px`;
            activeGlowCard = card;

            if (!pointerFrame) {
                pointerFrame = window.requestAnimationFrame(() => {
                    activeGlowCard?.style.setProperty('--pointer-x', pointerX);
                    activeGlowCard?.style.setProperty('--pointer-y', pointerY);
                    pointerFrame = 0;
                });
            }
        });

        document.addEventListener('pointerout', (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const card = target?.closest(glowCardSelector);
            const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null;

            if (card && !card.contains(nextTarget)) {
                card.style.removeProperty('--pointer-x');
                card.style.removeProperty('--pointer-y');
                if (activeGlowCard === card) {
                    activeGlowCard = null;
                }
            }
        });
    }

    const sectionNavigation = Array.from(document.querySelectorAll('.site-nav-links a[href^="#"]'))
        .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
        .filter(({ section }) => section);
    sectionNavigation.forEach(({ link }) => {
        link.addEventListener('click', () => {
            replayInteraction(link, 'is-activating', 1000);
            // Single glow, instant transfer: the light moves to the
            // clicked item immediately and is extinguished on the
            // previous one (scrollspy confirms as the section arrives).
            sectionNavigation.forEach(({ link: other }) => {
                if (other === link) {
                    other.setAttribute('aria-current', 'location');
                } else {
                    other.removeAttribute('aria-current');
                }
            });
            // Lock the glow on the clicked item while the page smooth-
            // scrolls there, so scrollspy cannot drag it back through
            // intermediate sections (that read as glow delay).
            window.__navGlowLockUntil = Date.now() + 1500;
            window.__navGlowLockId = link.hash.slice(1);
        });
    });
    let activeSectionId = '';
    let sectionNavigationFrame = 0;
    function updateSectionNavigation() {
        sectionNavigationFrame = 0;
        if (window.__navGlowLockUntil && Date.now() < window.__navGlowLockUntil) return;
        const activationPoint = window.innerHeight * 0.4;
        const activeLink = sectionNavigation
            .filter(({ section }) => section.getBoundingClientRect().top <= activationPoint)
            .sort((first, second) => second.section.getBoundingClientRect().top - first.section.getBoundingClientRect().top)[0]
            ?.link;

        if (!activeLink) return;

        const nextSectionId = activeLink.hash.slice(1);
        sectionNavigation.forEach(({ link }) => {
            if (link === activeLink) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (nextSectionId !== activeSectionId) {
            activeSectionId = nextSectionId;
            const activeSection = sectionNavigation.find(({ link }) => link === activeLink)?.section;
            const sectionHeader = activeSection?.querySelector('.section-header');
            if (sectionHeader) replayInteraction(sectionHeader, 'is-arriving', 1100);

            window.dispatchEvent(new CustomEvent('portfolio:sectionchange', {
                detail: { sectionId: activeSectionId }
            }));
        }
    }

    window.addEventListener('scroll', () => {
        if (!sectionNavigationFrame) {
            sectionNavigationFrame = window.requestAnimationFrame(updateSectionNavigation);
        }
    }, { passive: true });
    window.addEventListener('resize', updateSectionNavigation);
    updateSectionNavigation();

    // Scroll-triggered reveal animations. Content must never stay invisible:
    // trigger as soon as any part approaches the viewport, reveal everything
    // already passed (anchor jumps / fast scroll), and fall back to visible
    // if IntersectionObserver is unavailable.
    const revealTargets = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .section-hidden'));
    function revealPassed() {
        revealTargets.forEach((el) => {
            if (!el.classList.contains('visible') && el.getBoundingClientRect().top < window.innerHeight * 1.05) {
                el.classList.add('visible');
            }
        });
    }
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });
        revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('visible'));
    }
    window.addEventListener('scroll', revealPassed, { passive: true });
    window.addEventListener('hashchange', revealPassed);
    window.addEventListener('load', revealPassed);
    revealPassed();


    // UX Polish: Scroll Progress Bar, Back to Top, Copy Email
    const scrollProgressBar = document.getElementById("scrollProgress");
    const backToTopBtn = document.getElementById("backToTop");
    const copyEmailBtn = document.getElementById("copyEmailBtn");

    function updateScrollUI() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgressBar) {
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            scrollProgressBar.style.width = pct + "%";
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("visible", scrollTop > 400);
        }
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (copyEmailBtn) {
        let copyTimer = null;
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.getAttribute("data-copy-email") || "osamasanad2@yahoo.com";
            try {
                await navigator.clipboard.writeText(email);
            } catch (_) {
                const ta = document.createElement("textarea");
                ta.value = email;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            const label = copyEmailBtn.querySelector("span");
            const icon = copyEmailBtn.querySelector("i");
            copyEmailBtn.classList.add("is-copied");
            if (label && translations[currentLang]) {
                label.textContent = translations[currentLang].copy_email_copied || "Copied!";
            }
            if (icon) {
                icon.className = "fas fa-check";
            }
            window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(() => {
                copyEmailBtn.classList.remove("is-copied");
                if (label && translations[currentLang]) {
                    label.textContent = translations[currentLang].copy_email || "Copy";
                }
                if (icon) {
                    icon.className = "far fa-copy";
                }
            }, 2000);
        });
    }

    // 1. Sticky Glass Navbar + Scroll Spy
    const siteNavEl = document.querySelector(".site-nav");
    const navLinks = Array.from(document.querySelectorAll('.site-nav-links a[href^="#"]'));
    const trackedSections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (siteNavEl) {
        const navSpacer = document.createElement("div");
        navSpacer.className = "site-nav-spacer";
        navSpacer.setAttribute("aria-hidden", "true");
        siteNavEl.parentNode.insertBefore(navSpacer, siteNavEl.nextSibling);

        let navOriginTop = siteNavEl.getBoundingClientRect().top + window.scrollY;
        const syncNavMetrics = () => {
            if (!siteNavEl.classList.contains("is-floating")) {
                navOriginTop = siteNavEl.getBoundingClientRect().top + window.scrollY;
                navSpacer.style.height = siteNavEl.offsetHeight + "px";
            }
        };
        window.addEventListener("resize", syncNavMetrics, { passive: true });
        syncNavMetrics();

        const updateStickyAndSpy = () => {
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            const shouldFloat = scrollY > navOriginTop - 12;
            const isFloating = siteNavEl.classList.contains("is-floating");
            if (shouldFloat && !isFloating) {
                siteNavEl.classList.add("is-floating");
                navSpacer.classList.add("active");
                document.body.appendChild(siteNavEl);
            } else if (!shouldFloat && isFloating) {
                siteNavEl.classList.remove("is-floating");
                navSpacer.classList.remove("active");
                navSpacer.parentNode.insertBefore(siteNavEl, navSpacer);
            }

            if (window.__navGlowLockUntil && Date.now() < window.__navGlowLockUntil) return;
            const probeY = scrollY + 180;
            let activeId = "home";
            for (const sec of trackedSections) {
                if (sec.offsetTop <= probeY) {
                    activeId = sec.id;
                }
            }
            navLinks.forEach((link) => {
                const isMatch = activeId && link.getAttribute("href") === "#" + activeId;
                if (isMatch) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        };

        window.addEventListener("scroll", updateStickyAndSpy, { passive: true });
        updateStickyAndSpy();
    }

    // 2. Project Details Modal
    const projectModal = document.getElementById("projectModal");
    const projectModalBody = document.getElementById("projectModalBody");
    const projectModalClose = document.getElementById("projectModalClose");

    let projectModalTrigger = null;

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.hidden = true;
        document.body.style.overflow = "";
        if (projectModalTrigger && document.contains(projectModalTrigger)) {
            projectModalTrigger.focus();
        }
        projectModalTrigger = null;
    }

    function openProjectModal(index, trigger) {
        if (!projectModal || !projectModalBody) return;
        const allProjects = Array.isArray(siteConfig.programmingProjects) ? siteConfig.programmingProjects : [];
        const project = allProjects[index];
        if (!project) return;

        const stack = Array.isArray(project.stack) ? project.stack : [];
        const features = Array.isArray(project.features) ? project.features : [];
        const repoLink = project.repoUrl
            ? `<a href="${project.repoUrl}" class="project-link" target="_blank" rel="noopener">${translations[currentLang].project_repo}</a>`
            : "";
        const liveLink = project.liveUrl
            ? `<a href="${project.liveUrl}" class="project-link secondary" target="_blank" rel="noopener">${translations[currentLang].project_live}</a>`
            : "";
        const siteLink = project.siteUrl
            ? `<a href="${project.siteUrl}" class="project-link secondary" target="_blank" rel="noopener">${translations[currentLang].project_site}</a>`
            : "";

        projectModalBody.innerHTML = `
            ${project.image ? `<div class="project-modal-media"><img src="${project.image}" alt="${getLocalizedText(project.name)}"></div>` : ""}
            <div class="project-card-top">
                <h3 id="projectModalTitle">${getLocalizedText(project.name)}</h3>
                <span class="project-badge">${translations[currentLang].project_type}</span>
            </div>
            <div class="project-detail">
                <h4>${translations[currentLang].project_overview}</h4>
                <p>${getLocalizedText(project.overview)}</p>
            </div>
            <div class="project-detail">
                <h4>${translations[currentLang].project_problem}</h4>
                <p>${getLocalizedText(project.problem)}</p>
            </div>
            ${features.length ? `<div class="project-detail">
                <h4>${getLocalizedText(project.featureHeading || translations[currentLang].project_features)}</h4>
                <ul>${features.map((f) => `<li>${getLocalizedText(f)}</li>`).join("")}</ul>
            </div>` : ""}
            <div class="project-detail">
                <h4>${translations[currentLang].project_contribution}</h4>
                <p>${getLocalizedText(project.contribution)}</p>
            </div>
            ${stack.length ? `<div class="project-stack-label">${translations[currentLang].stack_label}</div>
            <div class="project-stack">${stack.map((s) => `<span class="stack-tag">${s}</span>`).join("")}</div>` : ""}
            <div class="project-links">
                ${repoLink}
                ${liveLink}
                ${siteLink}
            </div>
        `;
        projectModalTrigger = trigger || null;
        projectModal.hidden = false;
        document.body.style.overflow = "hidden";
        if (projectModalClose) projectModalClose.focus();
    }

    if (programmingProjects) {
        programmingProjects.addEventListener("click", (event) => {
            const trigger = event.target.closest("[data-open-project]");
            if (!trigger) return;
            const idx = Number(trigger.getAttribute("data-open-project"));
            if (!Number.isNaN(idx)) {
                openProjectModal(idx, trigger);
            }
        });
    }

    if (projectModal) {
        projectModal.addEventListener("click", (event) => {
            if (event.target.hasAttribute("data-close-modal")) {
                closeProjectModal();
            }
        });
    }
    if (projectModalClose) {
        projectModalClose.addEventListener("click", closeProjectModal);
    }
    document.addEventListener("keydown", (event) => {
        if (!projectModal || projectModal.hidden) return;
        if (event.key === "Escape") {
            closeProjectModal();
            return;
        }
        if (event.key === "Tab") {
            const focusables = Array.from(
                projectModal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
            ).filter((el) => !el.disabled && el.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    // 3. Smart Contact Form (WhatsApp & Email)
    const contactForm = document.getElementById("contactForm");
    const cfEmailBtn = document.getElementById("cfEmailBtn");

    function buildContactPayload() {
        const name = (document.getElementById("cfName")?.value || "").trim();
        const topic = (document.getElementById("cfTopic")?.value || "").trim();
        const message = (document.getElementById("cfMessage")?.value || "").trim();
        const lines = [];
        if (name) lines.push(`Name: ${name}`);
        if (topic) lines.push(`Topic: ${topic}`);
        if (message) lines.push(`Message: ${message}`);
        return {
            name,
            topic: topic || "Portfolio Inquiry",
            body: lines.length ? lines.join("\n") : "Hello Osama, I would like to discuss a project."
        };
    }

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const payload = buildContactPayload();
            const url = `https://wa.me/201214633339?text=${encodeURIComponent(payload.body)}`;
            window.open(url, "_blank", "noopener");
        });
    }

    if (cfEmailBtn) {
        cfEmailBtn.addEventListener("click", () => {
            const payload = buildContactPayload();
            const mailto = `mailto:osamasanad2@yahoo.com?subject=${encodeURIComponent(payload.topic)}&body=${encodeURIComponent(payload.body)}`;
            window.location.href = mailto;
        });
    }
});

// Academy scrolling preview: swap in the tall capture and animate only
// in view. Clicking the preview pauses/resumes it (owner instruction);
// it does NOT navigate — the "Visit Sanad Academy" button does that.
(function () {
    var frame = document.querySelector('.academy-video-frame');
    var img = document.getElementById('academyScrollImg');
    if (!frame || !img) return;
    var labels = {
        en: { pause: 'Pause preview — scrolling preview of the Sanad Academy homepage', play: 'Play preview — scrolling preview of the Sanad Academy homepage' },
        ar: { pause: 'إيقاف المعاينة — معاينة متحركة لصفحة أكاديمية سند الرئيسية', play: 'تشغيل المعاينة — معاينة متحركة لصفحة أكاديمية سند الرئيسية' },
        de: { pause: 'Vorschau pausieren — scrollende Vorschau der Sanad-Academy-Startseite', play: 'Vorschau abspielen — scrollende Vorschau der Sanad-Academy-Startseite' }
    };
    var manualPaused = false;
    var inView = false;
    function applyState() {
        var playing = inView && !manualPaused;
        frame.classList.toggle('is-playing', playing);
        frame.setAttribute('aria-pressed', String(manualPaused));
        var lang = labels[document.documentElement.lang] ? document.documentElement.lang : 'en';
        frame.setAttribute('aria-label', manualPaused ? labels[lang].play : labels[lang].pause);
        frame.setAttribute('data-i18n-aria', manualPaused ? 'academy_video_play' : 'academy_video_pause');
    }
    function toggle() {
        manualPaused = !manualPaused;
        if (!manualPaused) swap();
        applyState();
    }
    frame.addEventListener('click', toggle);
    // Native <button> already fires click on Enter/Space.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { applyState(); return; }
    var swapped = false;
    function swap() {
        if (!swapped && window.ACADEMY_SCROLL_IMAGE) {
            img.src = window.ACADEMY_SCROLL_IMAGE;
            swapped = true;
        }
    }
    if (!('IntersectionObserver' in window)) { inView = true; swap(); applyState(); return; }
    new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            inView = entry.isIntersecting;
            if (inView) swap();
            applyState();
        });
    }, { threshold: 0.25 }).observe(frame);
})();
