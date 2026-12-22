import { useLayoutEffect } from 'react'
import { useStore } from 'zustand'
import { defaultConfigParam } from '@/store/_coreStore/_dataConfig.store.ts'
import {
    DefaultConfigCreatStoreType,
    DefaultConfigStoreType,
    StoreStateType,
} from '@/store/_coreStore/_store.type.ts'

const useHookFetchDataStore = (
    passConfig: DefaultConfigCreatStoreType = {},
) => {
    const config: DefaultConfigStoreType = {
        ...defaultConfigParam,
        ...passConfig,
    }

    const { __list, __isLoading, __handleGet, __handlePush } = useStore(
        passConfig.configUseStore,
        // configUseStore,
        (state: StoreStateType) => state,
    )

    const configList = () => {
        if (config.isFormatList) {
            return __list.map((vm) => ({
                value: vm[config.formatBy[0]],
                label: vm[config.formatBy[1]],
            }))
        }

        return __list
    }

    useLayoutEffect(() => {
        // Always ask the store: it loads when the list is empty or stale
        // (e.g. the data was changed on a setting page), and skips otherwise.
        if (!__isLoading && config.isRunByDefault) {
            __handleGet()
        }
    }, [])

    return {
        __list: configList(),
        __isLoading,
        __handleGetDataStore: __handleGet,
        __handlePushDataStore: __handlePush,
    }
}

export default useHookFetchDataStore
