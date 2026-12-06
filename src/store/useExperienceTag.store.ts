import { createStoreWithAPI } from '@/store/_coreStore/_create.store.ts'
import useHookFetchDataStore from '@/store/_coreStore/_useHookFetchData.store.ts'
import { DefaultConfigCreatStoreType } from '@/store/_coreStore/_store.type.ts'
import { apiExperienceTag } from '@/service/api/contentManageSetting.api.ts'

const configUseStore = createStoreWithAPI(() => apiExperienceTag.list({ page: 0 }))

const useExperienceTagStore = (passConfig: DefaultConfigCreatStoreType = {}) => {
    return {
        ...useHookFetchDataStore({
            ...passConfig,
            configUseStore: configUseStore,
        }),
    }
}

export default useExperienceTagStore
