export default function getPageTitle(pageTitle) {
  if (pageTitle) {
    return `${pageTitle} - ${'管理后台'}`
  }
  return `${'管理后台'}`
}
