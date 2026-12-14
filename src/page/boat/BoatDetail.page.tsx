import { isEmpty } from 'lodash'
import HorizontalLoopDataLogic from '@/common/list/HorizontalLoopData.logic.tsx'
import PreviewFileModalMultiLogic from '@/common/misc/PreviewFileModalMulti.logic.tsx'
import SectionPreviewSEOInformation from '@/common/misc/SectionPreviewSEOInformation.tsx'
import Card from '@/component/card/Card.tsx'
import CardNavTab from '@/component/card/CardNavTab.tsx'
import { BtnPrimary } from '@/component/general/Button.tsx'
import NavBreadcrumb from '@/component/general/NavBreadcrumb.tsx'
import PageTitle from '@/component/general/PageTitle.tsx'
import { NotAvailable } from '@/component/general/TextDefault.tsx'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'
import LoadingStatePreviewData from '@/component/loading/LoadingStatePreviewData.tsx'
import { objectListDetail } from '@/config/objectList.config.ts'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config.ts'
import useBoatDetailHook from '@/page/boat/hook/useBoatDetail.hook.ts'
import boatPath from '@/path/boat.path.ts'
import PreviewFileModalLogic from '@/common/misc/PreviewFileModal.logic.tsx'
import TinyMCERenderer from '@/component/general/TinyMCERenderer.tsx'
import RenderHtml from '@/component/general/RenderHtml.tsx'

