import { useRef, useState } from 'react'
import { useParams } from 'react-router'
import { isArray, isEmpty, isObject } from 'lodash'
import {
    getDeleteAllFlag,
    getDeletedIds,
    pickIds,
} from '@/helper/deletedIds.helper.ts'
import useNestedFormHook from '@/hook/base/useNestedForm.hook.ts'
import useDetailFormRequestHook from '@/hook/useDetailFormRequest.hook.ts'
import useLocationStateHook from '@/hook/useLocationState.hook.ts'
import usePageFlowHandlerHook from '@/hook/usePageFlowHandler.hook.ts'
import {
    propertyMapFormAddress,
    propertyMapFormRoom,
    propertyMapFormDesc,
    propertyInitForm,
    propertyMapInitForm,
} from '@/page/propertyVariant/param/propertyMainForm.param.ts'
import propertyVariantPath from '@/path/propertyVariant.path.ts'
import { apiPropertyVariant } from '@/service/api/propertyVariant.api.ts'

// Ids of the amenities already saved on the property, so they are sent back
// when the form is saved again
const mapAmenityIds = (passData: any = {}) =>
    (passData?.amenityIds || passData?.amenities || [])
        .map((vm) => vm?.id ?? vm)
        .filter((vm) => vm !== undefined && vm !== null && vm !== '')

// Normalize feature from API detail: { featureId | feature.id | id, name, hasValue, value }
const mapFeatureDetail = (vm: any) => ({
    id: vm?.featureId ?? vm?.feature?.id ?? vm?.id,
    name: vm?.name ?? vm?.feature?.name ?? '',
    // Same as the property form: a saved feature always shows its value
    // input, the detail response does not always carry "hasValue"
    hasValue: true,
    value: vm?.value ?? '',
})

const mapFeaturesToForm = (list: any[] = []) =>
    list.map(mapFeatureDetail).map((vm) => ({
        featureId: vm.id,
        value: vm.value,
    }))

