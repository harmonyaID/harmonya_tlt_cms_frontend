import { useEffect, useRef, useState } from 'react'
import { Menu } from 'react-feather'
import { isEmpty } from 'lodash'
import ConfirmRemoveListLogic from '@/common/misc/ConfirmRemoveList.logic.tsx'
import ModalWithActionFormCRUDLogic from '@/common/misc/ModalWithActionFormCRUD.logic.tsx'
import PreviewFileModalMultiLogic from '@/common/misc/PreviewFileModalMulti.logic.tsx'
import FormUploadFile from '@/component/form/FormUploadFile.tsx'
import BtnMoveOrder, {
    moveArrayItem,
} from '@/component/general/BtnMoveOrder.tsx'
import { BtnCircleRemove, BtnPrimary } from '@/component/general/Button.tsx'
import {
    NotAvailable,
    TextIconLoading,
} from '@/component/general/TextDefault.tsx'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout.tsx'
import {
    MDPropertyPhotoForm,
    MDPropertyPhotoRemove,
} from '@/config/modal.config.ts'
import actionModal from '@/helper/base/actionModal.helper.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import { notifyError } from '@/helper/base/notifyGeneral.helper.ts'
import {
    orderPhotosProperty,
    removePhotosProperty,
    uploadPhotosBulkProperty,
} from '@/service/api/property.api.ts'
import { APIResponse } from '@/type/resultAPI.ts'

// A photo chosen in the modal that is not uploaded yet
type NewPhoto = { file: File; url: string; caption: string }

// Body of the bulk upload request (multipart). The order follows the position
// in the list: photos[0][photo], photos[0][caption], photos[0][order], ...
const buildBulkPhotoFormData = (list: NewPhoto[] = []) => {
    const dataForm = new FormData()

    list.forEach((vm, index) => {
        const base = 'photos[' + index + ']'

        dataForm.append(base + '[photo]', vm.file)
        dataForm.append(base + '[caption]', vm.caption || '')
        // starts from 0, same as the photo order API
        dataForm.append(base + '[order]', String(index))
    })

    return dataForm
}

