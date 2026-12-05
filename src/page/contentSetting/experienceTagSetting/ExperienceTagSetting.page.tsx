import { PageTitle } from '@/component/general/TitleGeneral.tsx'
import CardNavTab from '@/component/card/CardNavTab.tsx'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config.ts'
import TabExperienceTag from '@/page/contentSetting/experienceTagSetting/container/TabExperienceTag.tsx'

const ExperienceTagSettingPage = () => (
    <>
        <PageTitle title="Experience Tag" className="pb-4" />

        <CardNavTab
            tabs={[objectTab('Tag', 'tabTag')]}
            tabContents={[objectTabContent('', <TabExperienceTag />)]}
        />
    </>
)

export default ExperienceTagSettingPage
