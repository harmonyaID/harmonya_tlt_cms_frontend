import TabSimpleSettingCRUD from '@/common/dataFeature/tabSetting/TabSimpleSettingCRUD.tsx'
import { MDGeneralFormCRUD } from '@/config/modal.config.ts'
import {
    apiPropertyArea,
    getPropertyAreaTrash,
    permanentDeletePropertyArea,
    restorePropertyArea,
} from '@/service/api/propertySettingGeneral.api.ts'

const TabPropertyArea = () => (
    <TabSimpleSettingCRUD
        title="Area g"
        apiCRUD={apiPropertyArea}
        apiTrash={{
            list: getPropertyAreaTrash,
            delete: permanentDeletePropertyArea,
            restore: restorePropertyArea,
        }}
        idModal={MDGeneralFormCRUD + 'PropertyArea'}
        placeholder="e.g Seminyak"
    />
)

export default TabPropertyArea
