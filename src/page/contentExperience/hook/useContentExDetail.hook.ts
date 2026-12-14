import { useParams } from 'react-router'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import {
    apiExperienceContent,
    detailPageByTemplate,
} from '@/service/api/contentManage.api.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import contentExperiencePath from '@/path/contentExperience.path.ts'
import { TEMPLATE_EXPERIENCE } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'
import {
    apiExperienceArea,
    apiExperienceType,
} from '@/service/api/contentManageSetting.api.ts'

const useContentExDetail = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const [path, setPath] = useState<string>()
    const [typeSlug, setTypeSlug] = useState<string>()
    const [areaSlug, setAreaSlug] = useState<string>()

    const { __detail, __isLoading } = useDataDetailHook({
        urlAPI: () => apiExperienceContent.detail(id),
        isCallAPI: true,
        triggerBy: id,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: contentExperiencePath,
            pathFromKey: 'experience-detail',
            search: restored.dataSearch,
        })

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_EXPERIENCE).then((res) => {
            if (isSuccess(res)) {
                setPath(res.result?.seo?.slug)
            }
        })
    }

    const _handleGetTypeSlug = () => {
        apiExperienceType.detail(__detail?.type?.id).then((res) => {
            if (isSuccess(res)) {
                setTypeSlug(res.result?.seo?.slug)
            }
        })
    }

    const _handleGetAreaSlug = () => {
        apiExperienceArea.detail(__detail?.area?.id).then((res) => {
            if (isSuccess(res)) {
                setAreaSlug(res.result?.seo?.slug)
            }
        })
    }

    const _handlePreview = async () => {
        const base = await getWebsiteUrl()

        const url = `${base}/${path}/${typeSlug}/${areaSlug}/${__detail?.seo?.slug}`
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    useEffect(() => {
        if (!path) {
            _handleGetTemplate()
        }

        if (!typeSlug) {
            _handleGetTypeSlug()
        }

        if (!areaSlug) {
            _handleGetAreaSlug()
        }
    }, [__detail])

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

export default useContentExDetail
