import { useRef, useState } from 'react'
import { useParams } from 'react-router'
import { initSEOFormConfig, mapSEOFormConfig } from '@/config/SEOForm.config.ts'
import {
    getDeleteAllFlag,
    getDeletedIds,
    pickIds,
} from '@/helper/deletedIds.helper.ts'
import useNestedFormHook from '@/hook/base/useNestedForm.hook.ts'
import useDetailFormRequestHook from '@/hook/useDetailFormRequest.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import boatPath from '@/path/boat.path.ts'
import experienceAreaPath from '@/path/experienceArea.path.ts'
import { apiBoat } from '@/service/api/boatManage.api.ts'
import { apiExperienceArea } from '@/service/api/contentManageSetting.api.ts'
import { isArray, isEmpty, isObject } from 'lodash'

const initForm = {
    experienceTypeId: '',
    name: '',
    description: '',
    additionalContent: '',
    featuredImage: '',
    deleteFeaturedImage: '',
    banner: '',
    deleteBanner: '',

    customInformations: [],
    propertyIds: [],
    mapImage: '',
    deleteMapImage: 0,
    blogIds: [],
    tagIds: [],
    experienceSection1Ids: [],
    experienceSection2Ids: [],
    experienceSection1TypeId: '',
    experienceSection2TypeId: '',

    seo: {
        ...initSEOFormConfig,
    },
}

const initMapForm = (passData) => ({
    experienceTypeId: passData?.type?.id || '',
    name: passData.name || '',
    description: passData?.description || '',
    additionalContent: passData?.additionalContent || '',
    featuredImage: '', //passData?.featuredImage || '',
    deleteFeaturedImage: passData?.deleteFeaturedImage || '',
    banner: '', //passData?.banner || '',
    deleteBanner: passData?.deleteBanner || '',

    mapImage: '',
    deleteMapImage: 0,
    customInformations: passData?.customInformations?.length
        ? passData.customInformations
        : [],
    propertyIds: passData?.properties?.length
        ? passData.properties.map((vm) => vm.id)
        : passData?.propertyIds || [],
    // ids from the saved objects when the response has no id list
    blogIds: passData?.blogIds?.length
        ? passData.blogIds
        : pickIds(passData?.blogs),
    tagIds: passData?.tags?.length
        ? passData.tags.map((vm) => vm.id)
        : passData?.tagIds || [],
    experienceSection1Ids: passData?.experienceSection1Ids?.length
        ? passData.experienceSection1Ids
        : pickIds(passData?.experienceSection1),
    experienceSection2Ids: passData?.experienceSection2Ids?.length
        ? passData.experienceSection2Ids
        : pickIds(passData?.experienceSection2),
    experienceSection1TypeId: '',
    experienceSection2TypeId: '',

    seo: { ...mapSEOFormConfig(passData?.seo || {}) },
})

