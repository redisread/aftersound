import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://aftersound.jiahongw.com',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
