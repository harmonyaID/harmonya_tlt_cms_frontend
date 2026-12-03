import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import SelectBaseOptionMediaPartnerType from '@/common/dataForm/SelectBaseOptionMediaPartnerType.tsx'
import SelectBaseOptionStaticMediaPartnerType from '@/common/dataForm/SelectBaseOptionStaticMediaPartnerType.tsx'
import ConfirmRemoveListLogic from '@/common/misc/ConfirmRemoveList.logic.tsx'
import ModalWithActionFormCRUDLogic from '@/common/misc/ModalWithActionFormCRUD.logic.tsx'
import PreviewFileModalLogic from '@/common/misc/PreviewFileModal.logic.tsx'
import TableThemeLogic from '@/common/table/TableTheme.logic.tsx'
import FormInput from '@/component/form/FormInput.tsx'
import FormRadioButtonMulti from '@/component/form/FormRadioButtonMulti.tsx'
import FormTextArea from '@/component/form/FormTextArea.tsx'
import FormUploadFile from '@/component/form/FormUploadFile.tsx'
import {
    BtnCircleEdit,
    BtnCircleRemove,
    BtnDanger,
    BtnPrimary,
} from '@/component/general/Button.tsx'
import { ImgInTable } from '@/component/general/Image.tsx'
import Pagination from '@/component/general/Pagination.tsx'
import {
    TblLineFirst,
    TblLineSecond,
    TblPointData,
} from '@/component/general/TablePartial.tsx'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout.tsx'
import {
    MDPSTabMediaPartnerAdd,
    MDPSTabMediaPartnerRemove,
} from '@/config/modal.config.ts'
import { configDefaultPagination } from '@/config/pagination.config.ts'
import actionModal from '@/helper/base/actionModal.helper.ts'
import { isShowPagination } from '@/helper/base/condition.helper.ts'
import { objectToFormData } from '@/helper/convertFormData.helper.ts'
import useDataListHook from '@/hook/base/useDataList.hook.ts'
import useNestedFormHook from '@/hook/base/useNestedForm.hook.ts'
import useChooseData from '@/hook/useChooseData.hook.ts'
import useCRUDModalRequestHook from '@/hook/useCRUDModalRequest.hook.ts'
import {
    apiMediaPartner,
    apiTLTReview,
    getMediaPartnerTrash,
    getTLTReviewTrash,
    permanentDeleteMediaPartner,
    permanentDeleteTLTReview,
    restoreMediaPartner,
    restoreTLTReview,
} from '@/service/api/contentManageSetting.api.ts'
import { APIResponse } from '@/type/resultAPI.ts'
import useTrash from '@/common/dataFeature/trash/hook/useTrash.ts'
import TrashConfirmModals from '@/common/dataFeature/trash/TrashConfirmModals.tsx'
import FormInputDatePicker from '@/component/form/FormInputDatePicker.tsx'
import { actionFormatDateStrict } from '@/helper/actionFormatDate.helper.ts'
import Image from 'rc-image'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'

const initForm = {
    name: '',
    description: '',
    additionalContent: '',
    url: '',
    isPublish: 1,
    logo: '',
    featuredImage: '',
    title: '',
    date: '',
    typeId: '',
    isPublishHomepage: 0,
}

const initMapForm = (passData) => ({
    name: passData.name || '',
    description: passData.description || '',
    additionalContent: passData.additionalContent || '',
    url: passData.url || '',
    isPublish: passData.isPublish ? 1 : 0,
    logo: '',
    featuredImage: '',
    title: passData.title || '',
    date: passData.date || '',
    typeId: passData?.type?.id || '',
    isPublishHomepage: passData?.isPublishHomepage ? 1 : 0,
})

const PARAM_LOGO = 'logo'
const PARAM_FEATURE_IMAGE = 'featuredImage'

