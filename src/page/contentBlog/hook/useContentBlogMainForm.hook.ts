import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { isArray, isEmpty, isObject } from 'lodash'
import { initSEOFormConfig, mapSEOFormConfig } from '@/config/SEOForm.config.ts'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context.tsx'
import { textSlug } from '@/helper/convertText.helper.ts'
import { getDeletedIds, pickIds } from '@/helper/deletedIds.helper.ts'
import { formatDatePublish } from '@/helper/formatDate.helper.ts'
import useNestedFormHook from '@/hook/base/useNestedForm.hook.ts'
import useDetailFormRequestHook from '@/hook/useDetailFormRequest.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import contentBlogPath from '@/path/contentBlog.path.ts'
import useBlogAffiliateStore from '@/store/useBlogAffiliate.store.ts'
import { apiBlogContent } from '@/service/api/contentManage.api.ts'

const defaultActive = '1'

const initForm = {
    categoryIds: [],
    propertyIds: [],
    title: '',
    slug: '',
    excerpt: '',
    content: '', // text editor
    additionalContent: '',
    author: '',
    publishedAt: formatDatePublish() || '',
    isActive: defaultActive,
    tagIds: [],
    thumbnail: '',
    affiliateIds: [],
    visibility: defaultActive,
    seo: {
        ...initSEOFormConfig,
    },
}

const initMapForm = (passData) => ({
    categoryIds: [],
    title: passData?.title || '',
    slug: passData?.slug || '',
    excerpt: passData?.excerpt || '',
    content: passData?.content || '', // text editor
    additionalContent: passData?.additionalContent || '',
    author: passData?.author || '',
    publishedAt: formatDatePublish() || '',
    isActive: passData?.isActive ? defaultActive : '0',
    tagIds: [],
    thumbnail: '',
    propertyIds: [],
    affiliateIds: [],
    visibility: passData?.visibility ? defaultActive : '0',
    seo: { ...mapSEOFormConfig(passData?.seo || {}) },
})

