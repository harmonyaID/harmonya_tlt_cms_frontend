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
import { apiBoat } from '@/service/api/boatManage.api.ts'
import { getMimeType } from '@/helper/fileUpload.helper.ts'

const defaultActive = '1'

const formCustomInformation = (name, value, order) => ({ name, value, order })

const initForm = {
    name: '',
    boatComponentTypeId: '',
    description: '',
    additionalContent: '',
    isActive: defaultActive,
    priceFiles: [],
    promoPhotos: [],
    photos: [],
    customInformations: [],
    promoLabel: '',
    mapImage: '',
    deleteMapImage: 0,
    featuredImage: '',
    deleteFeaturedImage: 0,
    schedule: [],
    seo: {
        ...initSEOFormConfig,
    },
}

const initMapForm = (passData) => ({
    name: passData?.name || '',
    boatComponentTypeId: passData?.boatComponentType?.id || '',
    description: passData.description || '',
    additionalContent: passData.additionalContent || '',
    customInformations: passData?.customInformations?.length
        ? passData.customInformations
        : [],
    isActive: passData.isActive ? defaultActive : '0',

    mapImage: '',
    deleteMapImage: 0,
    featuredImage: '',
    deleteFeaturedImage: 0,

    priceFiles: [],
    deletePriceFileIds: [],

    photos: [],
    deletePhotoIds: [],

    promoPhotos: [],
    deletePromoPhotoIds: [],

    promoLabel: passData?.promoLabel || '',

    schedule: passData?.schedule?.length ? passData.schedule : [],

    seo: { ...mapSEOFormConfig(passData?.seo || {}) },
})

