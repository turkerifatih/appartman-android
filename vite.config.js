import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  root: 'www',
  base: './',
  build: { outDir: '../dist', emptyOutDir: true, target: 'es2020' },
  plugins: [{
    name: 'appartman-build-switch',
    transformIndexHtml(html) {
      const includeTests = mode === 'test';
      const flag = `<script>window.APPartmanBuild={versionName:'2.0.6',versionCode:20600,includeTests:${includeTests}};</script>`;
      const hideTests = includeTests ? '' : '<style>.ap-test-entry{display:none!important}</style>';
      return html.replace('</head>', `${flag}${hideTests}</head>`);
    }
  }]
}));
