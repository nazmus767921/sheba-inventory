import type { VariantsWithSuppliers } from '@/types/backend'

export const variantsWithStocksResponseData: {
  total: number
  rows: VariantsWithSuppliers[]
} = {
  total: 3,
  rows: [
    {
      id: 'c8yucdxfbsmwafyg6yzr3iv5',
      name: 'Nux Vomica 300C',
      potency: '300C',
      description: null,
      isActive: true,
      createdAt: '2025-11-14T13:24:02.557Z',
      updatedAt: '2025-11-14T13:24:02.557Z',
      medicineId: 'coou0vdylku1kjeifwy2jv17',
      lowStock: true,
      stockBySupplier: [
        {
          supplierId: 'y8iksifbw2gpzssgx0fzhyew',
          supplierName: 'Deeplaid',
          supplierCode: 'DP',
          supplierCountry: 'Bangladesh',
          totalBottles: 24,
          totalVolumeMl: 720,
          remainingMl: 0,
          expiry: '2025-11-19',
          bottleId: 'ck60t0kzs4okddw2fnmpwg8e'
        },
        {
          supplierId: 'muleu44orie31pjao4ihxvfb',
          supplierName: 'Kent Homoeopathic Pharmacy',
          supplierCode: 'KENT',
          supplierCountry: 'Pakistan',
          totalBottles: 12,
          totalVolumeMl: 360,
          remainingMl: 220,
          expiry: null,
          bottleId: 'oft2nfhzv9oj90y2oslvcur6'
        }
      ]
    },
    {
      id: 'dkd5l8jup9v2htqmbuyvoqay',
      name: 'Nux Vomica 30C',
      potency: '30C',
      description: null,
      isActive: true,
      createdAt: '2025-11-14T13:24:02.398Z',
      updatedAt: '2025-11-14T13:24:02.398Z',
      medicineId: 'coou0vdylku1kjeifwy2jv17',
      lowStock: false,

      stockBySupplier: [
        {
          supplierId: 'muleu44orie31pjao4ihxvfb',
          supplierName: 'Kent Homoeopathic Pharmacy',
          supplierCode: 'KENT',
          supplierCountry: 'Pakistan',
          totalBottles: 2,
          totalVolumeMl: 900,
          remainingMl: 20,
          expiry: '2026-01-07',
          bottleId: 'feiz33e4oua84t6hjwfpc7jg'
        }
      ]
    },
    {
      id: 'mz2tak825hhj2cbjbcb6q7tv',
      name: 'Arnica Mont 200C',
      potency: '200C',
      description: null,
      isActive: true,
      createdAt: '2025-11-18T13:05:06.668Z',
      updatedAt: '2025-11-18T13:05:06.668Z',
      medicineId: 'lvfqnnhb2f00xnrirq2r3xuh',
      lowStock: false,
      stockBySupplier: [
        {
          supplierId: 'muleu44orie31pjao4ihxvfb',
          supplierName: 'Kent Homoeopathic Pharmacy',
          supplierCode: 'KENT',
          supplierCountry: 'Pakistan',
          totalBottles: 2,
          totalVolumeMl: 900,
          remainingMl: 40,
          expiry: null,
          bottleId: 'z9tyzy50qpoeb64k99ug3ilq'
        }
      ]
    }
  ]
} // NOTE: FOR TESTING PURPOSE - REMOVE IN PROD.
