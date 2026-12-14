import { LS_WEBSITE_URL } from '@/config/localStrorage.config.ts'
import {
    clearLocalStorage,
    getLocalStorage,
    setLocalStorage,
} from '@/helper/base/localStorage.helper.ts'
import { _shapeMethodGet } from '@/service/api/_coreAPI/_config.api.ts'
import { SrvWebConfig } from '@/service/api/_systemManagement.endPoint.ts'

let pendingRequest: Promise<string> | null = null

/** Read the cached websiteUrl synchronously ('' when not cached yet). */
export const getWebsiteUrlFromLS = (): string =>
    getLocalStorage(LS_WEBSITE_URL) || ''

/** Store websiteUrl in localStorage (empty value clears it). */
export const setWebsiteUrlToLS = (websiteUrl?: string | null) => {
    if (websiteUrl) {
        setLocalStorage(LS_WEBSITE_URL, websiteUrl)
    } else {
        clearLocalStorage(LS_WEBSITE_URL)
    }
}

/** Fetch webConfig from the API and cache its websiteUrl. */
export const refetchWebsiteUrl = (): Promise<string> => {
    if (pendingRequest) return pendingRequest

    // No cancel token: sharing 'tcSrvWebConfig' would cancel other webConfig requests.
    pendingRequest = _shapeMethodGet(SrvWebConfig, '', false)
        .then((resData: any) => {
            const websiteUrl: string = resData?.result?.websiteUrl || ''
            setWebsiteUrlToLS(websiteUrl)
            return websiteUrl
        })
        .catch(() => '')
        .finally(() => {
            pendingRequest = null
        })

    return pendingRequest
}

/** Get websiteUrl from localStorage, refetching from webConfig when empty. */
export const getWebsiteUrl = async (): Promise<string> => {
    const cached = getWebsiteUrlFromLS()
    if (cached) return cached

    return refetchWebsiteUrl()
}
