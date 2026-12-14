import { useParams } from 'react-router'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import propertyPath from '@/path/property.path.ts'
import propertyVariantPath from '@/path/propertyVariant.path.ts'
import { apiProperty } from '@/service/api/property.api.ts'
import { apiPropertyVariant } from '@/service/api/propertyVariant.api.ts'
import { detailPageByTemplate } from '@/service/api/contentManage.api.ts'
import { TEMPLATE_PROPERTY } from '@/config/pageTemplate.config.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { useEffect, useState } from 'react'
import { getWebsiteUrl } from '@/helper/websiteUrl.helper.ts'

const usePropertyDetail = () => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const [path, setPath] = useState<string>()

    const { __detail, __isLoading, __actionUpdate } = useDataDetailHook({
        urlAPI: () => apiProperty.detail(id),
        isCallAPI: true,
        triggerBy: id,
    })

    const { __handleToAdd, __handleToEdit, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: propertyPath,
            pathFromKey: 'property-detail',
            search: restored.dataSearch,
        })

    const _handleGetTemplate = () => {
        detailPageByTemplate(TEMPLATE_PROPERTY).then((res) => {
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
        __reloadPhotos: () =>
            apiProperty.detail(id).then((res) => {
                if (res?.result) {
                    __actionUpdate({ photos: res.result.photos || [] })
                }
            }),
        __pageStateDataSearch: restored,

        // Change Page
        __handleToAdd,
        __handleToEdit,
        __handleToMain,
        __handlePreview: _handlePreview,
    }
}

export default usePropertyDetail
