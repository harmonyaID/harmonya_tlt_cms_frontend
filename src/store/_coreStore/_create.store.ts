import { createStore } from 'zustand/vanilla'
import { isSuccess } from '@/helper/base/condition.helper'
import { ResDataType, StoreStateType } from '@/store/_coreStore/_store.type.ts'

// A list fetched longer ago than this is loaded again the next time a
// component that uses the store is mounted, so options follow the latest
// setting data without a page refresh. Mounts inside this window (many selects
// of the same store on one form) share one request.
const STALE_TIME = 3000

type UrlAPIFunction = (search: any) => Promise<ResDataType>

export const createStoreWithAPI = (
    urlAPI: UrlAPIFunction = () => Promise.resolve({}),
    parameterByList: string = '',
) =>
    createStore<StoreStateType>((set, get) => ({
        __list: [],
        __listOption: [],
        __isLoading: false,
        __isReload: false,
        __pagination: {},
        __search: {},
        __lastFetchAt: 0,

        // Reduce / Handle
        __handleGet: () => {
            const {
                __isLoading,
                __list = [],
                __isReload,
                __search,
                __lastFetchAt = 0,
            } = get()

            const isStale = Date.now() - __lastFetchAt > STALE_TIME

            if (
                (!__isLoading && (__list.length < 1 || isStale)) ||
                __isReload
            ) {
                // The current list stays in place while the new one is loading
                set((state) => ({
                    ...state,
                    __isLoading: true,
                    __isReload: false,
                    __lastFetchAt: Date.now(),
                }))

                urlAPI(__search).then((resData) => {
                    // A failed reload keeps the list that is already shown
                    let newDataList = get().__list || []
                    let newPagination = get().__pagination || {}

                    if (isSuccess(resData)) {
                        newDataList = parameterByList
                            ? resData.result[parameterByList]
                            : resData.result || []

                        newPagination = resData?.pagination
                            ? resData.pagination
                            : {}
                    }

                    set((state) => ({
                        ...state,
                        __isLoading: false,
                        __list: newDataList,
                        __pagination: newPagination,
                    }))
                })
            }
        },

        __handleReload: (search = {}) => {
            const { __handleGet } = get()

            set((state) => ({
                ...state,
                __isLoading: true,
                __isReload: true,
                __search: search,
            }))
            __handleGet()
        },

        __handleUpdate: (newData: any, index: number) => {},

        // Push single data baru ke __list (paling depan / belakang, tinggal pilih)
        __handlePush: (newData: any, toTop: boolean = true) => {
            set((state) => ({
                ...state,
                __list: toTop
                    ? [newData, ...state.__list]
                    : [...state.__list, newData],
            }))
        },
    }))
