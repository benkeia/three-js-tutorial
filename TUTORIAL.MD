# 🌍 Building Your First 3D Planet Experience

## 8-Minute Presentation Script (Charles & Baptiste)

---

### SLIDE 1: Title Slide

**BAPTISTE [0:00 - 0:30]**

"Good morning/afternoon everyone. I'm Baptiste, and this is Charles. Today, we're going to show you how to create your very first 3D interactive experience for the web. We're going to build a rotating planet with twinkling stars in the background, using modern JavaScript technologies.

By the end of this tutorial, you'll understand how to set up a professional development environment, work with 3D graphics in the browser, and create smooth animations. Let's get started!"

---

### SLIDE 2: What We'll Build

**CHARLES [0:30 - 1:00]**

"Here's what we're going to create today:

- A fully interactive 3D planet that rotates smoothly in space
- A beautiful starry background with twinkling stars
- All of this running at 60 frames per second directly in your web browser
- And the best part? It's only about 100 lines of code.

This project demonstrates the power of modern web technologies and how accessible 3D development has become."

---

### SLIDE 3: Technologies Overview

**BAPTISTE [1:00 - 2:00]**

"We'll be using three main technologies, and we'll split the explanation between us.

**First, Vite** - This is our build tool. Think of Vite as your development assistant. It provides an incredibly fast development server with instant hot reloading. When you save a file, your browser updates immediately. No more manual refreshing! Vite also handles all the complex module bundling automatically, so we can focus on coding."

**CHARLES**

"**Second, Three.js** - This is the heart of our 3D graphics. Three.js is a powerful JavaScript library that makes WebGL accessible. Without Three.js, we'd need to write hundreds of lines of complex WebGL code just to draw a simple triangle. Three.js does all the heavy lifting for us."

**BAPTISTE**

"**And third, GSAP** - The GreenSock Animation Platform. This is the industry standard for web animations. GSAP provides buttery-smooth, high-performance animations that work across all browsers. It's what professional animators use for complex timelines and interactions.

Together, these three tools give us a professional-grade development environment."

---

### SLIDE 4: Project Setup

**CHARLES [2:00 - 2:45]**

"Let's start building. First, we need to set up our project.

Open your terminal and create a new folder:

```bash
mkdir 3d-planet-experience
cd 3d-planet-experience
```

Now initialize a new npm project:

```bash
npm init -y
```

This creates our package.json file, which tracks our project dependencies.

Next, install our tools:

```bash
npm install --save-dev vite
npm install three gsap
```

Vite goes in devDependencies because we only need it during development. Three.js and GSAP are production dependencies because they'll be part of our final application.

Our project structure is simple:

- An index.html file at the root
- A src folder containing our main.js file and our planet.glb 3D model

Clean and organized from the start."

---

### SLIDE 5: HTML Foundation

**BAPTISTE [2:45 - 3:15]**

"Now let's create our HTML file. It's remarkably simple:

We have a basic HTML5 structure with some important CSS:

- Margin zero removes default spacing
- Overflow hidden creates a fullscreen immersive experience
- Display block on the canvas removes inline spacing

The key line is our script tag with type='module'. This tells the browser to use modern ES6 module syntax, which enables tree-shaking and better code organization.

That's it for HTML. Everything else happens in JavaScript. This is the beauty of modern web development - your HTML stays clean and simple."

---

### SLIDE 6: Setting Up the 3D Scene

**CHARLES [3:15 - 4:00]**

"Now the fun begins. Let's create our 3D world.

First, we import our libraries using ES6 syntax. Notice how clean this is - no script tags, no global variables, just modern module imports.

Then we create three fundamental objects:"

**BAPTISTE**

"**The Scene** - This is our 3D container, like a movie set. Everything we want to render goes into the scene. We give it a black background to simulate space."

**CHARLES**

"**The Camera** - This is your viewpoint into the 3D world. We use a PerspectiveCamera with a 75-degree field of view, which gives a nice cinematic look. The aspect ratio matches our window size, and we set near and far clipping planes to define what's visible."

**BAPTISTE**

"**And the Renderer** - This is the engine that converts our 3D scene into 2D pixels on the screen. We enable antialiasing for smoother edges, and append the canvas element to our page.

These three objects form the foundation of every Three.js project."

---

### SLIDE 7: Lighting the Scene

**CHARLES [4:00 - 4:30]**

"A common beginner mistake is forgetting about lighting. In the real world, we see objects because light reflects off them. The same principle applies in 3D graphics.

We add two types of light:"

**BAPTISTE**

"**DirectionalLight** - This simulates sunlight. It casts parallel rays from a specific direction, creating realistic shadows and highlights. We position it above and to the side of our planet."

**CHARLES**

"**AmbientLight** - This provides soft, overall illumination. It ensures nothing is completely black, just like how scattered light works in the real world.

The combination creates depth and realism. Without proper lighting, even the most detailed 3D model would look flat and lifeless."

---

### SLIDE 8: Creating the Starfield

**BAPTISTE [4:30 - 5:15]**

"Now let's create our starry background. This is where we use particle systems.

We generate 300 stars using a simple for loop. For each star:

- We create a random 3D position within a 20x20x20 unit cube
- We assign a random gray color between 50% and 100% brightness

We use BufferGeometry and Float32BufferArrays - these are optimized data structures that send information directly to the GPU for maximum performance."

**CHARLES**

"Then we create a PointsMaterial, which renders each position as a small point, and add it to our scene.

