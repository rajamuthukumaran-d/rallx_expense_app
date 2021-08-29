import { logError } from './commonFunctions'

export type Options<T = any> = {
  onCallback?: (res: T) => any
  onSuccess?: (res: T) => any
  onFail?: (err: any) => any
  setLoading?: any
}

export type GenPromise<T = any> = (
  repo: () => Promise<any>,
  options?: Options<T>,
) => Promise<any>

export const genPromise: GenPromise = async (repo, options) => {
  const { onSuccess, onFail, onCallback, setLoading } = options || {}

  try {
    if (setLoading) setLoading(true)
    const res = await repo()

    if (onCallback) onCallback(res)
    if (onSuccess) onSuccess(res)
    if (setLoading) setLoading(false)

    return res
  } catch (err) {
    logError(err)

    if (onCallback) onCallback(err)
    if (onFail) onFail(err)
    if (setLoading) setLoading(false)

    return err
  }
}
