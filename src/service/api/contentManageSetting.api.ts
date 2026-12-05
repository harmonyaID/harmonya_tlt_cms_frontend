import {
    _shapeMethodDel,
    _shapeMethodGet,
    _shapeMethodGetSearch,
    _shapeMethodPost,
    _shapeObjectMethodCRUD,
} from '@/service/api/_coreAPI/_config.api.ts'
import {
    SrvBlogAffiliateCRUD,
    SrvBlogCategoryCRUD,
    SrvBlogCategoryRestore,
    SrvBlogCategoryTrash,
    SrvBlogCategoryTrashWithId,
    SrvContactFormRestore,
    SrvContactFormTrash,
    SrvContactFormTrashWithId,
    SrvBlogTagCRUD,
    SrvBlogTagRestore,
    SrvBlogTagTrash,
    SrvBlogTagTrashWithId,
    SrvComponentContactFormTypeCRUD,
    SrvExperienceAreaCRUD,
    SrvExperienceAreaRestore,
    SrvExperienceAreaTrash,
    SrvExperienceAreaTrashWithId,
    SrvExperienceCategoryCRUD,
    SrvExperienceInquiryFormsCRUD,
    SrvExperienceTagCRUD,
    SrvExperienceTagRestore,
    SrvExperienceTagTrash,
    SrvExperienceTagTrashWithId,
    SrvExperienceTypeCRUD,
    SrvExperienceTypeRestore,
    SrvExperienceTypeTrash,
    SrvExperienceTypeTrashWithId,
    SrvFAQCRUD,
    SrvFAQRestore,
    SrvFAQTrash,
    SrvFAQTrashWithId,
    SrvFAQTypeCRUD,
    SrvFAQTypeRestore,
    SrvFAQTypeTrash,
    SrvFAQTypeTrashWithId,
    SrvLanguageCRUD,
    SrvMediaPartnerCRUD,
    SrvMediaPartnerRestore,
    SrvMediaPartnerTrash,
    SrvMediaPartnerTrashWithId,
    SrvTeamCRUD,
    SrvTeamRestore,
    SrvTeamTrash,
    SrvTeamTrashWithId,
    SrvTLTReviewCRUD,
    SrvTLTReviewRestore,
    SrvTLTReviewTrash,
    SrvTLTReviewTrashWithId,
    SrvTLTTestimonialCRUD,
    SrvTLTTestimonialRestore,
    SrvTLTTestimonialTrash,
    SrvTLTTestimonialTrashWithId,
    SrvWebContactFormCRUD,
    SrvComponentContactFormInquiryTypeCRUD,
    SrvOfferTag,
    SrvOfferCategory,
    SrvOfferCategoryTrash,
    SrvOfferCategoryTrashWithId,
    SrvOfferCategoryRestore,
    SrvOfferTagTrash,
    SrvOfferTagTrashWithId,
    SrvOfferTagRestore,
    SrvIslandGuideTypeCRUD,
    SrvIslandGuideTypeTrash,
    SrvIslandGuideTypeTrashWithId,
    SrvIslandGuideTypeRestore,
    SrvIslandGuideAreaRestore,
    SrvIslandGuideAreaTrashWithId,
    SrvIslandGuideAreaCRUD,
    SrvIslandGuideAreaTrash,
} from '@/service/api/_contentManageSetting.endPoint'
import {
    SrvBoatTypeRestore,
    SrvBoatTypeTrash,
    SrvBoatTypeTrashWithId,
} from '@/service/api/_boatManage.endPoint.ts'
import { SrvOfferContentCRUD } from '@/service/api/_contentManage.endPoint.ts'

export const apiLanguage = { ..._shapeObjectMethodCRUD(SrvLanguageCRUD) }

export const apiWebContactForm = {
    ..._shapeObjectMethodCRUD(SrvWebContactFormCRUD),
}

export const apiContactFormType = {
    ..._shapeObjectMethodCRUD(SrvComponentContactFormTypeCRUD),
}

export const apiContactFormInquiryType = {
    ..._shapeObjectMethodCRUD(SrvComponentContactFormInquiryTypeCRUD),
}

export const getContactFormTrash = (search: any) =>
    _shapeMethodGetSearch(SrvContactFormTrash, search)