The twinkling effect comes from an animation function that randomly updates each star's brightness every frame. We set needsUpdate to true to tell Three.js to refresh the GPU data.

This creates a beautiful, dynamic starfield with excellent performance - all 300 stars animate smoothly at 60fps."

---

### SLIDE 9: Loading the 3D Planet

**CHARLES [5:15 - 6:00]**

"Now for the centerpiece - our planet.

We use GLTFLoader to load 3D models. GLTF is the industry standard format for web 3D - think of it as the JPEG of 3D models. It's efficient, widely supported, and includes everything: geometry, materials, textures, and animations.

The loader.load function is asynchronous. We provide:

- A file path using Vite's import.meta.url for proper bundling
- A success callback that runs when the model loads
- An error callback for debugging"

**BAPTISTE**

"Once loaded, we scale the planet down to 0.5 to fit nicely in our view, and add it to the scene.

Then comes the magic - GSAP animation. With just a few lines, we create a smooth, infinite rotation:

- Duration 4 seconds for one full rotation
- Rotate on the Y-axis for a natural spinning effect
- Repeat infinitely with a smooth easing function

GSAP handles all the complex math and timing for us."

---

### SLIDE 10: The Animation Loop

**BAPTISTE [6:00 - 6:30]**

"Finally, we need to bring everything to life with the render loop.

The animate function is the heartbeat of our application. It runs 60 times per second, synchronized with the browser's refresh rate.

Each frame, we:

1. Call requestAnimationFrame to schedule the next frame
2. Update our star twinkling animation
3. Tell the renderer to draw the current state of the scene

requestAnimationFrame is intelligent - it automatically pauses when the tab is inactive, saving battery and CPU resources.

This simple loop is what makes everything move smoothly. All our GSAP animations, particle effects, and 3D rendering happen within this continuous cycle."

---

### SLIDE 11: Running the Project

**CHARLES [6:30 - 7:00]**

"Now let's see it in action.

We add three npm scripts to our package.json:

- 'dev' starts the development server
- 'build' creates an optimized production bundle
- 'preview' lets you test the production build locally

Run 'npm run dev' and Vite starts a local server, usually on port 5173."

**BAPTISTE**

"Open your browser, and you'll see your creation come to life - a rotating planet surrounded by twinkling stars, all running smoothly in real-time.

The development experience is phenomenal. Make any change to your code, save the file, and watch your browser update instantly. No build step, no manual refresh. This is the power of Vite's hot module replacement."

---

### SLIDE 12: What We've Accomplished

**CHARLES [7:00 - 7:30]**

"Let's recap what we've built:"

**BAPTISTE**

"- A complete 3D scene with proper camera setup and lighting

- A custom particle system with 300 animated stars"

**CHARLES**

"- A 3D model loaded from an external file

- Smooth GSAP-powered animations running at 60fps
- A modern development environment with instant hot reloading"

**BAPTISTE**

"All of this in about 100 lines of clean, modern JavaScript. No complex configuration files, no webpack nightmares, just straightforward, readable code.

This project demonstrates fundamental concepts that scale to much larger applications. Professional 3D websites, games, and interactive experiences all use these same building blocks."

---

### SLIDE 13: Next Steps & Resources

**CHARLES [7:30 - 7:50]**

"Where can you go from here?

**Immediate improvements:**

- Add OrbitControls to let users rotate the camera with their mouse
- Load different 3D models - try a solar system with multiple planets
- Add textures and materials for more realistic surfaces
- Implement post-processing effects like bloom or chromatic aberration"

**BAPTISTE [7:50 - 8:00]**

"**Learning resources:**

- The Three.js documentation has hundreds of examples
- GSAP's website offers excellent tutorials and demos
- Vite's documentation is clear and comprehensive

The web platform is incredibly powerful for 3D graphics. What we've built today is just the beginning. With these tools, you can create everything from product visualizers to interactive data visualizations to full-blown browser games."

**BOTH**

"Thank you for your attention. Are there any questions?"

---

## 📊 Suggested Slide Breakdown

1. **Title slide** - Project title, Baptiste & Charles names
2. **Demo preview** - Screenshot or GIF of final result
3. **Tech stack** - Logos and brief descriptions of Vite, Three.js, GSAP
4. **Terminal commands** - Setup commands with syntax highlighting
5. **Project structure** - Visual file tree
6. **HTML code** - Formatted code snippet
7. **Scene setup code** - JavaScript with comments
8. **Lighting diagram** - Visual representation of light positions
9. **Starfield code** - Particle generation code
10. **GLTF loading code** - Model loading with GSAP animation
11. **Render loop code** - Animation function
12. **Live demo** - Running application or video
13. **Summary** - Key achievements listed
14. **Next steps** - Resources and ideas for expansion

---

## 🎤 Presentation Tips for Two Presenters

- **Practice transitions** - Know exactly when to hand off to your partner
- **Stand side by side** - Don't block each other or the screen
- **Make eye contact** - With each other during handoffs, with audience otherwise
- **Use "we"** - "We built", "We're going to show you"
- **Have backup roles** - If one forgets, the other can jump in
- **Divide screen time** - One presents while the other can operate the computer/demo
- **Rehearse together** - Practice at least 3 times to perfect timing
- **Support each other** - Nod, smile, and show engagement when partner is speaking

**Timing breakdown:**

- Baptiste: ~4 minutes
- Charles: ~4 minutes
- Smooth transitions keep energy high!

Good luck with your presentation! 🚀