const TabTLTMediaPartner = () => {
    const [isShowTrash, setIsShowTrash] = useState<boolean>(false)
    const [urlAPI, setUrlAPI] = useState(() => apiMediaPartner.list)

    const {
        __list,
        __isLoading,
        __actionRemove,
        __actionAdd,
        __actionUpdate,
        __pagination,
        __actionPagination,
        __actionRemoveAll,
    } = useDataListHook({
        urlAPI: urlAPI,
        isAutoSearch: false,
    })

    const [previewDataImage, setPreviewDataImage] = useState({
        [PARAM_LOGO]: '',
        [PARAM_FEATURE_IMAGE]: '',
    })

    const {
        __formRequest,
        __detailData,
        __selectedId,
        __isEdit,
        __setFormRequest,
        __setSelectedId,
        __actionAddModal,
        __actionUpdateModal,
        __actionCloseModal,
        __actionRemoveModal,
    } = useCRUDModalRequestHook({
        modalId: MDPSTabMediaPartnerAdd,
        modalRemoveId: MDPSTabMediaPartnerRemove,
        emptyParam: { ...initForm },
        mapDetailToFormRequest: (res) => {
            if (res) {
                setPreviewDataImage({
                    [PARAM_FEATURE_IMAGE]: res[PARAM_FEATURE_IMAGE] || '',
                    [PARAM_LOGO]: res[PARAM_LOGO] || '',
                })
            }

            return initMapForm(res)
        },
    })

    const { _handleChange } = useNestedFormHook(__formRequest, __setFormRequest)

    const {
        __isLoadingTrash,
        __handlePermanentRemove,
        __handleChooseRestore,
        __handleRestore,
        __handleChoosePermanentRemove,
        __dataPermanentRemove,
        __dataRestore,
    } = useTrash({
        urlAPIRestore: restoreMediaPartner,
        urlAPIPermanentRemove: permanentDeleteMediaPartner,
        actions: {
            onSuccess: (vm) => __actionRemove(vm.id),
        },
    })

    const _handleShowTrash = () => {
        setIsShowTrash(true)
        setUrlAPI(() => getMediaPartnerTrash)
    }

    const _handleShowList = () => {
        setIsShowTrash(false)
        setUrlAPI(() => apiMediaPartner.list)
    }

    const _handleDataImage = (name, value = '') => {
        setPreviewDataImage((prevState) => ({ ...prevState, [name]: value }))
    }

    const _handleRemoveImage = (name: string) => {
        _handleDataImage(name, '')
        _handleChange(name, '')
    }

    const {
        __data: dataForRemove,
        __handleChooseAndNextStep: _handleChooseRemove,
        __setData: _handleSetData,
    } = useChooseData({
        action: {
            nextStep: () => actionModal(MDPSTabMediaPartnerRemove, false),
        },
    })

    const _handleAddSync = async (): Promise<APIResponse> => {
        const dataForm = await objectToFormData({
            ...__formRequest,
            date: actionFormatDateStrict(__formRequest.date, 'YYYY-MM-DD'),
        })
        return apiMediaPartner.addWithData(dataForm)
    }

    const _handleUpdateSync = async (): Promise<APIResponse> => {
        const dataForm = await objectToFormData({
            ...__formRequest,
            date: actionFormatDateStrict(__formRequest.date, 'YYYY-MM-DD'),
        })
        return apiMediaPartner.updateWithData(__selectedId, dataForm)
    }

    useEffect(() => {
        __actionRemoveAll()
        __actionPagination(1)
    }, [urlAPI])

    return (
        <>
            <div className="row mb-4">
                <div className="col-md">
                    <h5 className="fs-18 fw-500">Media Partner</h5>
                </div>
                <div className="col-auto">
                    {isShowTrash ? (
                        <BtnPrimary isOutline onClick={() => _handleShowList()}>
                            Back
                        </BtnPrimary>
                    ) : (
                        <div className="hstack gap-2">
                            <BtnDanger
                                isOutline
                                handle={() => _handleShowTrash()}>
                                Trash
                            </BtnDanger>
                            <BtnPrimary onClick={() => __actionAddModal()}>
                                Add New
                            </BtnPrimary>
                        </div>
                    )}
                </div>
            </div>

            <div className="row overflow-y-auto position-relative">
                <div className="col-md-12">
                    <TableThemeLogic
                        isLoading={__isLoading}
                        isNoWrap
                        ths={[
                            'Logo',
                            'Featured Image',
                            'Name',
                            'Type',
                            'Date',
                            'Description',
                            'Publish',
                            'Link',
                            '',
                        ]}
                        tds={__list}>
                        {__list.map((vm, index) => {
                            return (
                                <tr key={index}>
                                    <td>
                                        <div className="row">
                                            <div className="col-auto">
                                                <div className="position-relative float-end">
                                                    <div className="overflow-hidden rounded position-relative">
                                                        <div
                                                            className="wp-img-preview"
                                                            onClick={() => {}}>
                                                            <Image
                                                                src={vm?.logo}
                                                                alt="Preview File"
                                                                fallback={
                                                                    ImgGeneralDefault
                                                                }
                                                                className="data-img data-img-contain avatar-46 object-fit-cover"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="row">
                                            <div className="col-auto">
                                                <div className="position-relative float-end">
                                                    <div className="overflow-hidden rounded position-relative">
                                                        <div
                                                            className="wp-img-preview"
                                                            onClick={() => {}}>
                                                            <Image
                                                                src={
                                                                    vm?.featuredImage
                                                                }
                                                                alt="Preview File"
                                                                fallback={
                                                                    ImgGeneralDefault
                                                                }
                                                                className="data-img data-img-contain avatar-46 object-fit-cover"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="max-w-300px">
                                        <TblLineFirst value={vm.name} />
                                        <TblPointData
                                            title="Title"
                                            value={vm.title || '-'}
                                            className="my-2"
                                        />
                                    </td>
                                    <td>
                                        <TblLineFirst
                                            value={vm?.type?.name || '-'}
                                        />
                                    </td>
                                    <td>
                                        <TblLineFirst value={vm?.date || '-'} />
                                    </td>
                                    <td className="max-w-300px">
                                        <TblLineSecond>
                                            {vm.description || '-'}
                                        </TblLineSecond>

                                        <TblPointData
                                            title="Additional Content"
                                            value={vm.additionalContent || '-'}
                                            className="my-2"
                                        />
                                    </td>
                                    <td>
                                        <TextTrueOrFalse value={vm.isPublish} />

                                        <TblPointData
                                            title="Home Page"
                                            className="mt-3"
                                            value={
                                                <TextTrueOrFalse
                                                    value={vm.isPublishHomepage}
                                                />
                                            }
                                        />
                                    </td>
                                    <td>
                                        <TblLineSecond>
                                            {vm.url ? (
                                                <Link
                                                    to={vm.url}
                                                    target="_blank">
                                                    Preview
                                                </Link>
                                            ) : (
                                                '-'
                                            )}
                                        </TblLineSecond>
                                    </td>
                                    <td>
                                        <div className="hstack gap-2 justify-content-end">
                                            <BtnCircleRemove
                                                actions={{
                                                    remove: (e) => {
                                                        e.stopPropagation()
                                                        _handleChooseRemove(vm)
                                                    },
                                                }}
                                            />

                                            <BtnCircleEdit
                                                actions={{
                                                    edit: (e) => {
                                                        e.stopPropagation()
                                                        __actionUpdateModal(vm)
                                                    },
                                                }}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </TableThemeLogic>
                </div>
            </div>

            {isShowPagination(__isLoading, __list, __pagination) ? (
                <Pagination
                    onMove={(step) => __actionPagination(step)}
                    className="mt-2"
                    pagination={configDefaultPagination(
                        __pagination,
                        'totalPage',
                    )}
                />
            ) : null}

            <CreatePortalLayout>
                <ConfirmRemoveListLogic
                    id={MDPSTabMediaPartnerRemove}
                    configHandle={{
                        urlAPI: () => apiMediaPartner.delete(dataForRemove.id),
                        callBack: () => {
                            __actionRemove(dataForRemove.id)
                        },
                        emptySelect: () => {
                            _handleSetData({})
                        },
                    }}
                />

                <ModalWithActionFormCRUDLogic
                    id={MDPSTabMediaPartnerAdd}
                    detail={__detailData}
                    title="Media Partner"
                    isEdit={__isEdit}
                    formRequest={__formRequest}
                    actions={{
                        change: _handleChange,
                        toggleModal: __actionCloseModal,
                    }}
                    isUseDefaultInput={false}
                    externalForm={
                        <>
                            <FormInput
                                label="Name"
                                name="name"
                                required
                                placeholder="e.g Global X"
                            />
                            <FormInput
                                label="Title"
                                name="title"
                                required
                                placeholder="e.g Global X"
                            />
                            <FormInputDatePicker name="date" label="Date" />
                            <FormInput
                                label="Url"
                                name="url"
                                required
                                type="url"
                                placeholder="e.g https://www.thelembongantraveller.com/"
                            />
                            <FormTextArea
                                label="Description"
                                name="description"
                                required
                                placeholder="e.g Nusa Lembongan is a great place to bring children of all ages. It’s a very safe island and the locals adore children."
                            />
                            <FormTextArea
                                label="Additional Content"
                                name="additionalContent"
                                placeholder="e.g Nusa Lembongan is a great place to bring children of all ages. It’s a very safe island and the locals adore children."
                            />

                            <SelectBaseOptionStaticMediaPartnerType />

                            <FormRadioButtonMulti
                                label="Share Publish ?"
                                name="isPublish"
                                required
                                checkBoxs={[
                                    {
                                        defaultValue: 0,
                                        label: 'No',
                                    },
                                    {
                                        defaultValue: 1,
                                        label: 'Yes',
                                    },
                                ]}
                            />

                            <FormRadioButtonMulti
                                label="Publish in Homepage"
                                name="isPublishHomepage"
                                required
                                checkBoxs={[
                                    {
                                        defaultValue: 0,
                                        label: 'No',
                                    },
                                    {
                                        defaultValue: 1,
                                        label: 'Yes',
                                    },
                                ]}
                            />

                            {previewDataImage[PARAM_LOGO] ? (
                                <div className="my-3">
                                    <p className="mb-2 text-neutral-100">
                                        Logo
                                    </p>

                                    <PreviewFileModalLogic
                                        dataUrl={previewDataImage[
                                            PARAM_LOGO
                                        ]?.toString()}
                                        dataBy="file"
                                        dataFile={previewDataImage[PARAM_LOGO]}
                                        isShowBtnRemove
                                        actions={{
                                            remove: () =>
                                                _handleRemoveImage(PARAM_LOGO),
                                        }}
                                    />
                                </div>
                            ) : (
                                <>
                                    <FormUploadFile
                                        label="Logo"
                                        name={PARAM_LOGO}
                                        isUseHook={false}
                                        isPreview={false}
                                        accept="image/*"
                                        actions={{
                                            onChange: (name, newFiles) => {
                                                const img = new window.Image()
                                                const objectUrl =
                                                    URL.createObjectURL(
                                                        newFiles,
                                                    )

                                                img.onload = () => {
                                                    _handleChange(
                                                        PARAM_LOGO,
                                                        newFiles,
                                                    )
                                                }

                                                img.src = objectUrl
                                            },

                                            handleDataFiles: (newDataFiles) =>
                                                _handleDataImage(
                                                    PARAM_LOGO,
                                                    newDataFiles.url,
                                                ),
                                        }}
                                    />
                                </>
                            )}

                            {previewDataImage[PARAM_FEATURE_IMAGE] ? (
                                <div className="my-3">
                                    <p className="mb-2 text-neutral-100">
                                        Featured Image
                                    </p>

                                    <PreviewFileModalLogic
                                        dataUrl={previewDataImage[
                                            PARAM_FEATURE_IMAGE
                                        ]?.toString()}
                                        dataBy="file"
                                        dataFile={
                                            previewDataImage[
                                                PARAM_FEATURE_IMAGE
                                            ]
                                        }
                                        isShowBtnRemove
                                        actions={{
                                            remove: () =>
                                                _handleRemoveImage(
                                                    PARAM_FEATURE_IMAGE,
                                                ),
                                        }}
                                    />
                                </div>
                            ) : (
                                <>
                                    <FormUploadFile
                                        label="Feature Image"
                                        name={PARAM_FEATURE_IMAGE}
                                        isUseHook={false}
                                        isPreview={false}
                                        recommendedSize="1200 x 675px"
                                        accept="image/*"
                                        actions={{
                                            onChange: (name, newFiles) => {
                                                const img = new window.Image()
                                                const objectUrl =
                                                    URL.createObjectURL(
                                                        newFiles,
                                                    )

                                                img.onload = () => {
                                                    _handleChange(
                                                        PARAM_FEATURE_IMAGE,
                                                        newFiles,
                                                    )
                                                }

                                                img.src = objectUrl
                                            },

                                            handleDataFiles: (newDataFiles) =>
                                                _handleDataImage(
                                                    PARAM_FEATURE_IMAGE,
                                                    newDataFiles.url,
                                                ),
                                        }}
                                    />
                                </>
                            )}
                        </>
                    }
                    configHandle={{
                        urlAPIAdd: _handleAddSync,
                        urlAPIUpdate: _handleUpdateSync,
                        initialForm: () =>
                            __setFormRequest(initMapForm(__detailData)),
                        callBack: (newData) => {
                            __isEdit
                                ? __actionUpdate(newData)
                                : __actionAdd(newData, 'id', true)
                        },
                        emptySelect: () =>
                            __setFormRequest(() => ({
                                ...initForm,
                            })),
                    }}
                />

                <TrashConfirmModals
                    name={__dataRestore?.name || __dataPermanentRemove?.name}
                    isLoading={__isLoadingTrash}
                    actions={{
                        handleRestore: __handleRestore,
                        handlePermanentRemove: __handlePermanentRemove,
                    }}
                />
            </CreatePortalLayout>
        </>
    )
}

export default TabTLTMediaPartner
