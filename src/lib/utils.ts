/** biome-ignore-all lint/complexity/noStaticOnlyClass: <Intensional> */
import { type ClassValue, clsx } from 'clsx'
import type { PgSelect } from 'drizzle-orm/pg-core'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs))
}

export const dateToString = (val: Date | null | undefined) => {
  if (val === undefined || val === null) return undefined
  return val.toISOString()
}

export const ensureString = (val?: unknown): string | null => {
  if (val === undefined || val === null) return null
  return String(val)
}

export const toNumber = (val: number | string | undefined | null): number | undefined => {
  if (val === undefined || val === null) return undefined
  const n = Number(val)
  if (Number.isNaN(n)) throw new Error(`Invalid numeric value: ${val}`)
  return n
}

export const formatToTwoDecimals = (val: number | string | undefined | null) => {
  const validatedNumber = toNumber(val)
  return Number(validatedNumber).toFixed(2)
}

export const validateNonEmptyString = (field: string | undefined, name: string) => {
  if (!field || typeof field !== 'string' || field.trim().length === 0) {
    throw new Error(`${name} must be a non-empty string`)
  }
}

export const withPaginationQuery = <T extends PgSelect>(qb: T, page: number = 1, pageSize: number = 10) => {
  return qb.limit(pageSize).offset((page - 1) * pageSize)
}

/* ----------------------------- Create Response ---------------------------- */
export type SuccessResponse<TData> = {
  success: true
  data: TData
}
export type FailureResponse = {
  success: false
  message: string
}

export type ResponseType<TData> = SuccessResponse<TData> | FailureResponse

export class createResponse {
  static success<TData>(data: TData): SuccessResponse<TData> {
    return {
      success: true,
      data
    }
  }
  static failure(message: string): FailureResponse {
    return {
      success: false,
      message
    }
  }
}

/* -------------------------------- Try Catch ------------------------------- */
type SuccessResult<T> = [T, null]
type FailureResult<E = Error> = [null, E]

export type Result<T, E = Error> = SuccessResult<T> | FailureResult<E>

export const tryCatch = async <T, E = Error>(promise: Promise<T>): Promise<Result<T, E>> => {
  try {
    const data = await promise
    return [data, null]
  } catch (err) {
    return [null, err as E]
  }
}
