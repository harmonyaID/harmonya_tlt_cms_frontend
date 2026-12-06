import CardNavTab from '@/component/card/CardNavTab.tsx'
import { PageTitle } from '@/component/general/TitleGeneral.tsx'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config.ts'
import TabAmenities from '@/page/propertySetting/general/container/TabAmenities.tsx'
import TabAmenitiesCategory from '@/page/propertySetting/general/container/TabAmenitiesCategory.tsx'
import TabPropertyBedType from '@/page/propertySetting/general/container/TabPropertyBedType.tsx'
import TabPropertyRoomRoomType from '@/page/propertySetting/general/container/TabPropertyRoomType.tsx'
import TabPropertyFeature from '@/page/propertySetting/general/container/TabPropertyFeature.tsx'
import TabPropertyArea from '@/page/propertySetting/general/container/TabPropertyArea.tsx'
import TabPropertyTag from '@/page/propertySetting/general/container/TabPropertyTag.tsx'
import TabPropertyType from '@/page/propertySetting/general/container/TabPropertyType.tsx'

const PropertyGeneralSettingPage = () => {
    return (
        <>
            <PageTitle title="General Setting" className="pb-4" />

            <CardNavTab
                tabs={[
                    objectTab('Type', 'tabTypes'),
                    objectTab('Bed Type', 'tabBedTypes'),
                    objectTab('Room Type', 'tabRoomTypes'),
                    objectTab('Area', 'tabArea'),
                    objectTab('Tag', 'tabTag'),
                    objectTab('Amenities Category', 'tagAmenitiesCategory'),
                    objectTab('Amenities', 'tagAmenities'),
                    objectTab('Feature', 'tabFeature'),
                ]}
                tabContents={[
                    objectTabContent('', <TabPropertyType />),
                    objectTabContent('', <TabPropertyBedType />),
                    objectTabContent('', <TabPropertyRoomRoomType />),
                    objectTabContent('', <TabPropertyArea />),
                    objectTabContent('', <TabPropertyTag />),
                    objectTabContent('', <TabAmenitiesCategory />),
                    objectTabContent('', <TabAmenities />),
                    objectTabContent('', <TabPropertyFeature />),
                ]}
            />
        </>
    )
}

export default PropertyGeneralSettingPage
