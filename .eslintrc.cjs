module.exports = {
  root: true,
  extends: ['@nuxt/eslint-config'],
  rules: {
    // Permitir o uso de window no código client-side
    'no-restricted-globals': ['error', { name: 'event', message: 'Use local parameter instead.' }],
    // Desabilitar aviso sobre forEach
    'unicorn/no-array-for-each': 'off',
    // Nuxt auto-importa composables
    'no-undef': 'off'
  }
}
