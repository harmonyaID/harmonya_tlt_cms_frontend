import SelectOptionPagedChoose, {
    SelectOptionPagedChooseProps,
} from '@/common/dataForm/SelectOptionPagedChoose.tsx'
import PropertyCardPreview from '@/common/misc/PropertyCardPreview.tsx'
import { apiProperty } from '@/service/api/property.api.ts'

// Property select with server search & paged options, chosen properties
// shown as cards
const SelectOptionPropertyPaged = (props: SelectOptionPagedChooseProps) => (
    <SelectOptionPagedChoose
        id="select-property-paged"
        {...props}
        urlAPI={apiProperty.list}
        tokenCancel="tcPropertySelectPaged"
        title="Property"
        titlePlural="Properties"
        getLabel={(property) => property?.nickname || property?.name}
        renderItem={(property, remove, orderAction) => (
            <PropertyCardPreview
                property={property}
                actions={{ remove }}
                extraAction={orderAction}
            />
        )}
    />
)

export default SelectOptionPropertyPaged