const PropertyTabPhotos = ({
    propertyId,
    photos = [],
    onSuccess,
    apiUpload = uploadPhotosBulkProperty,
    apiRemove = removePhotosProperty,
    apiOrder = orderPhotosProperty,
}: {
    propertyId?: string | number
    photos?: any[]
    onSuccess?: () => Promise<any> | void
    apiUpload?: (id: any, form: any) => Promise<any>
    apiRemove?: (id: any, photoId: any) => Promise<any>
    apiOrder?: (id: any, form: any) => Promise<any>
}) => {
    const [newPhotos, setNewPhotos] = useState<NewPhoto[]>([])

    // Latest list for the cleanup when the tab is closed
    const refNewPhotos = useRef<NewPhoto[]>([])
    refNewPhotos.current = newPhotos

    const _handleClearNewPhotos = () => {
        refNewPhotos.current.forEach((vm) => URL.revokeObjectURL(vm.url))
        setNewPhotos([])
    }

    useEffect(() => {
        return () =>
            refNewPhotos.current.forEach((vm) => URL.revokeObjectURL(vm.url))
    }, [])

    const _handleAddNewPhotos = (files: File[] = []) => {
        const list = (Array.isArray(files) ? files : [files]).filter(
            (file) => file instanceof File,
        )

        setNewPhotos((prev) => [
            ...prev,
            ...list.map((file) => ({
                file,
                url: URL.createObjectURL(file),
                caption: '',
            })),
        ])
    }

    const _handleRemoveNewPhoto = (index: number) => {
        setNewPhotos((prev) => {
            if (prev[index]) URL.revokeObjectURL(prev[index].url)

            return prev.filter((_, idx) => idx !== index)
        })
    }

    const _handleCaptionNewPhoto = (index: number, caption: string) => {
        setNewPhotos((prev) =>
            prev.map((vm, idx) => (idx === index ? { ...vm, caption } : vm)),
        )
    }

    const _handleMoveNewPhoto = (from: number, to: number) => {
        setNewPhotos((prev) => moveArrayItem(prev, from, to))
    }

    // START ORDER BY DRAG & DROP
    // Index of the row that is being dragged (-1 = nothing)
    const [dragIndex, setDragIndex] = useState(-1)

    const _handleDragStart = (event, index: number) => {
        setDragIndex(index)

        event.dataTransfer.effectAllowed = 'move'
        // Firefox only starts a drag when some data is set
        event.dataTransfer.setData('text/plain', String(index))

        // Show the whole row as the dragged image, not only the handle
        const row = event.currentTarget.closest('[data-photo-row]')
        if (row) event.dataTransfer.setDragImage(row, 16, 16)
    }

    // The list is reordered while dragging over another row
    const _handleDragOverRow = (event, index: number) => {
        if (dragIndex < 0) return

        event.preventDefault()
        event.stopPropagation()
        event.dataTransfer.dropEffect = 'move'

        if (index !== dragIndex) {
            _handleMoveNewPhoto(dragIndex, index)
            setDragIndex(index)
        }
    }

    const _handleDragEnd = () => setDragIndex(-1)
    // END ORDER BY DRAG & DROP

    // START ORDER OF SAVED PHOTOS
    // null = normal view, a list = the order is being changed
    const [orderPhotos, setOrderPhotos] = useState<any[] | null>(null)
    const [orderDragIndex, setOrderDragIndex] = useState(-1)
    const [isLoadingOrder, setIsLoadingOrder] = useState(false)

    const _handleOrderStart = () => setOrderPhotos([...photos])

    const _handleOrderCancel = () => {
        setOrderPhotos(null)
        setOrderDragIndex(-1)
    }

    const _handleOrderMove = (from: number, to: number) => {
        setOrderPhotos((prev) => moveArrayItem(prev || [], from, to))
    }

    const _handleOrderDragOver = (event, index: number) => {
        if (orderDragIndex < 0) return

        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'

        if (index !== orderDragIndex) {
            _handleOrderMove(orderDragIndex, index)
            setOrderDragIndex(index)
        }
    }

    const _handleOrderSave = () => {
        setIsLoadingOrder(true)

        apiOrder(propertyId, {
            photos: (orderPhotos || []).map((vm, index) => ({
                id: vm.id,
                order: index,
            })),
        })
            .then(async (res) => {
                if (isSuccess(res)) {
                    await onSuccess?.()
                    _handleOrderCancel()
                }
            })
            .finally(() => setIsLoadingOrder(false))
    }
    // END ORDER OF SAVED PHOTOS

    // Photo waiting for the remove confirmation
    const [photoRemove, setPhotoRemove] = useState<any>(null)

    const _handleConfirmRemove = (photo: any) => {
        setPhotoRemove(photo)
        actionModal(MDPropertyPhotoRemove)
    }

    const _handleAdd = () => {
        _handleClearNewPhotos()
        actionModal(MDPropertyPhotoForm)
    }

    const _handleSubmit = async (): Promise<APIResponse> => {
        if (!newPhotos.length) {
            notifyError('Please choose at least one photo')

            return {} as APIResponse
        }

        const dataForm = buildBulkPhotoFormData(newPhotos)

        return apiUpload(propertyId, dataForm)
    }

    return (
        <>
            <div className="row mb-3 align-items-center">
                <div className="col">
                    <h5 className="fw-500 fs-16 text-neutral-100 mb-0">
                        Photos
                    </h5>
                </div>
                <div className="col-auto hstack gap-2">
                    {orderPhotos ? (
                        <>
                            <BtnPrimary
                                isOutline
                                disabled={isLoadingOrder}
                                handle={_handleOrderCancel}>
                                Cancel
                            </BtnPrimary>
                            <BtnPrimary
                                disabled={isLoadingOrder}
                                handle={_handleOrderSave}>
                                <TextIconLoading
                                    name="Save Order"
                                    isAction={isLoadingOrder}
                                />
                            </BtnPrimary>
                        </>
                    ) : (
                        <>
                            {photos?.length > 1 ? (
                                <BtnPrimary
                                    isOutline
                                    handle={_handleOrderStart}>
                                    Change Order
                                </BtnPrimary>
                            ) : null}
                            <BtnPrimary handle={_handleAdd}>Add</BtnPrimary>
                        </>
                    )}
                </div>
            </div>

            {orderPhotos ? (
                <>
                    <p className="fs-12 text-neutral-200 mb-3">
                        Drag a photo to its new position (or use the arrows),
                        then click Save Order.
                    </p>

                    <div className="row g-3">
                        {orderPhotos.map((vm, index) => (
                            <div
                                className="col-md-3"
                                key={vm.id ?? vm.url}
                                onDragOver={(event) =>
                                    _handleOrderDragOver(event, index)
                                }
                                onDrop={(event) => {
                                    event.preventDefault()
                                    setOrderDragIndex(-1)
                                }}>
                                <div
                                    draggable={!isLoadingOrder}
                                    onDragStart={(event) => {
                                        setOrderDragIndex(index)
                                        event.dataTransfer.effectAllowed =
                                            'move'
                                        // Firefox only starts a drag when some data is set
                                        event.dataTransfer.setData(
                                            'text/plain',
                                            String(index),
                                        )
                                    }}
                                    onDragEnd={() => setOrderDragIndex(-1)}
                                    style={{ cursor: 'grab' }}
                                    className={
                                        'card overflow-hidden border-neutral-400 mb-0' +
                                        (orderDragIndex === index
                                            ? ' opacity-50'
                                            : '')
                                    }>
                                    <div className="wrap-img-document use-h-120 max-h-120-px">
                                        <img
                                            src={vm.url}
                                            alt={vm.caption || ''}
                                            draggable={false}
                                            className="w-100 h-100 object-fit-cover"
                                        />
                                    </div>

                                    <div className="hstack gap-2 p-2">
                                        <span
                                            className="fs-12 fw-600 flex-shrink-0"
                                            title="Order">
                                            {index + 1}
                                        </span>
                                        <span className="fs-12 text-truncate flex-grow-1">
                                            {vm.caption || '-'}
                                        </span>
                                        <BtnMoveOrder
                                            className="flex-shrink-0"
                                            index={index}
                                            total={orderPhotos.length}
                                            onMove={_handleOrderMove}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : !isEmpty(photos) ? (
                <PreviewFileModalMultiLogic
                    dataFiles={photos}
                    dataBy="url"
                    keyDescription="caption"
                    classNameWrapImg="max-h-120-px"
                    classNameColumnPreview="col-md-3"
                    actions={{ remove: _handleConfirmRemove }}
                />
            ) : (
                <NotAvailable />
            )}

            <CreatePortalLayout>
                <ConfirmRemoveListLogic
                    id={MDPropertyPhotoRemove}
                    message="The photo will be removed from this property forever and you will not be able to retrieve it later."
                    configHandle={{
                        urlAPI: () => apiRemove(propertyId, photoRemove?.id),
                        callBack: () => onSuccess?.(),
                        emptySelect: () => setPhotoRemove(null),
                    }}
                />

                <ModalWithActionFormCRUDLogic
                    id={MDPropertyPhotoForm}
                    detail={{}}
                    title="Photos"
                    isEdit={false}
                    isScrollable
                    formRequest={{}}
                    actions={{
                        change: () => {},
                        toggleModal: () =>
                            actionModal(MDPropertyPhotoForm, true),
                    }}
                    isUseDefaultInput={false}
                    externalForm={
                        <>
                            {/* Browse, drag & drop or paste, many files at once */}
                            <FormUploadFile
                                label="Photos"
                                name="photos"
                                isMulti
                                isUseHook={false}
                                isPreview={false}
                                accept="image/*"
                                actions={{
                                    onChange: (name, newFiles) =>
                                        _handleAddNewPhotos(newFiles),
                                    // previews are made here from the files
                                    handleDataFiles: () => {},
                                }}
                            />

                            {newPhotos.length ? (
                                <>
                                    <p className="fs-12 fw-600 mt-3 mb-1">
                                        Total Photos : {newPhotos.length}
                                    </p>

                                    <p className="fs-12 text-neutral-200 mb-2">
                                        Drag the handle to change the order.
                                    </p>

                                    <div className="vstack gap-2">
                                        {newPhotos.map((vm, index) => (
                                            <div
                                                key={vm.url}
                                                data-photo-row
                                                className={
                                                    'hstack gap-2 align-items-center border border-neutral-400 rounded-2 p-2' +
                                                    (dragIndex === index
                                                        ? ' opacity-50'
                                                        : '')
                                                }
                                                onDragOver={(event) =>
                                                    _handleDragOverRow(
                                                        event,
                                                        index,
                                                    )
                                                }
                                                onDrop={(event) => {
                                                    if (dragIndex < 0) return
                                                    event.preventDefault()
                                                    event.stopPropagation()
                                                    _handleDragEnd()
                                                }}>
                                                {/* Only the handle starts a drag, so the caption stays editable */}
                                                <div
                                                    draggable
                                                    title="Drag to change the order"
                                                    className="text-neutral-200 px-1 flex-shrink-0"
                                                    style={{ cursor: 'grab' }}
                                                    onDragStart={(event) =>
                                                        _handleDragStart(
                                                            event,
                                                            index,
                                                        )
                                                    }
                                                    onDragEnd={_handleDragEnd}>
                                                    <Menu size={16} />
                                                </div>

                                                <span
                                                    className="fs-12 fw-600 text-center flex-shrink-0"
                                                    style={{ width: 20 }}
                                                    title="Order">
                                                    {index + 1}
                                                </span>

                                                <div
                                                    className="ratio ratio-1x1 bg-neutral-600 rounded-2 overflow-hidden flex-shrink-0"
                                                    style={{ width: 56 }}>
                                                    <img
                                                        src={vm.url}
                                                        alt={vm.file.name}
                                                        title={vm.file.name}
                                                        draggable={false}
                                                        className="w-100 h-100 object-fit-cover"
                                                    />
                                                </div>

                                                <input
                                                    type="text"
                                                    className="form-control form-control-sm flex-grow-1"
                                                    style={{ minWidth: 0 }}
                                                    placeholder="Caption, e.g Living room"
                                                    aria-label={
                                                        'Caption photo ' +
                                                        (index + 1)
                                                    }
                                                    value={vm.caption}
                                                    // Enter must not submit the upload by accident
                                                    onKeyDown={(event) => {
                                                        if (
                                                            event.key ===
                                                            'Enter'
                                                        ) {
                                                            event.preventDefault()
                                                        }
                                                    }}
                                                    onChange={(event) =>
                                                        _handleCaptionNewPhoto(
                                                            index,
                                                            event.target.value,
                                                        )
                                                    }
                                                />

                                                <div className="hstack gap-1 flex-shrink-0">
                                                    {newPhotos.length > 1 ? (
                                                        <BtnMoveOrder
                                                            index={index}
                                                            total={
                                                                newPhotos.length
                                                            }
                                                            onMove={
                                                                _handleMoveNewPhoto
                                                            }
                                                        />
                                                    ) : null}

                                                    <BtnCircleRemove
                                                        actions={{
                                                            remove: () =>
                                                                _handleRemoveNewPhoto(
                                                                    index,
                                                                ),
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : null}
                        </>
                    }
                    configHandle={{
                        urlAPIAdd: _handleSubmit,
                        urlAPIUpdate: null,
                        initialForm: () => {},
                        callBack: () => onSuccess?.(),
                        emptySelect: _handleClearNewPhotos,
                    }}
                />
            </CreatePortalLayout>
        </>
    )
}

export default PropertyTabPhotos