export const permanentDeleteContactForm = (id: string | number) =>
    _shapeMethodDel(SrvContactFormTrashWithId(id))
export const restoreContactForm = (id: string | number) =>
    _shapeMethodPost(SrvContactFormRestore(id))

// Blog Setting
export const apiBlogCategory = {
    ..._shapeObjectMethodCRUD(SrvBlogCategoryCRUD),
}
export const getBlogCategoryTrash = (search: any) =>
    _shapeMethodGetSearch(SrvBlogCategoryTrash, search)
export const permanentDeleteBlogCategory = (id: string | number) =>
    _shapeMethodDel(SrvBlogCategoryTrashWithId(id))
export const restoreBlogCategory = (id: string | number) =>
    _shapeMethodPost(SrvBlogCategoryRestore(id))

export const apiBlogAffiliate = {
    ..._shapeObjectMethodCRUD(SrvBlogAffiliateCRUD),
}

export const apiBlogTag = { ..._shapeObjectMethodCRUD(SrvBlogTagCRUD) }
export const getBlogTagTrash = (search: any) =>
    _shapeMethodGetSearch(SrvBlogTagTrash, search)
export const permanentDeleteBlogTag = (id: string | number) =>
    _shapeMethodDel(SrvBlogTagTrashWithId(id))
export const restoreBlogTag = (id: string | number) =>
    _shapeMethodPost(SrvBlogTagRestore(id))

// Experience Setting
export const apiExperienceType = {
    ..._shapeObjectMethodCRUD(SrvExperienceTypeCRUD),
}
export const getExperienceTypeTrash = (search: any) =>
    _shapeMethodGetSearch(SrvExperienceTypeTrash, search)
export const permanentDeleteExperienceType = (id: string | number) =>
    _shapeMethodDel(SrvExperienceTypeTrashWithId(id))
export const restoreExperienceType = (id: string | number) =>
    _shapeMethodPost(SrvExperienceTypeRestore(id))

export const apiExperienceCategory = {
    ..._shapeObjectMethodCRUD(SrvExperienceCategoryCRUD),
}

export const apiExperienceArea = {
    ..._shapeObjectMethodCRUD(SrvExperienceAreaCRUD),
}
export const getExperienceAreaTrash = (search: any) =>
    _shapeMethodGetSearch(SrvExperienceAreaTrash, search)
export const permanentDeleteExperienceArea = (id: string | number) =>
    _shapeMethodDel(SrvExperienceAreaTrashWithId(id))
export const restoreExperienceArea = (id: string | number) =>
    _shapeMethodPost(SrvExperienceAreaRestore(id))

export const apiExperienceTag = {
    ..._shapeObjectMethodCRUD(SrvExperienceTagCRUD),
}
export const getExperienceTagTrash = (search: any) =>
    _shapeMethodGetSearch(SrvExperienceTagTrash, search)
export const permanentDeleteExperienceTag = (id: string | number) =>
    _shapeMethodDel(SrvExperienceTagTrashWithId(id))
export const restoreExperienceTag = (id: string | number) =>
    _shapeMethodPost(SrvExperienceTagRestore(id))

export const apiExperienceInquiryForm = {
    ..._shapeObjectMethodCRUD(SrvExperienceInquiryFormsCRUD),
}

// Page Setting
export const apiTLTReview = { ..._shapeObjectMethodCRUD(SrvTLTReviewCRUD) }
export const getTLTReviewTrash = (search: any) =>
    _shapeMethodGetSearch(SrvTLTReviewTrash, search)
export const permanentDeleteTLTReview = (id: string | number) =>
    _shapeMethodDel(SrvTLTReviewTrashWithId(id))
export const restoreTLTReview = (id: string | number) =>
    _shapeMethodPost(SrvTLTReviewRestore(id))

export const apiTLTTestimonial = {
    ..._shapeObjectMethodCRUD(SrvTLTTestimonialCRUD),
}
export const getTLTTestimonialTrash = (search: any) =>
    _shapeMethodGetSearch(SrvTLTTestimonialTrash, search)
export const permanentDeleteTLTTestimonial = (id: string | number) =>
    _shapeMethodDel(SrvTLTTestimonialTrashWithId(id))
