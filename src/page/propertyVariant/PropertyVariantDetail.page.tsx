import { useState } from 'react'
import { Map, Location } from 'iconsax-react'
import { isEmpty } from 'lodash'
import Image from 'rc-image'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import HorizontalLoopDataLogic from '@/common/list/HorizontalLoopData.logic.tsx'
import VerticalLoopDataLogic from '@/common/list/VerticalLoopData.logic.tsx'
import PreviewFileModalLogic from '@/common/misc/PreviewFileModal.logic.tsx'
import PreviewFileModalMultiLogic from '@/common/misc/PreviewFileModalMulti.logic.tsx'
import SectionPreviewSEOInformation from '@/common/misc/SectionPreviewSEOInformation.tsx'
import Card from '@/component/card/Card.tsx'
import CardNavTab from '@/component/card/CardNavTab.tsx'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import LocationPicker from '@/component/form/LocationPickert.tsx'
import { BtnPrimary } from '@/component/general/Button.tsx'
import NavBreadcrumb from '@/component/general/NavBreadcrumb.tsx'
import PageTitle from '@/component/general/PageTitle.tsx'
import PreElement from '@/component/general/PreElement.tsx'
import RenderHtml from '@/component/general/RenderHtml.tsx'
import { NotAvailable } from '@/component/general/TextDefault.tsx'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'
import LoadingStatePreviewData from '@/component/loading/LoadingStatePreviewData.tsx'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout.tsx'
import { MDPropertyVariantSyncGuesty } from '@/config/modal.config.ts'
import { objectListDetail } from '@/config/objectList.config.ts'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config.ts'
import { formatDateTimeByTlt } from '@/helper/actionFormatDate.helper.ts'
import actionModal from '@/helper/base/actionModal.helper.ts'
import SyncGuestyVariantModal from '@/page/propertyVariant/component/SyncGuestyVariantModal.tsx'
import PropertyBoxInfo from '@/page/propertyVariant/component/PropertyBoxInfo.tsx'
import PropertySpaceInfo from '@/page/propertyVariant/component/PropertySpaceInfo.tsx'
import PropertyTitleInfo from '@/page/propertyVariant/component/PropertyTitleInfo.tsx'
import PropertyTabPhotos from '@/page/property/container/PropertyTabPhotos.tsx'
import LabelFromGuesty, {
    BadgeFromGuesty,
    isFeatureFromGuesty,
} from '@/page/propertyVariant/component/LabelFromGuesty.tsx'
import {
    orderPhotosProperty as orderPhotosPropertyVariant,
    removePhotosProperty as removePhotosPropertyVariant,
    uploadPhotosBulkProperty as uploadPhotosPropertyVariant,
} from '@/service/api/propertyVariant.api.ts'
import PropertyTabReview from '@/page/propertyVariant/container/PropertyTabReview.tsx'
import usePropertyDetail from '@/page/propertyVariant/hook/usePropertyDetail.hook.ts'
import contentExperiencePath from '@/path/contentExperience.path.ts'
import propertyPath from '@/path/property.path.ts'
import propertyVariantPath from '@/path/propertyVariant.path.ts'