const useExpAreaMainForm = ({ isEdit = false }: { isEdit?: boolean }) => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const { __handleSubmit, __handleCancel, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: experienceAreaPath,
            pathFromKey: restored.from,
        })

    // START MAIN FORM
    const [formRequest, setFormRequest] = useState(initForm)

    const [isLoading, setIsLoading] = useState(false)

    const [mapImage, setMapImage] = useState('')

    const [listProperties, setListProperties] = useState<any[]>([])

    const [listBlogs, setListBlogs] = useState<any[]>([])

    const [listTags, setListTags] = useState<any[]>([])

    const [listExperienceSection1, setListExperienceSection1] = useState<any[]>(
        [],
    )

    const [listExperienceSection2, setListExperienceSection2] = useState<any[]>(
        [],
    )

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // Data saved on the server when the edit form was opened, used to build
    // the "delete..." params on submit
    const refSaved = useRef<Record<string, any[]>>({
        tagIds: [],
        experienceSection1Ids: [],
        experienceSection2Ids: [],
        propertyIds: [],
        blogIds: [],
        customInformations: [],
    })

    const _handleRemoveMapImage = () => {
        nestedForm.setFormRequest((prevState) => ({
            ...prevState,
            mapImage: '',
            deleteMapImage: 1,
        }))
        setMapImage('')
    }
    // END MAIN FROM

    // START SEO
    const [seoThumbnail, setSetSEOThumbnail] = useState('')

    const _handleSEOThumbnailRemove = () => {
        setSetSEOThumbnail('')
        nestedForm.__handleChangeWithParent('thumbnail', '', 'seo')
    }
    // END SEO

    // Start Handle Custom Info
    const _handleCustomInfoAdd = () => {
        nestedForm._handleArrToggle(-1, 'customInformations', {
            name: '',
            customInformations: [
                {
                    name: '',
                    value: '',
                    order: 1,
                },
            ],
        })
    }

    const _handleCustomInfoRemove = (indexToRemove) => {
        setFormRequest((prev) => {
            const updated = prev.customInformations
                .filter((_, index) => index !== indexToRemove)
                .map((item, index) => ({
                    ...item,
                    order: index + 1,
                }))

            return {
                ...prev,
                customInformations: updated,
            }
        })
    }

    const _handleChangeCustomInfo = (index, group) => {
        setFormRequest((prev) => {
            const updated = [...prev.customInformations]

            updated[index] = group

            return {
                ...prev,
                customInformations: updated,
            }
        })
    }
    // End Handle Custom Info

    // SART Property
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
    // END Property

    // START Blog
    const _handleBlogChoose = (newBlog) => {
        if (formRequest.blogIds.length == 4) {
            return
        }

        if (!isEmpty(newBlog)) {
            const checkData = isArray(newBlog)
                ? newBlog[0]
                : isObject(newBlog)
                  ? newBlog
                  : {}

            nestedForm._handleArrAddMulti('blogIds', [checkData.id])

            // @ts-ignore
            setListBlogs((prevState) => [...prevState, ...newBlog])
        }
    }

    const _handleBlogRemove = (dataBlog) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.blogIds = newState.blogIds.filter(
                (id) => id !== dataBlog.id,
            )

            return newState
        })

        setListBlogs((prev) => prev.filter((blog) => blog.id !== dataBlog.id))
    }
    // END Blog

    // START Tag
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
    // END Tag

    // START Experience Section 1
    const _handleExp1Choose = (newExp) => {
        if (formRequest.experienceSection1Ids.length == 4) {
            return
        }

        if (!isEmpty(newExp)) {
            const checkData = isArray(newExp)
                ? newExp[0]
                : isObject(newExp)
                  ? newExp
                  : {}

            nestedForm._handleArrAddMulti('experienceSection1Ids', [
                checkData.id,
            ])

            // @ts-ignore
            setListExperienceSection1((prevState) => [...prevState, ...newExp])
        }
    }

    const _handleExp1Remove = (dataExp) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.experienceSection1Ids =
                newState.experienceSection1Ids.filter((id) => id !== dataExp.id)

            return newState
        })

        setListExperienceSection1((prev) =>
            prev.filter((vm) => vm.id !== dataExp.id),
        )
    }
    // END Experience Section 1

    // START Experience Section 2
    const _handleExp2Choose = (newExp) => {
        if (formRequest.experienceSection2Ids.length == 4) {
            return
        }

        if (!isEmpty(newExp)) {
            const checkData = isArray(newExp)
                ? newExp[0]
                : isObject(newExp)
                  ? newExp
                  : {}

            nestedForm._handleArrAddMulti('experienceSection2Ids', [
                checkData.id,
            ])

            // @ts-ignore
            setListExperienceSection2((prevState) => [...prevState, ...newExp])
        }
    }

    const _handleExp2Remove = (dataExp) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.experienceSection2Ids =
                newState.experienceSection2Ids.filter((id) => id !== dataExp.id)

            return newState
        })

        setListExperienceSection2((prev) =>
            prev.filter((vm) => vm.id !== dataExp.id),
        )
    }
    // END Experience Section 2

    // START BANNER
    const [previewFeaturedImage, setPreviewFeaturedImage] = useState('')

    const [previewBanner, setPreviewBanner] = useState('')

    const _handleBannerRemove = (name = '') => {
        setFormRequest((prevState) => {
            const newState = { ...prevState }
            newState[name] = ''

            if (name === 'featuredImage') {
                setPreviewFeaturedImage('')
                if (
                    isEdit &&
                    dataDetail?.__detailFormRequest.featuredImage ===
                        previewFeaturedImage
                ) {
                    // @ts-ignore
                    newState.deleteFeaturedImage = 1
                }
            }

            if (name === 'banner') {
                setPreviewBanner('')
                if (
                    isEdit &&
                    dataDetail?.__detailFormRequest.banner === previewBanner
                ) {
                    // @ts-ignore
                    newState.deleteBanner = 1
                }
            }

            return newState
        })
    }
    // END BANNER

    const dataDetail = useDetailFormRequestHook({
        urlAPI: () => apiExperienceArea.detail(id),
        formRequest,
        setFormRequest,
        isManualSetFormRequest: true,
        handleSetFormRequest: (res) => {
            if (isEdit) {
                const mappedForm = initMapForm(res)

                //@ts-ignore
                setFormRequest(mappedForm)

                refSaved.current = {
                    tagIds: pickIds(mappedForm.tagIds),
                    experienceSection1Ids: pickIds(
                        mappedForm.experienceSection1Ids,
                    ),
                    experienceSection2Ids: pickIds(
                        mappedForm.experienceSection2Ids,
                    ),
                    propertyIds: pickIds(mappedForm.propertyIds),
                    blogIds: pickIds(mappedForm.blogIds),
                    // a copy: the form list is changed in place when items
                    // are added / removed
                    customInformations: [
                        ...(mappedForm.customInformations || []),
                    ],
                }

                if (res.featuredImage) {
                    setPreviewFeaturedImage(res.featuredImage)
                }

                if (res.banner) {
                    setPreviewBanner(res.banner)
                }

                if (res?.seo?.thumbnail) {
                    setSetSEOThumbnail(res.seo.thumbnail)
                }

                if (res?.mapImage) {
                    setMapImage(res?.mapImage)
                }

                if (res?.properties) {
                    setListProperties(res.properties)
                }

                if (res?.blogs) {
                    setListBlogs(res.blogs)
                }

                if (res?.tags) {
                    setListTags(res.tags)
                }

                if (res?.experienceSection1) {
                    setListExperienceSection1(res.experienceSection1)
                    nestedForm._handleChange(
                        'experienceSection1TypeId',
                        res.experienceSection1[0]?.type?.id,
                    )
                }

                if (res?.experienceSection2) {
                    setListExperienceSection2(res.experienceSection2)
                    nestedForm._handleChange(
                        'experienceSection2TypeId',
                        res.experienceSection2[0]?.type?.id,
                    )
                }
            }
        },
        isAutoGet: isEdit,
    })

    const isLoadingDetail = isEdit
        ? dataDetail.__isLoadingDetailFormRequest
        : false

    // "delete..." params, only for edit: relations saved before that were
    // removed from the form
    const _handleDeleteParams = () => ({
        deleteTagIds: getDeletedIds(
            refSaved.current.tagIds,
            formRequest.tagIds,
        ),
        deleteExperienceSection1Ids: getDeletedIds(
            refSaved.current.experienceSection1Ids,
            formRequest.experienceSection1Ids,
        ),
        deleteExperienceSection2Ids: getDeletedIds(
            refSaved.current.experienceSection2Ids,
            formRequest.experienceSection2Ids,
        ),
        deletePropertyIds: getDeletedIds(
            refSaved.current.propertyIds,
            formRequest.propertyIds,
        ),
        deleteBlogIds: getDeletedIds(
            refSaved.current.blogIds,
            formRequest.blogIds,
        ),
        // 1 = all custom informations were cleared
        deleteCustomInformations: getDeleteAllFlag(
            refSaved.current.customInformations,
            formRequest.customInformations,
        ),
    })

    const _handleSubmit = () => {
        return __handleSubmit({
            apiCall: () =>
                isEdit
                    ? apiExperienceArea.updateWithData(id, {
                          ...formRequest,
                          ..._handleDeleteParams(),
                      })
                    : apiExperienceArea.addWithData(formRequest),
            setIsLoading,
            isDirectToDetail: false,
            callBack: () => {
                __handleToMain()
            },
        })
    }

    return {
        __formRequest: formRequest,
        __isLoading: isLoading,
        __pageStateDataSearch: restored,
        __isLoadingDetail: isLoadingDetail,
        __detailFormRequest: dataDetail.__detailFormRequest,
        __mapImage: mapImage,
        __removeMapImage: _handleRemoveMapImage,

        // Chang Form
        __setFormRequest: setFormRequest,
        ...nestedForm,

        // Banner
        __previewFeaturedImage: previewFeaturedImage,
        __setPreviewFeaturedImage: setPreviewFeaturedImage,
        __previewBanner: previewBanner,
        __setPreviewBanner: setPreviewBanner,
        __handleBannerRemove: _handleBannerRemove,

        // SEO
        __seoThumbnail: seoThumbnail,
        __setSetSEOThumbnail: setSetSEOThumbnail,
        __handleSEOThumbnailRemove: _handleSEOThumbnailRemove,

        __handleCustomInfoAdd: _handleCustomInfoAdd,
        __handleCustomInfoRemove: _handleCustomInfoRemove,
        __handleCustomInfoChange: _handleChangeCustomInfo,

        __listProperties: listProperties,
        __handlePropertyRemove: _handlePropertyRemove,
        __handlePropertyChoose: _handlePropertyChoose,

        __listBlogs: listBlogs,
        __listTags: listTags,
        __handleTagChoose: _handleTagChoose,
        __handleTagRemove: _handleTagRemove,
        __handleBlogRemove: _handleBlogRemove,
        __handleChooseBlog: _handleBlogChoose,

        __listExperienceSection1: listExperienceSection1,
        __handleExp1Remove: _handleExp1Remove,
        __handleExp1Choose: _handleExp1Choose,

        __listExperienceSection2: listExperienceSection2,
        __handleExp2Remove: _handleExp2Remove,
        __handleExp2Choose: _handleExp2Choose,

        // Submit / Cancel
        __handleSubmit: _handleSubmit,
        __handleCancel,
    }
}

export default useExpAreaMainForm
