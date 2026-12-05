import TabSimpleSettingCRUD from '@/common/dataFeature/tabSetting/TabSimpleSettingCRUD.tsx'
import {
    apiExperienceTag,
    getExperienceTagTrash,
    permanentDeleteExperienceTag,
    restoreExperienceTag,
} from '@/service/api/contentManageSetting.api.ts'
import { MDGeneralFormCRUD } from '@/config/modal.config.ts'

const TabExperienceTag = () => (
    <TabSimpleSettingCRUD
        title="Tag"
        apiTrash={{
            list: getExperienceTagTrash,
            delete: permanentDeleteExperienceTag,
            restore: restoreExperienceTag,
        }}
        apiCRUD={apiExperienceTag}
        idModal={MDGeneralFormCRUD + 'ExperienceTag'}
        placeholder="e.g Snorkeling"
    />
)

export default TabExperienceTag