const useContentBlogMainForm = ({ isEdit = false }: { isEdit?: boolean }) => {
    const { id } = useParams()

    const { __profile } = useGlobalPrivateContext()

    const restored = useLocationStateHook()

    const { __handleSubmit, __handleCancel, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: contentBlogPath,
            pathFromKey: restored.from,
        })

    const [previewThumbnail, setPreviewThumbnail] = useState('')

    const [seoThumbnail, setSetSEOThumbnail] = useState('')

    const [formRequest, setFormRequest] = useState({
        ...initForm,
        author: __profile?.fullName || '',
    })

    const [isLoading, setIsLoading] = useState(false)

    const [listProperties, setListProperties] = useState<any[]>([])
    const [listTags, setlistTags] = useState<any[]>([])
    const [listCategories, setlistCategories] = useState<any[]>([])
    const [listAffiliates, setListAffiliates] = useState<any[]>([])

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // Ids saved on the server when the edit form was opened, used to build
    // the "delete...Ids" params on submit
    const refSaved = useRef<Record<string, any[]>>({
        categoryIds: [],
        tagIds: [],
        propertyIds: [],
        affiliateIds: [],
    })

    const _handleChangeTitle = (value) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.title = value
            newState.slug = textSlug(value)

            return newState
        })
    }

    const _handleTagChoose = (newTag) => {
        if (!isEmpty(newTag)) {
            const checkData = isArray(newTag)
                ? newTag[0]
                : isObject(newTag)
                  ? newTag
                  : {}

            nestedForm._handleArrAddMulti('tagIds', [checkData.id])

            // @ts-ignore
            setlistTags((prevState) => [...prevState, ...newTag])
        }
    }

    const _handleTagRemove = (dataTag) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.tagIds = newState.tagIds.filter(
                (tagId) => tagId !== dataTag.id,
            )

            return newState
        })

        setlistTags((prev) => prev.filter((tag) => tag.id !== dataTag.id))
    }

    const _handleThumbnailRemove = () => {
        setPreviewThumbnail('')
        nestedForm.__handleChange('thumbnail', '')
        // if (isEdit) {
        //     nestedForm.__handleChange('deleteThumbnail', '')
        // }
    }

    const _handlePropertyRemove = (dataProperty) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.propertyIds = newState.propertyIds.filter(
                (id) => id !== dataProperty.id,
            )

            return newState
        })

        setListProperties((prev) =>
            prev.filter((property) => property.id !== dataProperty.id),
        )
    }

    const _handlePropertyChoose = (newProperty) => {
        if (formRequest.propertyIds.length == 9) {
            return
        }

        if (!isEmpty(newProperty)) {
            const checkData = isArray(newProperty)
                ? newProperty[0]
                : isObject(newProperty)
                  ? newProperty
                  : {}

            nestedForm._handleArrAddMulti('propertyIds', [checkData.id])

            // @ts-ignore
            setListProperties((prevState) => [...prevState, ...newProperty])
        }
    }

    const _handleCategoryRemove = (dataCategory) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.categoryIds = newState.categoryIds.filter(
                (id) => id !== dataCategory.id,
            )

            return newState
        })

        setlistCategories((prev) =>
            prev.filter((cat) => cat.id !== dataCategory.id),
        )
    }

    const _handleCategoryChoose = (newCategory) => {
        if (formRequest.categoryIds.length == 9) {
            return
        }

        if (!isEmpty(newCategory)) {
            const checkData = isArray(newCategory)
                ? newCategory[0]
                : isObject(newCategory)
                  ? newCategory
                  : {}

            nestedForm._handleArrAddMulti('categoryIds', [checkData.id])

            // @ts-ignore
            setlistCategories((prevState) => [...prevState, ...newCategory])
        }
    }

    // Auto-select affiliates that apply to all blogs (create & edit)
    const { __list: allAffiliates } = useBlogAffiliateStore({
        isFormatList: false,
    })

    useEffect(() => {
        const applied = allAffiliates.filter((vm) => vm.isAppliedToAll)
        const missing = applied.filter(
            (vm) => !formRequest.affiliateIds.includes(vm.id),
        )

        if (!isEmpty(missing)) {
            setFormRequest((prev) => ({
                ...prev,
                affiliateIds: [
                    ...prev.affiliateIds,
                    ...missing.map((vm) => vm.id),
                ],
            }))
        }

        setListAffiliates((prev) => {
            const merged = prev.map(
                (vm) => applied.find((a) => a.id === vm.id) || vm,
            )
            const toAdd = applied.filter(
                (a) => !prev.some((vm) => vm.id === a.id),
            )

            return toAdd.length ? [...toAdd, ...merged] : merged
        })
    }, [allAffiliates, formRequest.affiliateIds])

    const _handleAffiliateChoose = (newAffiliate) => {
        if (!isEmpty(newAffiliate)) {
            const checkData = isArray(newAffiliate)
                ? newAffiliate[0]
                : isObject(newAffiliate)
                  ? newAffiliate
                  : {}

            nestedForm._handleArrAddMulti('affiliateIds', [checkData.id])

            // @ts-ignore
            setListAffiliates((prev) => [...prev, ...newAffiliate])
        }
    }

    const _handleAffiliateRemove = (dataAffiliate) => {
        // affiliates applied to all blogs cannot be removed
        if (dataAffiliate?.isAppliedToAll) return

        setFormRequest((prev) => ({
            ...prev,
            affiliateIds: prev.affiliateIds.filter(
                (id) => id !== dataAffiliate.id,
            ),
        }))

        setListAffiliates((prev) =>
            prev.filter((aff) => aff.id !== dataAffiliate.id),
        )
    }

    const _handleSEOThumbnailRemove = () => {
        setSetSEOThumbnail('')
        nestedForm.__handleChangeWithParent('thumbnail', '', 'seo')
    }

    const dataDetail = useDetailFormRequestHook({
        urlAPI: () => apiBlogContent.detail(id),
        formRequest,
        setFormRequest,
        isManualSetFormRequest: true,
        handleSetFormRequest: (res) => {
            if (isEdit) {
                //@ts-ignore
                setFormRequest({
                    ...initMapForm(res),
                    tagIds: res.tags.map((vm) => vm.id),
                    categoryIds: res.categories.map((v) => v.id),
                    propertyIds: res.properties.map((v) => v.id),
                    affiliateIds: (res.affiliates || []).map((v) => v.id),
                    author: res.author || __profile?.fullName || '',
                })

                refSaved.current = {
                    categoryIds: pickIds(res?.categories),
                    tagIds: pickIds(res?.tags),
                    propertyIds: pickIds(res?.properties),
                    affiliateIds: pickIds(res?.affiliates),
                }

                if (res?.tags && res?.tags.length) {
                    setlistTags(res?.tags)
                }

                if (res?.properties && res?.properties.length) {
                    setListProperties(res?.properties)
                }

                if (res?.categories && res?.categories.length) {
                    setlistCategories(res?.categories)
                }

                if (res?.thumbnail) {
                    setPreviewThumbnail(res.thumbnail)
                }

                if (res?.affiliates?.length) {
                    setListAffiliates(res.affiliates)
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

    const _withClearedLists = (data) => {
        const payload = { ...data }

        ;['propertyIds', 'tagIds', 'categoryIds', 'affiliateIds'].forEach(
            (key) => {
                if (isArray(payload[key]) && payload[key].length === 0) {
                    payload[key] = ''
                }
            },
        )

        return payload
    }

    // relations saved before that were removed from the form (edit only)
    const _handleDeleteParams = () => ({
        deleteCategoryIds: getDeletedIds(
            refSaved.current.categoryIds,
            formRequest.categoryIds,
        ),
        deleteTagIds: getDeletedIds(
            refSaved.current.tagIds,
            formRequest.tagIds,
        ),
        deletePropertyIds: getDeletedIds(
            refSaved.current.propertyIds,
            formRequest.propertyIds,
        ),
        deleteAffiliateIds: getDeletedIds(
            refSaved.current.affiliateIds,
            formRequest.affiliateIds,
        ),
    })

    const _handleSubmit = () => {
        return __handleSubmit({
            apiCall: () =>
                isEdit
                    ? apiBlogContent.updateWithData(id, {
                          ..._withClearedLists(formRequest),
                          ..._handleDeleteParams(),
                      })
                    : apiBlogContent.addWithData(formRequest),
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
        __handleChangeTitle: _handleChangeTitle,

        __listProperties: listProperties,
        __handlePropertyRemove: _handlePropertyRemove,
        __handlePropertyChoose: _handlePropertyChoose,

        __handleTagChoose: _handleTagChoose,
        __handleTagRemove: _handleTagRemove,

        __listTags: listTags,
        __setListTags: setlistTags,

        __listCategories: listCategories,
        __setListCategories: setlistCategories,
        __handleCategoryChoose: _handleCategoryChoose,
        __handleCategoryRemove: _handleCategoryRemove,

        __previewThumbnail: previewThumbnail,
        __setPreviewThumbnail: setPreviewThumbnail,
        __handleThumbnailRemove: _handleThumbnailRemove,

        __listAffiliates: listAffiliates,
        __handleAffiliateChoose: _handleAffiliateChoose,
        __handleAffiliateRemove: _handleAffiliateRemove,

        // SEO
        __seoThumbnail: seoThumbnail,
        __setSetSEOThumbnail: setSetSEOThumbnail,
        __handleSEOThumbnailRemove: _handleSEOThumbnailRemove,

        // Submit / Cancel
        __handleSubmit: _handleSubmit,
        __handleCancel,
    }
}

export default useContentBlogMainForm