const BoatDetailPage = () => {
    const {
        __id,
        __detail,
        __isLoading,
        __pageStateDataSearch,

        // Change Page
        __handleToAdd,
        __handleToEdit,
        __handleToMain,
        __handlePreview,
    } = useBoatDetailHook()

    return (
        <>
            <NavBreadcrumb
                navs={[
                    {
                        name: 'Boat',
                        actions: {
                            url: boatPath.main,
                            state: { ...__pageStateDataSearch },
                        },
                    },
                    { name: 'Detail' },
                ]}
            />

            <div className="row mb-4 g-3 align-items-md-center">
                <div className="col">
                    <PageTitle title="Boat Detail" />
                </div>

                <div className="col-auto">
                    <div className="hstack gap-2 flex-wrap">
                        <BtnPrimary isOutline onClick={() => __handlePreview()}>
                            Preview
                        </BtnPrimary>

                        <BtnPrimary
                            isOutline
                            onClick={() =>
                                __handleToEdit(__detail.id, {
                                    parentId: __detail.id,
                                })
                            }>
                            Edit
                        </BtnPrimary>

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
                {/*<div className="vstack gap-4"></div>*/}

                <div className="row g-3">
                    <div className="col-lg-4">
                        <Card title="Boat Information">
                            <h6 className="mb-3 fw-500 text-primary">
                                {__detail.name}
                            </h6>
                            <HorizontalLoopDataLogic
                                config={{
                                    titleColumn: 'col-md-4',
                                }}
                                list={[
                                    objectListDetail(
                                        'Boat Type',
                                        __detail?.boatComponentType?.name ||
                                            '-',
                                    ),
                                    objectListDetail(
                                        'Status Active',
                                        <TextTrueOrFalse
                                            value={__detail.isActive}
                                        />,
                                    ),
                                    objectListDetail(
                                        'Price File',
                                        <div className="hstack gap-2 flex-wrap">
                                            {__detail.priceFiles
                                                ? __detail.priceFiles.map(
                                                      (file) => (
                                                          <PreviewFileModalLogic
                                                              classNameWidth="avatar-46"
                                                              dataFile={file}
                                                              dataBy="file"
                                                              dataUrl={
                                                                  file?.file ||
                                                                  ''
                                                              }
                                                          />
                                                      ),
                                                  )
                                                : '-'}
                                        </div>,
                                    ),
                                    objectListDetail(
                                        'Promo Label',
                                        __detail.promoLabel || '-',
                                    ),
                                    objectListDetail(
                                        'Map Image',
                                        __detail.mapImage ? (
                                            <PreviewFileModalLogic
                                                classNameWidth="avatar-46"
                                                dataUrl={
                                                    __detail?.mapImage || ''
                                                }
                                            />
                                        ) : (
                                            '-'
                                        ),
                                    ),
                                    objectListDetail(
                                        'Featured Image',
                                        __detail.featuredImage ? (
                                            <PreviewFileModalLogic
                                                classNameWidth="avatar-46"
                                                dataUrl={
                                                    __detail?.featuredImage ||
                                                    ''
                                                }
                                            />
                                        ) : (
                                            '-'
                                        ),
                                    ),
                                    objectListDetail(
                                        'Created At',
                                        __detail.createdAt || '-',
                                    ),
                                    objectListDetail(
                                        'Additional Content',
                                        <RenderHtml
                                            html={__detail.additionalContent}
                                        />,
                                    ),
                                ]}
                            />

                            {__detail.schedule?.length ? (
                                <div className="my-3">
                                    <h5 className="fs-16 fw-500">Schedules</h5>

                                    <div className="vstack gap-3 px-3">
                                        {__detail.schedule.map(
                                            (schedule, index) => (
                                                <div
                                                    key={index}
                                                    className="vstack gap-2 border-bottom">
                                                    <div className="row">
                                                        <div className="col-md-4">
                                                            From
                                                        </div>
                                                        <div className="col">
                                                            {schedule.from}
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-md-4">
                                                            To
                                                        </div>
                                                        <div className="col">
                                                            {schedule.to}
                                                        </div>
                                                    </div>
                                                    <div className="row">
                                                        <div className="col-md-4">
                                                            Times
                                                        </div>
                                                        <div className="col">
                                                            <div className="hstack gap-2">
                                                                {schedule.times?.map(
                                                                    (time) => (
                                                                        <span>
                                                                            &bull;{' '}
                                                                            {
                                                                                time
                                                                            }
                                                                        </span>
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                            ) : (
                                '-'
                            )}

                            {__detail?.customInformations?.length ? (
                                <div className="pb-3 pt-4">
                                    <h5 className="fs-16 fw-500">
                                        Custom Information
                                    </h5>

                                    <div className="vstack gap-3 px-3">
                                        {__detail.customInformations.map(
                                            (group, index) => {
                                                return (
                                                    <>
                                                        <p className="mb-1">
                                                            {group.name}
                                                        </p>
                                                        {group?.customInformations?.map(
                                                            (info) => (
                                                                <div
                                                                    className="hstack gap-3 align-items-start pb-1 border-bottom border-neutral-500"
                                                                    key={index}>
                                                                    <div className="fs-13">
                                                                        {
                                                                            info.order
                                                                        }
                                                                        .
                                                                    </div>
                                                                    <div className="w-100">
                                                                        <label className="fs-12 text-neutral-300 pb-2">
                                                                            {
                                                                                info.name
                                                                            }
                                                                        </label>
                                                                        <TinyMCERenderer
                                                                            content={
                                                                                info.value
                                                                            }
                                                                        />
                                                                    </div>
                                                                </div>
                                                            ),
                                                        )}
                                                    </>
                                                )
                                            },
                                        )}
                                    </div>
                                </div>
                            ) : (
                                '-'
                            )}
                        </Card>
                    </div>
                    <div className="col-lg-8">
                        <CardNavTab
                            tabs={[
                                objectTab('Description', 'tabDescription'),
                                objectTab('Photos', 'tabPhotos'),
                                objectTab('Promo Photos', 'tabPromoPhotos'),
                                objectTab(
                                    'SEO Information',
                                    'tabSEOInformation',
                                ),
                            ]}
                            tabContents={[
                                objectTabContent(
                                    'Description / Content',
                                    <>
                                        <div
                                            className="p-3 bg-neutral-600 rounded-2 border-neutral-500"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    __detail?.description ||
                                                    '-',
                                            }}
                                        />
                                    </>,
                                ),
                                objectTabContent(
                                    'Photos',
                                    <>
                                        {!isEmpty(__detail.photos) ? (
                                            <>
                                                <PreviewFileModalMultiLogic
                                                    dataFiles={__detail.photos}
                                                    dataBy="photo"
                                                    isDescription={false}
                                                    classNameWrapImg="max-h-120-px"
                                                />
                                            </>
                                        ) : (
                                            <NotAvailable />
                                        )}
                                    </>,
                                ),
                                objectTabContent(
                                    'Promo Photos',
                                    <>
                                        {!isEmpty(__detail.promoPhotos) ? (
                                            <>
                                                <PreviewFileModalMultiLogic
                                                    dataFiles={
                                                        __detail.promoPhotos
                                                    }
                                                    dataBy="file"
                                                    isDescription={false}
                                                    classNameWrapImg="max-h-120-px"
                                                />
                                            </>
                                        ) : (
                                            <NotAvailable />
                                        )}
                                    </>,
                                ),
                                objectTabContent(
                                    '',
                                    <>
                                        <SectionPreviewSEOInformation
                                            seo={__detail?.seo || {}}
                                        />
                                    </>,
                                ),
                                // objectTabContent(
                                //     '',
                                //     <TabBoatContactForm boatId={__detail.id} />,
                                // ),
                            ]}
                        />
                    </div>
                </div>
            </LoadingStatePreviewData>
        </>
    )
}

export default BoatDetailPage
