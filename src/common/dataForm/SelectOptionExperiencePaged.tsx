import SelectOptionPagedChoose, {
    SelectOptionPagedChooseProps,
} from '@/common/dataForm/SelectOptionPagedChoose.tsx'
import ExperienceCardPreview from '@/common/misc/ExperienceCardPreview.tsx'
import { apiExperienceContent } from '@/service/api/contentManage.api.ts'

// Experience select with server search & paged options, chosen experiences
// shown as cards
const SelectOptionExperiencePaged = (props: SelectOptionPagedChooseProps) => (
    <SelectOptionPagedChoose
        id="select-experience-paged"
        {...props}
        urlAPI={apiExperienceContent.list}
        tokenCancel="tcExperienceSelectPaged"
        title="Experience"
        titlePlural="Experiences"
        getLabel={(experience) => experience?.name}
        renderItem={(experience, remove, orderAction) => (
            <ExperienceCardPreview
                experience={experience}
                actions={{ remove }}
                extraAction={orderAction}
            />
        )}
    />
)

export default SelectOptionExperiencePaged
