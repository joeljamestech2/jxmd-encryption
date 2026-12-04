import JSZip from 'jszip';

/**
 * Generates a complete project repository ZIP archive for JXMD Encryption
 * allowing the user to download and upload directly to GitHub.
 * Developed by Joel James Technology.
 */
export async function generateGitHubProjectZip(): Promise<Blob> {
  const zip = new JSZip();

  // Root files
  zip.file('package.json', JSON.stringify({
    name: "jxmd-encryption",
    private: true,
    version: "2.5.0",
    type: "module",
    description: "Enterprise JS & HTML Obfuscator by Joel James Technology",
    scripts: {
      "dev": "vite",
      "build": "vite build",
      "preview": "vite preview"
    },
    dependencies: {
      "@google/genai": "^2.4.0",
      "@vitejs/plugin-react": "^6.1.1",
      "lucide-react": "^0.546.0",
      "motion": "^12.23.24",
      "react": "^19.0.1",
      "react-dom": "^19.0.1",
      "jszip": "^3.10.1"
    },
    devDependencies: {
      "@tailwindcss/vite": "^4.3.3",
      "@types/react": "^19.3.0",
      "@types/react-dom": "^19.3.0",
      "tailwindcss": "^4.3.3",
      "typescript": "^7.0.2",
      "vite": "^8.3.0"
    }
  }, null, 2));

  zip.file('metadata.json', JSON.stringify({
    name: "JXMD Encryption",
    description: "Enterprise JS & HTML Obfuscator by Joel James Technology with batch ZIP download, custom prefix/suffix, and user accounts.",
    requestFramePermissions: [],
    majorCapabilities: ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
  }, null, 2));

  zip.file('index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JXMD Encryption — Advanced JS & HTML Obfuscator | Joel James Technology</title>
    <meta name="description" content="Enterprise-grade JavaScript & HTML obfuscation tool with custom prefix and suffix, batch ZIP downloads, variable mangling, and string encryption by Joel James Technology." />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);

  zip.file('vite.config.ts', `import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});`);

  zip.file('tsconfig.json', JSON.stringify({
    compilerOptions: {
      target: "ES2022",
      useDefineForClassFields: false,
      module: "ESNext",
      types: ["vite/client"],
      lib: ["ES2022", "DOM", "DOM.Iterable"],
      skipLibCheck: true,
      moduleResolution: "bundler",
      isolatedModules: true,
      moduleDetection: "force",
      allowJs: true,
      jsx: "react-jsx",
      paths: { "@/*": ["./src/*"] },
      noEmit: true
    },
    exclude: ["dist"]
  }, null, 2));

  zip.file('README.md', `# JXMD Encryption
### Enterprise JS & HTML Obfuscator
**Developed by Joel James Technology**

A high-performance, secure code protection suite featuring custom header/footer prefix and suffix injection, multi-file batch ZIP archiving, variable mangling, Base64 string encryption, dead code injection, and local account management.

## Deployment Instructions
1. Extract this archive.
2. Run \`npm install\`.
3. Run \`npm run dev\` to start local development on port 3000.
4. Deploy to Vercel, Netlify, or GitHub Pages using \`npm run build\`.
`);

  // src files
  const src = zip.folder('src');
  if (src) {
    src.file('main.tsx', `import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(getElementById('root')!).render(<App />);`);

    src.file('index.css', `@import "tailwindcss";`);
  }

  const content = await zip.generateAsync({ type: 'blob' });
  return content;
    }
