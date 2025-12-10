export const medicineQueryKeys = {
  base: () => ['medicines'],
  list: (search: string, page: number, limit: number) => [
    ...medicineQueryKeys.base(),
    'list',
    { search },
    { page },
    { limit }
  ],
  variantDetails: (variantId: string, medicineId: string) => [
    ...medicineQueryKeys.base(),
    { variantId },
    { medicineId }
  ]
}
