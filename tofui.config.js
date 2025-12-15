export default {
  include: ['index.html', 'src/**/*.{js,jsx}'],
  exclude: ['**/node_modules/**/*', 'src/plugin/**/*', '**/dist/**/*'],
  utilities: {
    bg: 'background',
    text: 'color',
    p: (value) =>
      value && { rules: { padding: !isNaN(value) ? Number(value) * 0.25 + 'rem' : value } },
    rounded: (value) =>
      value && {
        rules: { borderRadius: !isNaN(value) ? Number(value) * 0.25 + 'rem' : value }
      },
    m: (value) =>
      value && { rules: { margin: !isNaN(value) ? Number(value) * 0.25 + 'rem' : value } }
  },
  plugins: [
    {
      name: 'functional',
      utility(ctx) {
        if (typeof ctx.utility === 'function') {
          return { ...ctx, ...ctx.utility(ctx.value) }
        }

        if (ctx.match[2].startsWith('[')) {
          return { ...ctx, utility: ctx.match[2].slice(1, -1).split(',') }
        }
      },
      regexp: ({ patterns }) => ({ patterns: { utility: '\\[[^\\]]+\\]+|' + patterns.utility } })
    }
  ],
  variants: {
    hover: '&:hover'
  },
  apply: {
    ':root': '[fontFamily]-inter',
    body: 'bg-black [color]-white'
  }
}