const PropertyVariantDetailPage = () => {
    const [syncTarget, setSyncTarget] = useState<any>({})

    const {
        __id,
        __detail,
        __isLoading,
        __reloadPhotos,
        __pageStateDataSearch,

        // Change Page
        __handleToAdd,
        __handleToEdit,
        __handleToMain,
    } = usePropertyDetail()

    // Sync to Guesty is only available when the variant is linked to Guesty
    const guestyId = __detail?.guestyId || __detail?.guesty?.id || ''

    const availability = __detail?.availability || {}
    const guestInfo = __detail?.guestInfo || {}
    const descriptions = __detail?.descriptions || []
    const pricing = __detail?.pricing || {}

    const _handleFormatPrice = (value) => {
        return __detail.currency + ' ' + value
    }

    return (
        <>
            <NavBreadcrumb
                navs={[
                    {
                        name: 'Property Variant',
                        actions: {
                            url: propertyVariantPath.main,
                            state: { ...__pageStateDataSearch },
                        },
                    },
                    { name: 'Detail' },
                ]}
            />

            <div className="row mb-4 g-3 align-items-md-center">
                <div className="col">
                    <PageTitle title="Property Variant Detail" />
                </div>

                <div className="col-auto">
                    <div className="hstack gap-2 flex-wrap">
                        {__detail?.id ? (
                            <BtnPrimary
                                isOutline
                                isDisabled={!guestyId}
                                title={
                                    guestyId
                                        ? 'Sync to Guesty'
                                        : 'Not linked to Guesty yet'
                                }
                                onClick={() => {
                                    if (!guestyId) return
                                    setSyncTarget(__detail)
                                    actionModal(
                                        MDPropertyVariantSyncGuesty,
                                        false,
                                    )
                                }}>
                                Sync Guesty
                            </BtnPrimary>
                        ) : null}

                        {__detail?.id ? (
                            <BtnPrimary
                                isOutline
                                onClick={() =>
                                    __handleToEdit(__detail.id, {
                                        parentId: __detail.id,
                                    })
                                }>
                                Edit
                            </BtnPrimary>
                        ) : null}

                        <BtnPrimary
                            isOutline
                            onClick={() =>
                                __handleToMain(__pageStateDataSearch)
                            }>
                            Back
                        </BtnPrimary>
                    </div>
                </div>
            </div>

            <LoadingStatePreviewData isLoading={__isLoading} data={__detail}>
                {/*<div className="row">*/}
                {/*    <div className="col-md-4">*/}
                {/*        <Card>*/}
                {/*            <h6 className="text-primary">*/}
                {/*                {__detail?.nickname}{' '}*/}
                {/*                <div className="ms-2 badge text-bg-tint-500 fs-12 rounded-pill">*/}
                {/*                    {__detail?.type?.name}*/}
                {/*                </div>*/}
                {/*            </h6>*/}
                {/*        </Card>*/}
                {/*    </div>*/}

                {/*    <div className="col-md-9"></div>*/}
                {/*</div>*/}

                <div className="vstack gap-3">
                    <Card>
                        <div className="row">
                            <div className="col-md-2">
                                <div className="position-relative">
                                    <div className="overflow-hidden rounded position-relative">
                                        <div
                                            className="wp-img-preview"
                                            onClick={() => {}}>
                                            <Image
                                                src={__detail?.coverPhoto}
                                                alt="Preview File"
                                                fallback={ImgGeneralDefault}
                                                className="data-img data-img-contain w-100"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-9">
                                <h5 className="text-primary">
                                    {__detail?.nickname}{' '}
                                    <div className="ms-2 badge text-bg-tint-500 fs-12 rounded-pill">
                                        {__detail?.type?.name}
                                    </div>
                                </h5>

                                <div className="hstack gap-2 flex-wrap">
                                    {__detail?.tags && __detail?.tags?.length
                                        ? __detail?.tags.map((tag) => {
                                              return (
                                                  <BadgeStatusGeneral
                                                      key={tag.name}
                                                      value={tag.name}
                                                      className="text-bg-neutral-500"
                                                      inTable
                                                  />
                                              )
                                          })
                                        : ''}
                                </div>

                                {/*<div className="hstack gap-3 flex-wrap">*/}
                                {/*    <PropertyBoxInfo*/}
                                {/*        title="Occupancy"*/}
                                {/*        value={__detail?.occupancy}*/}
                                {/*        className="text-center"*/}
                                {/*    />*/}
                                {/*</div>*/}
                            </div>
                        </div>
                    </Card>

                    <CardNavTab
                        tabs={[
                            objectTab(
                                'Property Information',
                                'tabPropertyInfo',
                            ),
                            objectTab('Overview', 'tabOverview'),
                            objectTab('Pricing', 'tabPricing'),
                            objectTab('Photos', 'tabPhotos'),
                            objectTab('Review', 'tabReview'),
                            objectTab('SEO Information', 'tabSEOInformation'),
                            // objectTab('Calender', 'tabCalender'),
                        ]}
                        tabContents={[
                            objectTabContent(
                                '',
                                <>
                                    <div className="row">
                                        <div className="col-md-9">
                                            <div className="vstack gap-4">
                                                <PropertySpaceInfo title="Property Detail">
                                                    <HorizontalLoopDataLogic
                                                        list={[
                                                            objectTabContent(
                                                                <>
                                                                    Property
                                                                    Parent
                                                                    <span className="text-danger-200">
                                                                        *
                                                                    </span>
                                                                </>,
                                                                __detail
                                                                    ?.parentProperty
                                                                    ?.nickname ||
                                                                    '-',
                                                            ),

                                                            objectTabContent(
                                                                <LabelFromGuesty label="Status Active" />,
                                                                <TextTrueOrFalse
                                                                    value={
                                                                        Number(
                                                                            __detail
                                                                                ?.status
                                                                                ?.id,
                                                                        ) ===
                                                                            1 ||
                                                                        __detail
                                                                            ?.status
                                                                            ?.name ===
                                                                            'Active'
                                                                    }
                                                                />,
                                                            ),
                                                            objectTabContent(
                                                                'Listing Type',
                                                                __detail
                                                                    ?.listingType
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Property Type" />,
                                                                __detail?.type
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Source Type',
                                                                __detail
                                                                    ?.sourceType
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Guesty ID',
                                                                guestyId || '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Property Size" />,
                                                                __detail?.propertySize ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Occupancy" />,
                                                                __detail?.occupancy ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Unit Type',
                                                                __detail
                                                                    ?.unitType
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Room Type" />,
                                                                __detail
                                                                    ?.roomType
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Cleaning Status',
                                                                __detail
                                                                    ?.cleaningStatus
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Currency" />,
                                                                __detail?.currency ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Tags" />,
                                                                __detail?.tags &&
                                                                    __detail
                                                                        ?.tags
                                                                        ?.length ? (
                                                                    <div className="hstack gap-2 flex-wrap p-2 rounded-2 bg-neutral-600">
                                                                        {__detail?.tags.map(
                                                                            (
                                                                                tag,
                                                                            ) => {
                                                                                return (
                                                                                    <BadgeStatusGeneral
                                                                                        key={
                                                                                            tag.name
                                                                                        }
                                                                                        value={
                                                                                            tag.name
                                                                                        }
                                                                                        className="text-bg-neutral-500"
                                                                                        inTable
                                                                                    />
                                                                                )
                                                                            },
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    '-'
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Amenities" />,
                                                                __detail?.amenities &&
                                                                    __detail
                                                                        ?.amenities
                                                                        ?.length ? (
                                                                    <div className="hstack gap-2 flex-wrap p-3 rounded-2 bg-neutral-600">
                                                                        {__detail?.amenities.map(
                                                                            (
                                                                                dataBadge,
                                                                            ) => {
                                                                                return (
                                                                                    <BadgeStatusGeneral
                                                                                        key={
                                                                                            dataBadge.name
                                                                                        }
                                                                                        value={
                                                                                            dataBadge.name
                                                                                        }
                                                                                        className="text-bg-tint-500"
                                                                                        inTable
                                                                                    />
                                                                                )
                                                                            },
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    '-'
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                'Features',
                                                                __detail?.features &&
                                                                    __detail
                                                                        ?.features
                                                                        ?.length ? (
                                                                    <div className="hstack gap-2 flex-wrap p-3 rounded-2 bg-neutral-600">
                                                                        {__detail.features.map(
                                                                            (
                                                                                dataBadge,
                                                                                index,
                                                                            ) => (
                                                                                <span
                                                                                    className="hstack gap-1"
                                                                                    key={
                                                                                        index
                                                                                    }>
                                                                                    <BadgeStatusGeneral
                                                                                        value={
                                                                                            (dataBadge?.name ??
                                                                                                dataBadge
                                                                                                    ?.feature
                                                                                                    ?.name) +
                                                                                            (dataBadge?.value
                                                                                                ? ': ' +
                                                                                                  dataBadge.value
                                                                                                : '')
                                                                                        }
                                                                                        className="text-bg-tint-500"
                                                                                        inTable
                                                                                    />

                                                                                    {isFeatureFromGuesty(
                                                                                        dataBadge?.name ??
                                                                                            dataBadge
                                                                                                ?.feature
                                                                                                ?.name,
                                                                                    ) ? (
                                                                                        <BadgeFromGuesty />
                                                                                    ) : null}
                                                                                </span>
                                                                            ),
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    '-'
                                                                ),
                                                            ),
                                                            objectListDetail(
                                                                'Floorplan Image',
                                                                __detail.floorplanImage ? (
                                                                    <PreviewFileModalLogic
                                                                        classNameWidth="avatar-46"
                                                                        dataUrl={
                                                                            __detail?.floorplanImage ||
                                                                            ''
                                                                        }
                                                                    />
                                                                ) : (
                                                                    '-'
                                                                ),
                                                            ),
                                                            objectListDetail(
                                                                'Best Price',
                                                                <TextTrueOrFalse
                                                                    value={
                                                                        __detail?.isPopular
                                                                            ? true
                                                                            : false
                                                                    }
                                                                />,
                                                            ),
                                                            objectListDetail(
                                                                'New Property',
                                                                <TextTrueOrFalse
                                                                    value={
                                                                        __detail?.isNewVilla
                                                                            ? true
                                                                            : false
                                                                    }
                                                                />,
                                                            ),
                                                            objectTabContent(
                                                                'Created At',
                                                                formatDateTimeByTlt(
                                                                    __detail?.createdAt,
                                                                ) || '-',
                                                            ),
                                                        ]}
                                                    />
                                                </PropertySpaceInfo>

                                                <PropertySpaceInfo title="Locations">
                                                    <div className="vstack gap-3">
                                                        {__detail?.addresses?.map(
                                                            (vm, index) => {
                                                                return (
                                                                    <div
                                                                        className="card card-body mb-0"
                                                                        key={
                                                                            index
                                                                        }>
                                                                        <HorizontalLoopDataLogic
                                                                            key={
                                                                                index
                                                                            }
                                                                            list={[
                                                                                objectTabContent(
                                                                                    <LabelFromGuesty
                                                                                        label="Address"
                                                                                        isShow={
                                                                                            index ===
                                                                                            0
                                                                                        }
                                                                                    />,
                                                                                    vm?.address ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    <LabelFromGuesty
                                                                                        label="Building Name"
                                                                                        isShow={
                                                                                            index ===
                                                                                            0
                                                                                        }
                                                                                    />,
                                                                                    vm?.buildingName ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    'Type',
                                                                                    vm
                                                                                        ?.type
                                                                                        ?.name ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    <LabelFromGuesty
                                                                                        label="Area"
                                                                                        isShow={
                                                                                            index ===
                                                                                            0
                                                                                        }
                                                                                    />,
                                                                                    vm
                                                                                        ?.area
                                                                                        ?.name ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    <LabelFromGuesty
                                                                                        label="Longitude & Latitude"
                                                                                        isShow={
                                                                                            index ===
                                                                                            0
                                                                                        }
                                                                                    />,
                                                                                    <>
                                                                                        {vm.longitude ||
                                                                                            '-'}{' '}
                                                                                        ,{' '}
                                                                                        {vm.latitude ||
                                                                                            '-'}
                                                                                    </>,
                                                                                ),
                                                                                objectTabContent(
                                                                                    <LabelFromGuesty
                                                                                        label="Zip Code"
                                                                                        isShow={
                                                                                            index ===
                                                                                            0
                                                                                        }
                                                                                    />,
                                                                                    vm?.zipCode ||
                                                                                        '-',
                                                                                ),
                                                                            ]}
                                                                        />

                                                                        {/* Map preview, same map as the address form */}
                                                                        {vm?.latitude &&
                                                                        vm?.longitude ? (
                                                                            <LocationPicker
                                                                                className="mt-3"
                                                                                height={
                                                                                    250
                                                                                }
                                                                                latitude={
                                                                                    vm.latitude
                                                                                }
                                                                                longitude={
                                                                                    vm.longitude
                                                                                }
                                                                            />
                                                                        ) : null}
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </PropertySpaceInfo>

                                                <PropertySpaceInfo title="Rooms">
                                                    <div className="vstack gap-3">
                                                        {__detail?.rooms?.map(
                                                            (vm, index) => {
                                                                return (
                                                                    <div
                                                                        className="card card-body mb-0"
                                                                        key={
                                                                            index
                                                                        }>
                                                                        <HorizontalLoopDataLogic
                                                                            key={
                                                                                index
                                                                            }
                                                                            list={[
                                                                                objectTabContent(
                                                                                    'Label',
                                                                                    vm?.label ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    'Room Type',
                                                                                    vm
                                                                                        ?.roomType
                                                                                        ?.name ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    'Bed Count',
                                                                                    vm?.bedCount ||
                                                                                        '-',
                                                                                ),
                                                                                objectTabContent(
                                                                                    'Bed Type',
                                                                                    vm
                                                                                        ?.bedType
                                                                                        ?.name ||
                                                                                        '-',
                                                                                ),
                                                                            ]}
                                                                        />
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </PropertySpaceInfo>

                                                <PropertySpaceInfo title="Why You'll Love This">
                                                    {__detail?.whyYoullLoveThis &&
                                                    __detail?.whyYoullLoveThis
                                                        ?.length ? (
                                                        <div className="vstack gap-3">
                                                            {__detail?.whyYoullLoveThis?.map(
                                                                (vm, index) => {
                                                                    return (
                                                                        <div
                                                                            className="card card-body mb-0"
                                                                            key={
                                                                                index
                                                                            }>
                                                                            <HorizontalLoopDataLogic
                                                                                list={[
                                                                                    objectTabContent(
                                                                                        'Title',
                                                                                        vm?.title ||
                                                                                            '-',
                                                                                    ),
                                                                                    objectTabContent(
                                                                                        'Description',
                                                                                        vm?.value ||
                                                                                            '-',
                                                                                    ),
                                                                                ]}
                                                                            />
                                                                        </div>
                                                                    )
                                                                },
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <p className="fs-16 text-neutral-300 mb-0">
                                                            Not Available
                                                        </p>
                                                    )}
                                                </PropertySpaceInfo>
                                            </div>
                                        </div>
                                    </div>
                                </>,
                            ),
                            objectTabContent(
                                '',
                                <>
                                    <div className="row">
                                        <div className="col-md-9">
                                            <div className="vstack gap-4">
                                                <PropertySpaceInfo title="Availability">
                                                    <HorizontalLoopDataLogic
                                                        list={[
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Advance Notice Value" />,
                                                                availability?.advanceNoticeValue ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Advance Notice Unit" />,
                                                                availability
                                                                    ?.advanceNoticeUnit
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Booking Window',
                                                                availability?.bookingWindow ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Check In Restrictions',
                                                                availability?.checkInRestrictions ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Default Availability" />,
                                                                availability
                                                                    ?.defaultAvailability
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Max Length Of Stay" />,
                                                                availability?.maxLengthOfStay ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Min Length Of Stay" />,
                                                                availability?.minLengthOfStay ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Max Nights Per Year',
                                                                availability?.maxNightsPerYear ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Preparation Time Value',
                                                                availability?.preparationTimeValue ||
                                                                    '-',
                                                            ),
                                                        ]}
                                                    />
                                                </PropertySpaceInfo>

                                                <PropertySpaceInfo title="Guest Info">
                                                    <HorizontalLoopDataLogic
                                                        list={[
                                                            objectTabContent(
                                                                'Cleaning Instructions',
                                                                guestInfo?.cleaningInstructions ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Host Name" />,
                                                                guestInfo?.hostName ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="House Manual" />,
                                                                guestInfo?.houseManual ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Interaction With Guests" />,
                                                                guestInfo?.interactionWithGuests ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Parking Instructions" />,
                                                                guestInfo?.parkingInstructions ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Trash Instructions" />,
                                                                guestInfo?.trashInstructions ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Wifi Name" />,
                                                                guestInfo?.wifiName ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Wifi Password" />,
                                                                guestInfo?.wifiPassword ||
                                                                    '-',
                                                            ),
                                                        ]}
                                                    />
                                                </PropertySpaceInfo>

                                                <PropertySpaceInfo title="Descriptions">
                                                    {descriptions?.map(
                                                        (vm, index) => {
                                                            return (
                                                                <div
                                                                    className="card card-body mb-0"
                                                                    key={index}>
                                                                    <HorizontalLoopDataLogic
                                                                        list={[
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="Title" />,
                                                                                vm?.title ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                'Channel',
                                                                                vm?.channel ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                'Language',
                                                                                vm?.language ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="Getting Around" />,
                                                                                vm?.gettingAround ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="Guest Access" />,
                                                                                vm?.guestAccess ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="The Neighborhood" />,
                                                                                vm?.theNeighborhood ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="The Space" />,
                                                                                vm?.theSpace ||
                                                                                    '-',
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="Other Things To Note" />,
                                                                                vm?.otherThingsToNote ? (
                                                                                    <PreElement
                                                                                        children={
                                                                                            vm.otherThingsToNote
                                                                                        }
                                                                                    />
                                                                                ) : (
                                                                                    '-'
                                                                                ),
                                                                            ),
                                                                            objectTabContent(
                                                                                <LabelFromGuesty label="Summary" />,
                                                                                vm?.summary ? (
                                                                                    <RenderHtml
                                                                                        html={
                                                                                            vm.summary
                                                                                        }
                                                                                    />
                                                                                ) : (
                                                                                    '-'
                                                                                ),
                                                                            ),
                                                                        ]}
                                                                    />
                                                                </div>
                                                            )
                                                        },
                                                    )}
                                                </PropertySpaceInfo>
                                            </div>
                                        </div>
                                    </div>
                                </>,
                            ),
                            objectTabContent(
                                '',
                                <>
                                    <div className="row">
                                        <div className="col-md-9">
                                            <div className="vstack gap-4">
                                                <PropertySpaceInfo title="Pricing">
                                                    <HorizontalLoopDataLogic
                                                        list={[
                                                            objectTabContent(
                                                                'Cleaning Fee Type',
                                                                pricing
                                                                    ?.cleaningFeeType
                                                                    ?.name ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Cleaning Fee" />,
                                                                _handleFormatPrice(
                                                                    pricing?.cleaningFee ||
                                                                        '-',
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Extra Person Fee" />,
                                                                pricing?.extraPersonFee ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                'Markup Percent',
                                                                pricing?.markupPercent ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Monthly Discount" />,
                                                                _handleFormatPrice(
                                                                    pricing?.monthlyDiscount ||
                                                                        '-',
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                'Rate Strategy',
                                                                pricing?.rateStrategy ||
                                                                    '-',
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Security Deposit Fee" />,
                                                                _handleFormatPrice(
                                                                    pricing?.securityDepositFee ||
                                                                        '-',
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Weekday Base Price" />,
                                                                _handleFormatPrice(
                                                                    pricing?.weekdayBasePrice,
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Weekend Base Price" />,
                                                                _handleFormatPrice(
                                                                    pricing?.weekendBasePrice ||
                                                                        '-',
                                                                ),
                                                            ),
                                                            objectTabContent(
                                                                <LabelFromGuesty label="Weekly Discount" />,
                                                                _handleFormatPrice(
                                                                    pricing?.weeklyDiscount ||
                                                                        '-',
                                                                ),
                                                            ),
                                                        ]}
                                                    />
                                                </PropertySpaceInfo>
                                            </div>
                                        </div>
                                    </div>
                                </>,
                            ),

                            objectTabContent(
                                '',
                                <PropertyTabPhotos
                                    propertyId={__id}
                                    photos={__detail.photos}
                                    onSuccess={__reloadPhotos}
                                    apiUpload={uploadPhotosPropertyVariant}
                                    apiRemove={removePhotosPropertyVariant}
                                    apiOrder={orderPhotosPropertyVariant}
                                />,
                            ),
                            objectTabContent(
                                '',
                                <PropertyTabReview propertyId={__id} />,
                            ),
                            objectTabContent(
                                '',
                                <SectionPreviewSEOInformation
                                    seo={__detail?.seo || {}}
                                    classNameColumn="col-md-9"
                                />,
                            ),
                        ]}
                    />
                </div>
            </LoadingStatePreviewData>

            <CreatePortalLayout>
                <SyncGuestyVariantModal
                    variant={syncTarget}
                    onClose={() => setSyncTarget({})}
                />
            </CreatePortalLayout>
        </>
    )
}

export default PropertyVariantDetailPage