export const restoreTLTTestimonial = (id: string | number) =>
    _shapeMethodPost(SrvTLTTestimonialRestore(id))

export const apiMediaPartner = {
    ..._shapeObjectMethodCRUD(SrvMediaPartnerCRUD),
}
export const getMediaPartnerTrash = (search: any) =>
    _shapeMethodGetSearch(SrvMediaPartnerTrash, search)
export const permanentDeleteMediaPartner = (id: string | number) =>
    _shapeMethodDel(SrvMediaPartnerTrashWithId(id))
export const restoreMediaPartner = (id: string | number) =>
    _shapeMethodPost(SrvMediaPartnerRestore(id))

export const apiTeam = {
    ..._shapeObjectMethodCRUD(SrvTeamCRUD),
}
export const getTeamTrash = (search: any) =>
    _shapeMethodGetSearch(SrvTeamTrash, search)
export const permanentDeleteTeam = (id: string | number) =>
    _shapeMethodDel(SrvTeamTrashWithId(id))
export const restoreTeam = (id: string | number) =>
    _shapeMethodPost(SrvTeamRestore(id))

// FAQ Setting
export const apiFAQ = { ..._shapeObjectMethodCRUD(SrvFAQCRUD) }
export const getFAQTrash = (search: any) =>
    _shapeMethodGetSearch(SrvFAQTrash, search)
export const permanentDeleteFAQ = (id: string | number) =>
    _shapeMethodDel(SrvFAQTrashWithId(id))
export const restoreFAQ = (id: string | number) =>
    _shapeMethodPost(SrvFAQRestore(id))

export const apiFAQType = { ..._shapeObjectMethodCRUD(SrvFAQTypeCRUD) }
export const getFAQTypeTrash = (search: any) =>
    _shapeMethodGetSearch(SrvFAQTypeTrash, search)
export const permanentDeleteFAQType = (id: string | number) =>
    _shapeMethodDel(SrvFAQTypeTrashWithId(id))
export const restoreFAQType = (id: string | number) =>
    _shapeMethodPost(SrvFAQTypeRestore(id))

// Offer Setting
export const apiOfferCategory = {
    ..._shapeObjectMethodCRUD(SrvOfferCategory),
}
export const getOfferCategoryTrash = (search: any) =>
    _shapeMethodGetSearch(SrvOfferCategoryTrash, search)
export const permanentDeleteOfferCategory = (id: string | number) =>
    _shapeMethodDel(SrvOfferCategoryTrashWithId(id))
export const restoreOfferCategory = (id: string | number) =>
    _shapeMethodPost(SrvOfferCategoryRestore(id))

export const apiOfferTag = { ..._shapeObjectMethodCRUD(SrvOfferTag) }
export const getOfferTagTrash = (search: any) =>
    _shapeMethodGetSearch(SrvOfferTagTrash, search)
export const permanentDeleteOfferTag = (id: string | number) =>
    _shapeMethodDel(SrvOfferTagTrashWithId(id))
export const restoreOfferTag = (id: string | number) =>
    _shapeMethodPost(SrvOfferTagRestore(id))

// Island Guide Setting
export const apiIslandGuideType = {
    ..._shapeObjectMethodCRUD(SrvIslandGuideTypeCRUD),
}
export const getIslandGuideTypeTrash = (search: any) =>
    _shapeMethodGetSearch(SrvIslandGuideTypeTrash, search)
export const permanentDeleteIslandGuideType = (id: string | number) =>
    _shapeMethodDel(SrvIslandGuideTypeTrashWithId(id))
export const restoreIslandGuideType = (id: string | number) =>
    _shapeMethodPost(SrvIslandGuideTypeRestore(id))

export const apiIslandGuideArea = {
    ..._shapeObjectMethodCRUD(SrvIslandGuideAreaCRUD),
}
export const getIslandGuideAreaTrash = (search: any) =>
    _shapeMethodGetSearch(SrvIslandGuideAreaTrash, search)
export const permanentDeleteIslandGuideArea = (id: string | number) =>
    _shapeMethodDel(SrvIslandGuideAreaTrashWithId(id))
export const restoreIslandGuideArea = (id: string | number) =>
    _shapeMethodPost(SrvIslandGuideAreaRestore(id))
