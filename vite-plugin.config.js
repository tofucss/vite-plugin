export default {
  build: {
    minify: true,
    target: 'es2018',
    outDir: 'plugin',
    lib: {
      entry: './src/plugin/index.js',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      output: { exports: 'named' },
      external: ['node:fs', 'node:url', 'node:path', 'fast-glob', '@rollup/pluginutils']
    }
  }
}
