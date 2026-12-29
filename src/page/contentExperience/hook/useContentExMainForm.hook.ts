import { useRef, useState } from 'react'
import { useParams } from 'react-router'
import { isArray, isEmpty, isNumber, isObject } from 'lodash'
import { initSEOFormConfig, mapSEOFormConfig } from '@/config/SEOForm.config.ts'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context.tsx'
import { getDeletedIds, pickIds } from '@/helper/deletedIds.helper.ts'
import useNestedFormHook from '@/hook/base/useNestedForm.hook.ts'
import useDetailFormRequestHook from '@/hook/useDetailFormRequest.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import contentBlogPath from '@/path/contentBlog.path.ts'
import contentExperiencePath from '@/path/contentExperience.path.ts'
import { apiExperienceContent } from '@/service/api/contentManage.api.ts'

const defaultIsActive = 1

const initCatalogForm = (name, file) => ({ name, file })

const initMapForm = (passData) => {
    return {
        experienceTypeId: passData?.type?.id || '',
        experienceAreaId: passData?.area?.id || '',
        name: passData.name || '',
        openHours: passData.openHours || '',
        description: passData.description || '',
        additionalContent: passData.additionalContent || '',
        mapLocationUrl: passData.mapLocationUrl || '',
        // whatsapp & email are sent inside contactInfo (old data may still
        // have whatsapp on the root)
        contactInfo: {
            whatsapp:
                passData?.contactInfo?.whatsapp || passData.whatsapp || '',
            email: passData?.contactInfo?.email || passData.email || '',
        },
        instagram: passData.instagram || '',
        website: passData.website || '',
        isActive: passData?.isActive ? 1 : 0,
        showInquiry: passData?.showInquiry ? 1 : 0,
        thumbnail: '',
        mapImage: '',
        deleteMapImage: 0,
        photos: !isEmpty(passData.photos) ? passData.photos : [],
        deletePhotoIds: [],
        catalogs: !isEmpty(passData.catalogs) ? passData.catalogs : [],
        deleteCatalogIds: [],
        tagIds: [],
        seo: { ...mapSEOFormConfig(passData?.seo || {}) },
    }
}

const initForm = {
    experienceTypeId: '',
    experienceAreaId: '',
    name: '',
    openHours: '',
    description: '',
    additionalContent: '',
    mapLocationUrl: '',
    contactInfo: {
        whatsapp: '',
        email: '',
    },
    instagram: '',
    website: '',
    isActive: defaultIsActive,
    showInquiry: defaultIsActive,
    thumbnail: '',
    mapImage: '',
    deleteMapImage: 0,
    photos: [],
    catalogs: [],
    deletePhotoIds: [],
    deleteCatalogIds: [],
    tagIds: [],
    seo: {
        ...initSEOFormConfig,
    },
}

