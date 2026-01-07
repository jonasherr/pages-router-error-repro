module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'nl'],
  },
  localePath:
    typeof window === 'undefined'
      ? require('path').resolve('./public/locales')
      : '',
  reloadOnPrerender: process.env.NODE_ENV === 'development',
}
