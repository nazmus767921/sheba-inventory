import conf from '~/conf'

const API_ENDPOINT = conf.apiEndpoint

export const medicinesEndpoints = {
  base: () => `${API_ENDPOINT}/medicines`,
  createMedicine: () => `${medicinesEndpoints.base()}/create`
}

export const inventoryEndpoints = {
  base: () => `${API_ENDPOINT}/inventory`
}