const useContentExMainFormHook = ({ isEdit = false }: { isEdit?: boolean }) => {
    const { id } = useParams()

    const { __profile } = useGlobalPrivateContext()

    const restored = useLocationStateHook()

    const { __handleSubmit, __handleCancel, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: contentExperiencePath,
            pathFromKey: restored.from,
        })

    const [previewThumbnail, setPreviewThumbnail] = useState('')

    const [previewMapImage, setPreviewMapImage] = useState('')

    const [seoThumbnail, setSetSEOThumbnail] = useState('')

    const [formRequest, setFormRequest] = useState({
        ...initForm,
        contactInfo: { ...initForm.contactInfo },
        author: __profile?.fullName || '',
    })

    const [isLoading, setIsLoading] = useState(false)

    const [listTags, setListTags] = useState<any[]>([])

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // Tag ids saved on the server when the edit form was opened, used to
    // build "deleteTagIds" on submit
    const refSavedTagIds = useRef<any[]>([])

    const _handleTagChoose = (newTag) => {
        if (!isEmpty(newTag)) {
            const checkData = isArray(newTag)
                ? newTag[0]
                : isObject(newTag)
                  ? newTag
                  : {}

            // @ts-ignore
            nestedForm._handleArrAddMulti('tagIds', [checkData.id])

            // @ts-ignore
            setListTags((prev) => [...prev, ...[].concat(newTag)])
        }
    }

    const _handleTagRemove = (dataTag) => {
        setFormRequest((prev) => ({
            ...prev,
            tagIds: prev.tagIds.filter((tagId) => tagId !== dataTag.id),
        }))

        setListTags((prev) => prev.filter((tag) => tag.id !== dataTag.id))
    }

    const _handleThumbnailRemove = () => {
        setPreviewThumbnail('')
        nestedForm.__handleChange('thumbnail', '')
    }

    const _handleMapImageRemove = () => {
        setPreviewMapImage('')
        setFormRequest((prev) => ({
            ...prev,
            mapImage: '',
            deleteMapImage: 1,
        }))
    }

    const _handleSEOThumbnailRemove = () => {
        setSetSEOThumbnail('')
        nestedForm.__handleChangeWithParent('thumbnail', '', 'seo')
    }

    const dataDetail = useDetailFormRequestHook({
        urlAPI: () => apiExperienceContent.detail(id),
        formRequest,
        setFormRequest,
        isManualSetFormRequest: true,
        handleSetFormRequest: (res) => {
            if (isEdit) {
                //@ts-ignore
                setFormRequest({
                    ...initMapForm(res),
                    tagIds: (res?.tags || []).map((vm) => vm.id),
                })

                refSavedTagIds.current = pickIds(res?.tags)

                if (res?.tags && res?.tags.length) {
                    setListTags(res.tags)
                }

                if (res?.thumbnail) {
                    setPreviewThumbnail(res.thumbnail)
                }

                if (res?.mapImage) {
                    setPreviewMapImage(res.mapImage)
                }

                if (res?.seo?.thumbnail) {
                    setSetSEOThumbnail(res.seo.thumbnail)
                }
            }
        },
        isAutoGet: isEdit,
    })

    const isLoadingDetail = isEdit
        ? dataDetail.__isLoadingDetailFormRequest
        : false

    const _handlePrepareData = (): any => {
        const updated: any = { ...formRequest }

        updated.photos = updated.photos
            .filter((vm) => !('id' in vm))
            .map((vm) => vm.file)
        updated.catalogs = updated.catalogs.filter((vm) => !('id' in vm))

        if (isEdit) {
            // tags saved before that were removed from the form
            updated.deleteTagIds = getDeletedIds(
                refSavedTagIds.current,
                formRequest.tagIds,
            )
        }

        return updated
    }

    const _handleSubmit = () => {
        const form = _handlePrepareData()

        return __handleSubmit({
            apiCall: () =>
                isEdit
                    ? apiExperienceContent.updateWithData(id, form)
                    : apiExperienceContent.addWithData(form),
            setIsLoading,
            isDirectToDetail: true,
        })
    }

    return {
        __formRequest: formRequest,
        __setFormRequest: setFormRequest,
        __isLoading: isLoading,
        __isLoadingDetail: isLoadingDetail,
        __pageStateDataSearch: restored,
        __handleChange: nestedForm._handleChange,
        __handleChangeArr: nestedForm.__handleArrChange,
        __handleArrAddMulti: nestedForm._handleArrAddMulti,
        __handleChangeWithParent: nestedForm._handleChangeWithParent,
        __handleArrChange: nestedForm._handleArrChange,

        // Tags
        __listTags: listTags,
        __handleTagChoose: _handleTagChoose,
        __handleTagRemove: _handleTagRemove,

        // Thumbnail
        __previewThumbnail: previewThumbnail,
        __setPreviewThumbnail: setPreviewThumbnail,
        __handleThumbnailRemove: _handleThumbnailRemove,

        // Map Image
        __previewMapImage: previewMapImage,
        __setPreviewMapImage: setPreviewMapImage,
        __handleMapImageRemove: _handleMapImageRemove,

        // SEO
        __seoThumbnail: seoThumbnail,
        __setSetSEOThumbnail: setSetSEOThumbnail,
        __handleSEOThumbnailRemove: _handleSEOThumbnailRemove,

        // Submit / Cancel
        __handleSubmit: _handleSubmit,
        __handleCancel,
    }
}

export default useContentExMainFormHook
