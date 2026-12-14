import { useParams } from 'react-router'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import {
    apiIslandGuide,
    detailPageByTemplate,
} from '@/service/api/contentManage.api.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import contentIslandGuidePath from '@/path/contentIslandGuide.path.ts'
import { TEMPLATE_ISLAND_GUIDE } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'
import { apiIslandGuideType } from '@/service/api/contentManageSetting.api.ts'

const useContentIslandGuideDetail = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const [path, setPath] = useState<string>()
    const [typeSlug, setTypeSlug] = useState<string>()

    const { __detail, __isLoading } = useDataDetailHook({
        urlAPI: () => apiIslandGuide.detail(id),
        isCallAPI: true,
        triggerBy: id,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: contentIslandGuidePath,
            pathFromKey: contentIslandGuidePath.detail(id),
            search: restored.dataSearch,
        })

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_ISLAND_GUIDE).then((res) => {
            if (isSuccess(res)) {
                setPath(res.result?.seo?.slug)
            }
        })
    }

    const _handleGetTypeSlug = (typeId: string | number) => {
        apiIslandGuideType.detail(typeId).then((res) => {
            if (isSuccess(res)) {
                setTypeSlug(res.result?.seo?.slug)
            }
        })
    }

    const _handlePreview = async () => {
        const base = await getWebsiteUrl()

        const url = `${base}/${path}/${typeSlug}/${__detail?.seo?.slug}`
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    useEffect(() => {
        if (!path) {
            _handleGetTemplate()
        }
    }, [])

    useEffect(() => {
        if (__detail?.type?.id) {
            _handleGetTypeSlug(__detail.type.id)
        }
    }, [__detail?.type?.id])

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

export default useContentIslandGuideDetail
