import { useParams } from 'react-router'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import contentBlogPath from '@/path/contentBlog.path.ts'
import {
    apiBlogContent,
    detailPageByTemplate,
} from '@/service/api/contentManage.api.ts'
import { TEMPLATE_BLOG } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'
import {
    RESTORE_COUNT,
    RESTORE_COUNT_ADVANCE,
    RESTORE_IS_USE_SEARCH,
} from '@/config/advanceSearch.config.ts'

const useContentBlogDetail = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const { __detail, __isLoading } = useDataDetailHook({
        urlAPI: () => apiBlogContent.detail(id),
        isCallAPI: true,
        triggerBy: id,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain, __handleToDetail } =
        usePageFlowHandlerHook({
            basePath: contentBlogPath,
            pathFromKey: 'blog-detail',
            search: restored.dataSearch,
        })

    const [path, setPath] = useState<string>()

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_BLOG).then((res) => {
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

export default useContentBlogDetail
