import { isEmpty } from 'lodash'
import { initSEOFormConfig, mapSEOFormConfig } from '@/config/SEOForm.config.ts'
import keepKeysForFormData from '@/helper/keepKeysForFormData.helper.ts'

// 0 is a real value (e.g. order 0, discount 0): only null / undefined is empty
const keepZero = (value: any) => value ?? ''

export const propertyMapFormAddress = (passData: Record<string, any> = {}) => ({
    // id of a saved address, needed for deleteAddressIds
    ...(passData?.id ? { id: passData.id } : {}),
    buildingName: passData.buildingName || '',
    typeId: passData?.type?.id || '',
    areaId: passData?.area?.id || '',
    address: passData.address || '',
    latitude: keepZero(passData.latitude),
    longitude: keepZero(passData.longitude),
    zipCode: passData.zipCode || '',
})

export const propertyMapFormRoom = (passData: Record<string, any> = {}) => ({
    ...(passData?.id ? { id: passData.id } : {}),
    roomTypeId: passData?.roomType?.id || '',
    bedTypeId: passData?.bedType?.id || '',
    bedCount: keepZero(passData.bedCount),
    label: passData.label || '',
    order: keepZero(passData.order),
})

export const propertyMapFormDesc = (passData: Record<string, any> = {}) => ({
    // id of a saved description, needed for deleteDescriptionIds
    ...(passData?.id ? { id: passData.id } : {}),
    channel: passData.channel || '',
    language: passData.language || 'en',
    title: passData.title || '',
    summary: passData.summary || '',
    theSpace: passData.theSpace || '',
    guestAccess: passData.guestAccess || '',
    theNeighborhood: passData.theNeighborhood || '',
    gettingAround: passData.gettingAround || '',
    otherThingsToNote: passData.otherThingsToNote || '',

    // gettingAround: passData.gettingAround || '',
    // guestAccess: passData.guestAccess || '',
    // language: passData.language || '',
    // otherThingsToNote: passData.otherThingsToNote || '',
    // summary: passData.summary || '',
    // theNeighborhood: passData.theNeighborhood || '',
    // theSpace: passData.theSpace || '',
    // title: passData.title || '',
})

export const propertyMpaFormWhyYouLoveThis = (
    passData: Record<string, any> = {},
) => ({
    title: passData?.title || '',
    value: passData?.value || '',
})

export const propertyInitForm = {
    nickname: '',
    propertyTypeId: '',
    unitTypeId: '',
    listingTypeId: '',
    occupancy: '',
    statusId: '',
    cleaningStatusId: '',
    sourceTypeId: '',
    currency: 'AUD',
    addresses: [],
    guestInfo: {
        hostName: '',
        wifiName: '',
        wifiPassword: '',
        // cleaningInstructions: ''
        // houseManual: ''
        // interactionWithGuests: ''
        // parkingInstructions: ''
        // trashInstructions: ''
    },
    rooms: [],
    deleteRoomIds: [],
    availability: {
        defaultAvailabilityId: '',
        advanceNoticeValue: '',
        advanceNoticeUnitId: '',
        minLengthOfStay: '',
        maxLengthOfStay: '',
    },
    pricing: {
        weekdayBasePrice: '',
        cleaningFee: '',
        cleaningFeeTypeId: '',
        weeklyDiscount: '',
        monthlyDiscount: '',
    },
    descriptions: [propertyMapFormDesc()],
    amenityIds: [],
    tagIds: [],
    features: [],
    floorplanImage: '',
    deleteFloorplanImage: 0,
    seo: {
        ...initSEOFormConfig,
    },

    isPopular: 0,
    isNewVilla: 0,

    whyYoullLoveThis: [],

    // Full experience objects chosen for this property (optional)
    experiences: [],
}

export const propertyMapInitForm = (passData) => ({
    nickname: passData.nickname || '',
    propertyTypeId: passData?.type?.id || '',
    unitTypeId: passData?.unitType?.id || '',
    listingTypeId: passData?.listingType?.id || '',
    occupancy: keepZero(passData?.occupancy),
    statusId: passData?.status?.id || '',
    cleaningStatusId: passData?.cleaningStatus?.id || '',
    sourceTypeId: passData?.sourceType?.id || '',
    currency: passData?.currency || 'AUD',
    addresses: !isEmpty(passData.addresses)
        ? passData.addresses.map((vm) => propertyMapFormAddress(vm))
        : [],
    guestInfo: {
        hostName: passData?.guestInfo?.hostName || '',
        wifiName: passData?.guestInfo?.wifiName || '',
        wifiPassword: passData?.guestInfo?.wifiPassword || '',
    },
    rooms: !isEmpty(passData.rooms)
        ? passData.rooms.map((vm) => propertyMapFormRoom(vm))
        : [],
    deleteRoomIds: [],
    availability: {
        defaultAvailabilityId:
            passData?.availability?.defaultAvailability?.id || '',
        advanceNoticeValue: keepZero(
            passData?.availability?.advanceNoticeValue,
        ),
        advanceNoticeUnitId:
            passData?.availability?.advanceNoticeUnit?.id || '',
        minLengthOfStay: keepZero(passData?.availability?.minLengthOfStay),
        maxLengthOfStay: keepZero(passData?.availability?.maxLengthOfStay),
    },
    pricing: {
        weekdayBasePrice: keepZero(passData?.pricing?.weekdayBasePrice),
        cleaningFee: keepZero(passData?.pricing?.cleaningFee),
        cleaningFeeTypeId: passData?.pricing?.cleaningFeeType?.id || '',
        weeklyDiscount: keepZero(passData?.pricing?.weeklyDiscount),
        monthlyDiscount: keepZero(passData?.pricing?.monthlyDiscount),
    },
    descriptions: !isEmpty(passData.descriptions)
        ? passData.descriptions.map((vm) => propertyMapFormDesc(vm))
        : [propertyMapFormDesc()],
    amenityIds: [],
    tagIds: [],
    features: [],
    floorplanImage: '',
    deleteFloorplanImage: 0,
    seo: { ...mapSEOFormConfig(passData?.seo || {}) },

    isPopular: passData.isPopular ? 1 : 0,
    isNewVilla: passData.isNewVilla ? 1 : 0,
    whyYoullLoveThis: passData?.whyYoullLoveThis || [],

    // keepKeysForFormData: multipart drops null / empty values, see the helper
    experiences: Array.isArray(passData?.experiences)
        ? keepKeysForFormData(passData.experiences)
        : [],
})
