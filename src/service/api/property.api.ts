import {
    _shapeMethodDel,
    _shapeMethodGetSearch,
    _shapeMethodPost,
    _shapeMethodPut,
    _shapeObjectMethodCRUD,
} from '@/service/api/_coreAPI/_config.api.ts'
import {
    SrvPropertyContactFormCRUD,
    SrvPropertyCRUD,
    SrvPropertyInquiryCRUD,
    SrvPropertyPhotosBulk,
    SrvPropertyPhotosCreate,
    SrvPropertyPhotosOrder,
    SrvPropertyPhotosRemove,
    SrvPropertyRestore,
    SrvPropertyReviewCRUD,
    SrvPropertyReviewsRestore,
    SrvPropertyReviewsTrash,
    SrvPropertyReviewsTrashWithId,
    SrvPropertyTrash,
    SrvPropertyTrashWithId,
} from '@/service/api/_property.endPoint.ts'

export const apiProperty = {
    ..._shapeObjectMethodCRUD(SrvPropertyCRUD),
}
export const updateProperty = (id, formRequest) =>
    _shapeMethodPost(SrvPropertyCRUD.update(id), formRequest)

export const uploadPhotosProperty = (propertyId, formRequest) =>
    _shapeMethodPost(
        SrvPropertyPhotosCreate(propertyId),
        formRequest,
        true,
        '',
        true,
    )

// Upload many photos in one request (multipart)
export const uploadPhotosBulkProperty = (propertyId, formRequest) =>
    _shapeMethodPost(
        SrvPropertyPhotosBulk(propertyId),
        formRequest,
        true,
        '',
        true,
    )

// Save the photo order, formRequest: { photos: [{ id, order }] }
export const orderPhotosProperty = (propertyId, formRequest) =>
    _shapeMethodPut(SrvPropertyPhotosOrder(propertyId), formRequest)

export const removePhotosProperty = (propertyId, photoId) =>
    _shapeMethodDel(SrvPropertyPhotosRemove(propertyId, photoId))

export const getPropertyTrash = (search: any) =>
    _shapeMethodGetSearch(SrvPropertyTrash, search)

export const permanentDeleteProperty = (id: string | number) =>
    _shapeMethodDel(SrvPropertyTrashWithId(id))

export const restoreProperty = (id: string | number) =>
    _shapeMethodPost(SrvPropertyRestore(id))

export const apiPropertyReviews = {
    ..._shapeObjectMethodCRUD(SrvPropertyReviewCRUD),
}

export const getPropertyReviewsTrash = (search: any) =>
    _shapeMethodGetSearch(SrvPropertyReviewsTrash, search)

export const permanentDeletePropertyReviews = (id: string | number) =>
    _shapeMethodDel(SrvPropertyReviewsTrashWithId(id))

export const restorePropertyReviews = (id: string | number) =>
    _shapeMethodPost(SrvPropertyReviewsRestore(id))

// Property Inquiry
export const apiPropertyInquiryCRUD = {
    ..._shapeObjectMethodCRUD(SrvPropertyInquiryCRUD),
}

// Property Contact Form
export const apiPropertyContactFormCRUD = {
    ..._shapeObjectMethodCRUD(SrvPropertyContactFormCRUD),
}
