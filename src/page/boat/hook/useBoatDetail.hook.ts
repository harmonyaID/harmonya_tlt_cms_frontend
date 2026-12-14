import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import { useParams } from 'react-router'
import { apiBoat } from '@/service/api/boatManage.api.ts'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import boatPath from '@/path/boat.path.ts'
import { detailPageByTemplate } from '@/service/api/contentManage.api.ts'
import { TEMPLATE_BOAT_TRANSFER } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'

const useBoatDetailHook = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const [path, setPath] = useState<string>()

    const { __detail, __isLoading } = useDataDetailHook({
        urlAPI: () => apiBoat.detail(id),
        isCallAPI: true,
        triggerBy: id,
        // isHideSidebar: true,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: boatPath,
            pathFromKey: 'boat-detail',
            search: restored.dataSearch,
        })

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_BOAT_TRANSFER).then((res) => {
            if (isSuccess(res)) {
                setPath(res.result?.seo?.slug)
            }
        })
    }

    const _handlePreview = async () => {
        const base = await getWebsiteUrl()

        const url = `${base}/${path}/boat-transfers/${__detail?.seo?.slug}`
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    useEffect(() => {
        if (!path) {
            _handleGetTemplate()
        }
    }, [])

    return {
        __id: id,
        __detail,
        __isLoading,
        __pageStateDataSearch: restored,

        // Change Page
        __handleToAdd,
        __handleToEdit,
        __handleToMain,
        __handlePreview: _handlePreview,
    }
}

export default useBoatDetailHook
