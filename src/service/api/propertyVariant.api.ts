import {
    _shapeMethodDel,
    _shapeMethodGet,
    _shapeMethodGetSearch,
    _shapeMethodPost,
    _shapeMethodPut,
    _shapeObjectMethodCRUD,
} from '@/service/api/_coreAPI/_config.api.ts'
import {
    SrvPropertyCRUD,
    SrvPropertyPhotosCreate,
    SrvPropertyPhotosRemove,
    SrvPropertyRestore,
    SrvPropertyTrash,
    SrvPropertyTrashWithId,
    SrvPropertyVariantCRUD,
    SrvPropertyVariantPhotosBulk,
    SrvPropertyVariantPhotosCreate,
    SrvPropertyVariantPhotosOrder,
    SrvPropertyVariantPhotosRemove,
    SrvPropertyVariantRestore,
    SrvPropertyVariantSyncGuesty,
    SrvPropertyVariantSyncGuestyAll,
    SrvPropertyVariantSyncGuestyStatus,
    SrvPropertyVariantTrash,
    SrvPropertyVariantTrashWithId,
} from '@/service/api/_property.endPoint.ts'

export const apiPropertyVariant = {
    ..._shapeObjectMethodCRUD(SrvPropertyVariantCRUD),
}

export const updatePropertyVariant = (id, formRequest) =>
    _shapeMethodPost(SrvPropertyVariantCRUD.update(id), formRequest)

export const uploadPhotosProperty = (propertyId, formRequest) =>
    _shapeMethodPost(
        SrvPropertyVariantPhotosCreate(propertyId),
        formRequest,
        true,
        '',
        true,
    )

// Upload many photos in one request (multipart)
export const uploadPhotosBulkProperty = (propertyId, formRequest) =>
    _shapeMethodPost(
        SrvPropertyVariantPhotosBulk(propertyId),
        formRequest,
        true,
        '',
        true,
    )

// Save the photo order, formRequest: { photos: [{ id, order }] }
export const orderPhotosProperty = (propertyId, formRequest) =>
    _shapeMethodPut(SrvPropertyVariantPhotosOrder(propertyId), formRequest)

export const removePhotosProperty = (propertyId, photoId) =>
    _shapeMethodDel(SrvPropertyVariantPhotosRemove(propertyId, photoId))

export const getPropertyTrash = (search: any) =>
    _shapeMethodGetSearch(SrvPropertyVariantTrash, search)

export const permanentDeleteProperty = (id: string | number) =>
    _shapeMethodDel(SrvPropertyVariantTrashWithId(id))

export const restoreProperty = (id: string | number) =>
    _shapeMethodPost(SrvPropertyVariantRestore(id))

export const getPropertyVariantSyncGuestyStatus = () =>
    _shapeMethodGet(
        SrvPropertyVariantSyncGuestyStatus,
        'tcSrvPropertyVariantSyncGuestyStatus',
    )

// photos: 1 = include photos, 0 = exclude photos
export const syncPropertyVariantGuesty = (
    variantId: string | number,
    formRequest: { photos: 0 | 1 },
) => _shapeMethodPost(SrvPropertyVariantSyncGuesty(variantId), formRequest)

export const syncAllPropertyVariantGuesty = (formRequest: { photos: 0 | 1 }) =>
    _shapeMethodPost(SrvPropertyVariantSyncGuestyAll, formRequest)
