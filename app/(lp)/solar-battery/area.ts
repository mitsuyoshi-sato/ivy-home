export type AreaSearchParams = Promise<{ area?: string | string[] }>

export const areaShikoku = 'shikoku'

export const getLpHref = (isShikoku: boolean, path = '/solar-battery') => {
  return isShikoku ? `${path}?area=${areaShikoku}` : path
}