const usePropertyMainForm = ({ isEdit = false }: { isEdit?: boolean }) => {
    const { id } = useParams()

    const restored = useLocationStateHook()

    const { __handleSubmit, __handleCancel, __handleToMain } =
        usePageFlowHandlerHook({
            basePath: propertyVariantPath,
            pathFromKey: restored.from,
        })

    const [formRequest, setFormRequest] = useState({ ...propertyInitForm })

    const [isLoading, setIsLoading] = useState(false)

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    // Data saved on the server when the edit form was opened, used to build
    // the "delete..." params on submit
    const refSaved = useRef<Record<string, any[]>>({
        amenityIds: [],
        tagIds: [],
        featureIds: [],
        addressIds: [],
        descriptionIds: [],
        whyYoullLoveThis: [],
    })

    const [seoThumbnail, setSetSEOThumbnail] = useState('')

    const [floorplanImage, setFloorplanImage] = useState('')

    const [propertyParent, setPropertyParent] = useState({})

    const _handleSEOThumbnailRemove = () => {
        setSetSEOThumbnail('')
        nestedForm.__handleChangeWithParent('thumbnail', '', 'seo')
    }

    const _handleRemoveFloorplanImage = () => {
        nestedForm.__setFormRequest((prev) => ({
            ...prev,
            floorplanImage: '',
            deleteFloorplanImage: 1,
        }))
        setFloorplanImage('')
    }

    // START ROOMS
    const _handleRoomRemove = (index: number) => {
        setFormRequest((prev: any) => {
            const room = prev.rooms?.[index]

            return {
                ...prev,
                rooms: (prev.rooms || []).filter((_, i) => i !== index),
                deleteRoomIds:
                    isEdit && room?.id
                        ? [...(prev.deleteRoomIds || []), room.id]
                        : prev.deleteRoomIds || [],
            }
        })
    }
    // END ROOMS

    // START TAGS
    const [listTags, setListTags] = useState<any[]>([])

    const _handleTagChoose = (newTag) => {
        if (!isEmpty(newTag)) {
            const checkData = isArray(newTag)
                ? newTag[0]
                : isObject(newTag)
                  ? newTag
                  : {}

            nestedForm._handleArrAddMulti('tagIds', [checkData.id])

            // @ts-ignore
            setListTags((prevState) => [...prevState, checkData])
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

        setListTags((prev) => prev.filter((tag) => tag.id !== dataTag.id))
    }
    // END TAGS

    // START AMENITIES
    const [listAmenities, setListAmenities] = useState<any[]>([])

    const _handleAmenitiesChoose = (newAmenity) => {
        if (newAmenity && newAmenity.id) {
            nestedForm._handleArrAddMulti('amenityIds', [newAmenity.id])
            // @ts-ignore
            setListAmenities((prevState) => [...prevState, newAmenity])
        }
    }

    const _handleAmenitiesRemove = (passData) => {
        setFormRequest((prev) => {
            const newState = { ...prev }
            newState.amenityIds = newState.amenityIds.filter(
                (amenityId) => amenityId !== passData.id,
            )

            return newState
        })

        setListAmenities((prev) =>
            prev.filter((data) => data.id !== passData.id),
        )
    }
    // END AMENITIES

    // START FEATURES
    const [listFeatures, setListFeatures] = useState<any[]>([])

    const _handleFeaturesChoose = (newFeature) => {
        if (newFeature && newFeature.id) {
            setFormRequest((prev: any) => ({
                ...prev,
                features: [
                    ...(prev.features || []),
                    { featureId: newFeature.id, value: '' },
                ],
            }))
            setListFeatures((prev) => [...prev, newFeature])
        }
    }

    const _handleFeaturesRemove = (passData) => {
        setFormRequest((prev: any) => ({
            ...prev,
            features: (prev.features || []).filter(
                (vm) => vm.featureId !== passData.id,
            ),
        }))
        setListFeatures((prev) => prev.filter((vm) => vm.id !== passData.id))
    }

    const _handleFeaturesValueChange = (featureId, value) => {
        setFormRequest((prev: any) => ({
            ...prev,
            features: (prev.features || []).map((vm) =>
                vm.featureId === featureId ? { ...vm, value } : vm,
            ),
        }))
    }
    // END FEATURES

    // Data Detail
    const dataDetail = useDetailFormRequestHook({
        urlAPI: () => apiPropertyVariant.detail(id),
        formRequest,
        setFormRequest,
        isManualSetFormRequest: true,
        // isHideSidebar: true,
        handleSetFormRequest: (res) => {
            if (isEdit) {
                const mappedForm: any = {
                    ...propertyMapInitForm(res),
                    tagIds: !isEmpty(res.tags)
                        ? res.tags.map((vm) => vm.id)
                        : [],
                    // The detail only has "amenities" (objects), not "amenityIds"
                    amenityIds: mapAmenityIds(res),
                    features: mapFeaturesToForm(res?.features || []),
                }

                //@ts-ignore
                setFormRequest(mappedForm)

                refSaved.current = {
                    amenityIds: pickIds(mappedForm.amenityIds),
                    tagIds: pickIds(mappedForm.tagIds),
                    featureIds: pickIds(mappedForm.features, 'featureId'),
                    addressIds: pickIds(mappedForm.addresses),
                    descriptionIds: pickIds(mappedForm.descriptions),
                    // a copy: the form list is changed in place when items
                    // are added / removed
                    whyYoullLoveThis: [...(mappedForm.whyYoullLoveThis || [])],
                }

                setListFeatures((res?.features || []).map(mapFeatureDetail))

                if (res?.tags && res?.tags.length) {
                    setListTags(res?.tags)
                }

                if (res?.amenities && res?.amenities.length) {
                    setListAmenities(res?.amenities)
                }

                if (res?.floorplanImage) {
                    setFloorplanImage(res?.floorplanImage)
                }

                // if (res?.thumbnail) {
                //     setPreviewThumbnail(res.thumbnail)
                // }
                //
                // if (res?.seo?.thumbnail) {
                //     setSetSEOThumbnail(res.seo.thumbnail)
                // }
            }
        },
        isAutoGet: isEdit,
    })

    // Property Parent Start
    const _handleChooseProperty = (passData: any = null) => {
        if (isEdit) {
            setFormRequest((prev) => {
                return {
                    ...prev,
                    parentProperty: passData || {},
                    parentPropertyId: passData?.id || '',
                }
            })
        } else {
            const mappedForm = propertyMapInitForm(passData)

            setFormRequest({
                ...mappedForm,
                // Rooms copied from parent must be created as new rooms
                rooms: mappedForm.rooms.map(({ id, ...room }: any) => room),
                // Same for addresses & descriptions: their ids belong to the
                // parent property, not to this new variant
                addresses: mappedForm.addresses.map(
                    ({ id, ...address }: any) => address,
                ),
                descriptions: mappedForm.descriptions.map(
                    ({ id, ...description }: any) => description,
                ),
                tagIds: !isEmpty(passData.tags)
                    ? passData.tags.map((vm) => vm.id)
                    : [],
                // The detail only has "amenities" (objects), not "amenityIds"
                amenityIds: mapAmenityIds(passData),
                features: mapFeaturesToForm(passData?.features || []),

                parentProperty: passData || {},
                parentPropertyId: passData?.id || '',
            })

            setListTags(
                passData?.tags && passData?.tags.length ? passData?.tags : [],
            )

            setListAmenities(
                passData?.amenities && passData?.amenities.length
                    ? passData?.amenities
                    : [],
            )

            setListFeatures((passData?.features || []).map(mapFeatureDetail))

            setFloorplanImage(passData?.floorplanImage || '')
        }
    }
    // Property Parent End

    const isLoadingDetail = isEdit
        ? dataDetail.__isLoadingDetailFormRequest
        : false

    // "delete..." params, only for edit: data saved before that was removed
    // from the form. deleteRoomIds is already kept in formRequest.
    const _handleDeleteParams = () => ({
        deleteAmenityIds: getDeletedIds(
            refSaved.current.amenityIds,
            formRequest.amenityIds,
        ),
        deleteTagIds: getDeletedIds(
            refSaved.current.tagIds,
            formRequest.tagIds,
        ),
        deleteFeatureIds: getDeletedIds(
            refSaved.current.featureIds,
            pickIds(formRequest.features, 'featureId'),
        ),
        deleteAddressIds: getDeletedIds(
            refSaved.current.addressIds,
            formRequest.addresses,
        ),
        deleteDescriptionIds: getDeletedIds(
            refSaved.current.descriptionIds,
            formRequest.descriptions,
        ),
        // 1 = all "why you'll love this" items were cleared
        deleteWhyYoullLoveThis: getDeleteAllFlag(
            refSaved.current.whyYoullLoveThis,
            formRequest.whyYoullLoveThis,
        ),
    })

    const _handleSubmit = () => {
        return __handleSubmit({
            apiCall: () =>
                isEdit
                    ? apiPropertyVariant.updateWithData(id, {
                          ...formRequest,
                          ..._handleDeleteParams(),
                      })
                    : apiPropertyVariant.addWithData(formRequest),
            setIsLoading,
            isDirectToDetail: true,
        })
    }

    return {
        ...nestedForm,
        __isLoading: isLoading,
        __isLoadingDetail: isLoadingDetail,

        // Data Page
        __pageStateDataSearch: restored,

        // Rooms
        __handleRoomRemove: _handleRoomRemove,

        // Tags
        __handleTagChoose: _handleTagChoose,
        __handleTagRemove: _handleTagRemove,
        __listTags: listTags,
        __setListTags: setListTags,

        // Amenities
        __listAmenities: listAmenities,
        __listAmenitiesIds: listAmenities?.map((vm) => vm.id) || [],
        __handleAmenitiesChoose: _handleAmenitiesChoose,
        __handleAmenitiesRemove: _handleAmenitiesRemove,

        // Features
        __listFeatures: listFeatures,
        __listFeaturesIds: listFeatures?.map((vm) => vm.id) || [],
        __handleFeaturesChoose: _handleFeaturesChoose,
        __handleFeaturesRemove: _handleFeaturesRemove,
        __handleFeaturesValueChange: _handleFeaturesValueChange,

        // SEO
        __seoThumbnail: seoThumbnail,
        __setSetSEOThumbnail: setSetSEOThumbnail,
        __handleSEOThumbnailRemove: _handleSEOThumbnailRemove,

        //Floorplan Image
        __floorplanImage: floorplanImage,
        __removeFloorplanImage: _handleRemoveFloorplanImage,

        // Submit / Cancel
        __handleSubmit: _handleSubmit,
        __handleCancel,

        __handleChooseProperty: _handleChooseProperty,
    }
}

export default usePropertyMainForm