const useBoatMainFormHook = ({ isEdit = false }: { isEdit?: boolean }) => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const { __handleSubmit, __handleCancel, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: boatPath,
            pathFromKey: restored.from,
        })

    // START SEO
    const [seoThumbnail, setSetSEOThumbnail] = useState('')

    const _handleSEOThumbnailRemove = () => {
        setSetSEOThumbnail('')
        nestedForm.__handleChangeWithParent('thumbnail', '', 'seo')
    }
    // END SEO

    const [formRequest, setFormRequest] = useState({ ...initForm })

    const [isLoading, setIsLoading] = useState(false)

    const [lisPreviousPhotos, setLisPreviousPhotos] = useState([])

    const [lisPreviousPhotosPromotion, setLisPreviousPhotosPromotion] =
        useState([])

    const [mapImage, setMapImage] = useState('')

    const [featuredImage, setFeaturedImage] = useState('')

    const [listPreviousPriceFiles, setListPreviousPriceFiles] = useState([])

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // Data saved on the server when the edit form was opened, used to build
    // the "delete..." params on submit
    const refSaved = useRef<{ customInformations: any[]; schedule: any[] }>({
        customInformations: [],
        schedule: [],
    })

    const dataDetail = useDetailFormRequestHook({
        urlAPI: () => apiBoat.detail(id),
        formRequest,
        setFormRequest,
        isManualSetFormRequest: true,
        handleSetFormRequest: (res) => {
            if (isEdit) {
                //@ts-ignore
                setFormRequest(initMapForm(res))

                refSaved.current = {
                    customInformations: pickIds(res?.customInformations),
                    // a copy: the form list is changed in place when items
                    // are added / removed
                    schedule: res?.schedule?.length ? [...res.schedule] : [],
                }

                if (res?.photos?.length > 0) {
                    setLisPreviousPhotos(
                        res.photos.map((photo) => ({
                            ...photo,
                            isDeleted: false,
                        })),
                    )
                }

                if (res?.promoPhotos?.length > 0) {
                    setLisPreviousPhotosPromotion(
                        res.promoPhotos.map((promo) => ({
                            ...promo,
                            isDeleted: false,
                        })),
                    )
                }

                if (res?.priceFiles?.length > 0) {
                    setListPreviousPriceFiles(
                        res.priceFiles.map((file) => ({
                            ...file,
                            isDeleted: false,
                            type: getMimeType(file.file),
                        })),
                    )
                }

                if (res?.mapImage) {
                    setMapImage(res?.mapImage)
                }

                if (res?.featuredImage) {
                    setFeaturedImage(res?.featuredImage)
                }
            }
        },
        isAutoGet: isEdit,
    })

    const isLoadingDetail = isEdit
        ? dataDetail.__isLoadingDetailFormRequest
        : false

    const _handleToggleDeletePrevPhotos = (passId: string | number) => {
        setFormRequest((prevState) => {
            const newState = { ...prevState }

            const photoIndex = newState['deletePhotoIds'].findIndex(
                (id) => id === passId,
            )

            if (photoIndex > -1) {
                newState['deletePhotoIds'].splice(photoIndex, 1)
            } else {
                newState['deletePhotoIds'].push(passId)
            }

            return newState
        })

        setLisPreviousPhotos((prevState) => {
            const newState = [...prevState]

            const index = newState.findIndex((vm) => vm.id === passId)
            if (index > -1) {
                newState[index].isDeleted = !newState[index].isDeleted
            }

            return newState
        })
    }

    const _handleToggleDeletePrevPhotoPromotion = (passId: string | number) => {
        setFormRequest((prevState) => {
            const newState = { ...prevState }

            const photoIndex = newState['deletePromoPhotoIds'].findIndex(
                (id) => id === passId,
            )

            if (photoIndex > -1) {
                newState['deletePromoPhotoIds'].splice(photoIndex, 1)
            } else {
                newState['deletePromoPhotoIds'].push(passId)
            }

            return newState
        })

        setLisPreviousPhotosPromotion((prevState) => {
            const newState = [...prevState]

            const index = newState.findIndex((vm) => vm.id === passId)
            if (index > -1) {
                newState[index].isDeleted = !newState[index].isDeleted
            }

            return newState
        })
    }

    const _handleToggleDeletePrevPriceFiles = (passId: string | number) => {
        setFormRequest((prevState) => {
            const newState = { ...prevState }

            const fileIndex = newState['deletePriceFileIds'].findIndex(
                (id) => id === passId,
            )

            if (fileIndex > -1) {
                newState['deletePriceFileIds'].splice(fileIndex, 1)
            } else {
                newState['deletePriceFileIds'].push(passId)
            }

            return newState
        })

        setListPreviousPriceFiles((prevState) => {
            const newState = [...prevState]

            const index = newState.findIndex((vm) => vm.id === passId)
            if (index > -1) {
                newState[index].isDeleted = !newState[index].isDeleted
            }

            return newState
        })
    }

    const _handleRemoveMapImage = () => {
        nestedForm.setFormRequest((prevState) => ({
            ...prevState,
            mapImage: '',
            deleteMapImage: defaultActive,
        }))
        setMapImage('')
    }

    const _handleRemoveFeaturedImage = () => {
        nestedForm.setFormRequest((prevState) => ({
            ...prevState,
            featuredImage: '',
            deleteFeaturedImage: defaultActive,
        }))
        setFeaturedImage('')
    }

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

    // Start Handle Schedule
    const _handleScheduleAdd = () => {
        nestedForm._handleArrToggle(-1, 'schedule', {
            from: '',
            to: '',
            times: [],
        })
    }

    const _handleScheduleRemove = (indexToRemove) => {
        setFormRequest((prev) => {
            const updated = prev.schedule.filter(
                (_, idx) => idx !== indexToRemove,
            )

            return {
                ...prev,
                schedule: updated,
            }
        })
    }

    const _handleChangeSchedule = (index, group) => {
        setFormRequest((prev) => {
            const updated = [...prev.schedule]
            updated[index] = group

            return {
                ...prev,
                schedule: updated,
            }
        })
    }
    // End Handle Schedule

    // "delete..." params, only for edit
    const _handleDeleteParams = () => ({
        // custom information (with id) removed from the form
        deleteCustomInformationIds: getDeletedIds(
            refSaved.current.customInformations,
            formRequest.customInformations,
        ),
        // 1 = the whole schedule was cleared
        deleteSchedule: getDeleteAllFlag(
            refSaved.current.schedule,
            formRequest.schedule,
        ),
    })

    const _handleSubmit = () => {
        return __handleSubmit({
            apiCall: () =>
                isEdit
                    ? apiBoat.updateWithData(id, {
                          ...formRequest,
                          ..._handleDeleteParams(),
                      })
                    : apiBoat.addWithData(formRequest),
            setIsLoading,
            isDirectToDetail: true,
            // callBack: () => {
            //     __handleToMain()
            // },
        })
    }

    return {
        __formRequest: formRequest,
        __isLoading: isLoading,
        __isLoadingDetail: isLoadingDetail,
        __pageStateDataSearch: restored,
        __mapImage: mapImage,
        __removeMapImage: _handleRemoveMapImage,
        __removeFeaturedImage: _handleRemoveFeaturedImage,
        __featuredImage: featuredImage,

        // Prev Photos
        __handleToggleDeletePrevPhotos: _handleToggleDeletePrevPhotos,
        __lisPreviousPhotos: lisPreviousPhotos,

        // Prev Photos Promotion
        __handleToggleDeletePrevPhotoPromotion:
            _handleToggleDeletePrevPhotoPromotion,
        __lisPreviousPhotosPromotion: lisPreviousPhotosPromotion,
        __setLisPreviousPhotosPromotion: setLisPreviousPhotosPromotion,

        // Chang Form
        __setFormRequest: setFormRequest,
        __handleChange: nestedForm._handleChange,
        __handleArrToggle: nestedForm._handleArrToggle,
        __handleArrChange: nestedForm._handleArrChange,
        __handleChangeWithParent: nestedForm._handleChangeWithParent,

        __handleCustomInfoAdd: _handleCustomInfoAdd,
        __handleCustomInfoRemove: _handleCustomInfoRemove,
        __handleCustomInfoChange: _handleChangeCustomInfo,

        __handleScheduleAdd: _handleScheduleAdd,
        __handleScheduleRemove: _handleScheduleRemove,
        __handleScheduleChange: _handleChangeSchedule,

        // SEO
        __seoThumbnail: seoThumbnail,
        __setSetSEOThumbnail: setSetSEOThumbnail,
        __handleSEOThumbnailRemove: _handleSEOThumbnailRemove,

        // Price File
        __handleToggleDeletePrevPriceFiles: _handleToggleDeletePrevPriceFiles,
        __listPreviousPriceFiles: listPreviousPriceFiles,
        __setListPreviousPriceFiles: setListPreviousPriceFiles,

        // Submit / Cancel
        __handleSubmit: _handleSubmit,
        __handleCancel,
    }
}

export default useBoatMainFormHook
