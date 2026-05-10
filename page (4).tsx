@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #F8F9FA;
  --foreground: #1A1A1A;
  --premium-gold: #D4AF37;
  --premium-black: #0A0A0A;
  --premium-onyx: #1A1A1A;
  --premium-beige: #F5EBE0;
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(255, 255, 255, 0.2);
}

.dark {
  --background: #0A0A0A;
  --foreground: #F8F9FA;
  --glass-bg: rgba(26, 26, 26, 0.7);
  --glass-border: rgba(255, 255, 255, 0.05);
}

body {
  color: var(--foreground);
  background: var(--background);
  min-height: 100vh;
  overflow-x: hidden;
}

@layer base {
  h1, h2, h3, h4 {
    @apply font-serif tracking-tight;
  }
}

.glass-morphism {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.text-gradient {
  background: linear-gradient(to right, #D4AF37, #E7BCB1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.btn-premium {
  @apply relative overflow-hidden px-8 py-3 transition-all duration-500 ease-out;
  background: linear-gradient(45deg, #1A1A1A, #2A2A2A);
  color: white;
  border-radius: 2px;
}

.btn-premium:hover {
  @apply scale-105 shadow-xl;
  background: linear-gradient(45deg, #D4AF37, #E7BCB1);
  color: #1A1A1A;
}
