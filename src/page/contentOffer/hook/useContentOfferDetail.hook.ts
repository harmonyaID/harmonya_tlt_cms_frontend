import { useParams } from 'react-router'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import {
    apiOfferContent,
    detailPageByTemplate,
} from '@/service/api/contentManage.api.ts'
import contentOfferPath from '@/path/contentOffer.path.ts'
import { TEMPLATE_OFFER } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'

const useContentOfferDetail = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const { __detail, __isLoading } = useDataDetailHook({
        urlAPI: () => apiOfferContent.detail(id),
        isCallAPI: true,
        triggerBy: id,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain, __handleToDetail } =
        usePageFlowHandlerHook({
            basePath: contentOfferPath,
            pathFromKey: contentOfferPath.detail(id),
            search: restored.dataSearch,
        })

    const [path, setPath] = useState<string>()

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_OFFER).then((res) => {
            if (isSuccess(res)) {
                setPath(res.result?.seo?.slug)
            }
        })
    }

    const _handlePreview = async () => {
        const base = await getWebsiteUrl()

        const url = `${base}/${path}/${__detail?.seo?.slug}`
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
        __handleToDetail,
    }
}

export default useContentOfferDetail
