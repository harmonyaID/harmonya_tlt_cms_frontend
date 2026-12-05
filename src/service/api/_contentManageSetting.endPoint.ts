import { objectPathEndPointAPI } from '@/config/base/objectPath.config'
import { SrvWithFeature } from '@/service/api/type/config.type.ts'

const baseAPI: any = String(import.meta.env.VITE_BASE_API)

export const SrvLanguageCRUD: SrvWithFeature = objectPathEndPointAPI(
    baseAPI + '/languages',
)

const baseAPIContactForm = baseAPI + '/website-contact-forms'
export const SrvWebContactFormCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPIContactForm)
export const SrvContactFormTrash = baseAPIContactForm + '/trash'
export const SrvContactFormTrashWithId = (id: string | number = ''): string =>
    baseAPIContactForm + '/trash/' + id
export const SrvContactFormRestore = (id: string | number = ''): string =>
    baseAPIContactForm + '/trash/' + id + '/restore'

// Component
export const SrvComponentContactFormTypeCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPI + '/components/contact-form-types')

export const SrvComponentContactFormInquiryTypeCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPI + '/components/contact-form-inquiry-types')

// Contain Blog Setting
const baseAPIBlogCategory = baseAPI + '/blogs/categories'
export const SrvBlogCategoryCRUD = objectPathEndPointAPI(baseAPIBlogCategory)
export const SrvBlogCategoryTrash = baseAPIBlogCategory + '/trash'
export const SrvBlogCategoryTrashWithId = (id: string | number = ''): string =>
    baseAPIBlogCategory + '/trash/' + id
export const SrvBlogCategoryRestore = (id: string | number = ''): string =>
    baseAPIBlogCategory + '/trash/' + id + '/restore'

const baseAPIBlogAffiliate = baseAPI + '/blogs/affiliates'
export const SrvBlogAffiliateCRUD = objectPathEndPointAPI(baseAPIBlogAffiliate)

const baseAPIBlogTag = baseAPI + '/blogs/tags'
export const SrvBlogTagCRUD = objectPathEndPointAPI(baseAPIBlogTag)
export const SrvBlogTagTrash = baseAPIBlogTag + '/trash'
export const SrvBlogTagTrashWithId = (id: string | number = ''): string =>
    baseAPIBlogTag + '/trash/' + id
export const SrvBlogTagRestore = (id: string | number = ''): string =>
    baseAPIBlogTag + '/trash/' + id + '/restore'

// Contain Experiences Setting
const baseAPIExperienceType = baseAPI + '/experiences/types'
export const SrvExperienceTypeCRUD = objectPathEndPointAPI(
    baseAPIExperienceType,
)
export const SrvExperienceTypeTrash = baseAPIExperienceType + '/trash'
export const SrvExperienceTypeTrashWithId = (
    id: string | number = '',
): string => baseAPIExperienceType + '/trash/' + id
export const SrvExperienceTypeRestore = (id: string | number = ''): string =>
    baseAPIExperienceType + '/trash/' + id + '/restore'

export const SrvExperienceCategoryCRUD = objectPathEndPointAPI(
    baseAPI + '/experiences/categories',
)

const baseAPIExperienceArea = baseAPI + '/experiences/areas'
export const SrvExperienceAreaCRUD = objectPathEndPointAPI(
    baseAPIExperienceArea,
)
export const SrvExperienceAreaTrash = baseAPIExperienceArea + '/trash'
export const SrvExperienceAreaTrashWithId = (
    id: string | number = '',
): string => baseAPIExperienceArea + '/trash/' + id
export const SrvExperienceAreaRestore = (id: string | number = ''): string =>
    baseAPIExperienceArea + '/trash/' + id + '/restore'

const baseAPIExperienceTag = baseAPI + '/experiences/tags'
export const SrvExperienceTagCRUD = objectPathEndPointAPI(baseAPIExperienceTag)
export const SrvExperienceTagTrash = baseAPIExperienceTag + '/trash'
export const SrvExperienceTagTrashWithId = (id: string | number = ''): string =>
    baseAPIExperienceTag + '/trash/' + id
export const SrvExperienceTagRestore = (id: string | number = ''): string =>
    baseAPIExperienceTag + '/trash/' + id + '/restore'

export const SrvExperienceInquiryFormsCRUD = objectPathEndPointAPI(
    baseAPI + '/experiences/inquiry-forms',
)

// Content Page Setting
const baseAPITLTReview = baseAPI + '/tlt-reviews'
export const SrvTLTReviewCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPITLTReview)
export const SrvTLTReviewTrash = baseAPITLTReview + '/trash'
export const SrvTLTReviewTrashWithId = (id: string | number = ''): string =>
    baseAPITLTReview + '/trash/' + id
export const SrvTLTReviewRestore = (id: string | number = ''): string =>
    baseAPITLTReview + '/trash/' + id + '/restore'

const baseAPITLTTestimonial = baseAPI + '/tlt-testimonials'
export const SrvTLTTestimonialCRUD: SrvWithFeature = objectPathEndPointAPI(
    baseAPITLTTestimonial,
)
export const SrvTLTTestimonialTrash = baseAPITLTTestimonial + '/trash'
export const SrvTLTTestimonialTrashWithId = (
    id: string | number = '',
): string => baseAPITLTTestimonial + '/trash/' + id
export const SrvTLTTestimonialRestore = (id: string | number = ''): string =>
    baseAPITLTTestimonial + '/trash/' + id + '/restore'

const baseAPIMediaPartner = baseAPI + '/media-partners'
export const SrvMediaPartnerCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPIMediaPartner)
export const SrvMediaPartnerTrash = baseAPIMediaPartner + '/trash'
export const SrvMediaPartnerTrashWithId = (id: string | number = ''): string =>
    baseAPIMediaPartner + '/trash/' + id
export const SrvMediaPartnerRestore = (id: string | number = ''): string =>
    baseAPIMediaPartner + '/trash/' + id + '/restore'

const baseAPITeam = baseAPI + '/teams'
export const SrvTeamCRUD: SrvWithFeature = objectPathEndPointAPI(baseAPITeam)
export const SrvTeamTrash = baseAPITeam + '/trash'
export const SrvTeamTrashWithId = (id: string | number = ''): string =>
    baseAPITeam + '/trash/' + id
export const SrvTeamRestore = (id: string | number = ''): string =>
    baseAPITeam + '/trash/' + id + '/restore'

// Content FAQ Setting
const baseAPIFAQ = baseAPI + '/faqs'
export const SrvFAQCRUD: SrvWithFeature = objectPathEndPointAPI(baseAPIFAQ)
export const SrvFAQTrash = baseAPIFAQ + '/trash'
export const SrvFAQTrashWithId = (id: string | number = ''): string =>
    baseAPIFAQ + '/trash/' + id
export const SrvFAQRestore = (id: string | number = ''): string =>
    baseAPIFAQ + '/trash/' + id + '/restore'

const baseAPIFAQType = baseAPIFAQ + '/types'
export const SrvFAQTypeCRUD: SrvWithFeature =
    objectPathEndPointAPI(baseAPIFAQType)
export const SrvFAQTypeTrash = baseAPIFAQType + '/trash'
export const SrvFAQTypeTrashWithId = (id: string | number = ''): string =>
    baseAPIFAQType + '/trash/' + id
export const SrvFAQTypeRestore = (id: string | number = ''): string =>
    baseAPIFAQType + '/trash/' + id + '/restore'

//Content Offer Setting
const baseAPIOfferTag = baseAPI + '/offers/tags'
export const SrvOfferTag = objectPathEndPointAPI(baseAPIOfferTag)
export const SrvOfferTagTrash = baseAPIOfferTag + '/trash'
export const SrvOfferTagTrashWithId = (id: string | number = ''): string =>
    baseAPIOfferTag + '/trash/' + id
export const SrvOfferTagRestore = (id: string | number = ''): string =>
    baseAPIOfferTag + '/trash/' + id + '/restore'

const baseAPIOfferCategory = baseAPI + '/offers/categories'
export const SrvOfferCategory = objectPathEndPointAPI(baseAPIOfferCategory)
export const SrvOfferCategoryTrash = baseAPIOfferCategory + '/trash'
export const SrvOfferCategoryTrashWithId = (id: string | number = ''): string =>
    baseAPIOfferCategory + '/trash/' + id
export const SrvOfferCategoryRestore = (id: string | number = ''): string =>
    baseAPIOfferCategory + '/trash/' + id + '/restore'

// Content Island Guide Setting
const baseAPIIslandGuideType = baseAPI + '/island-guides/types'
export const SrvIslandGuideTypeCRUD = objectPathEndPointAPI(
    baseAPIIslandGuideType,
)
export const SrvIslandGuideTypeTrash = baseAPIIslandGuideType + '/trash'
export const SrvIslandGuideTypeTrashWithId = (
    id: string | number = '',
): string => baseAPIIslandGuideType + '/trash/' + id
export const SrvIslandGuideTypeRestore = (id: string | number = ''): string =>
    baseAPIIslandGuideType + '/trash/' + id + '/restore'

const baseAPIIslandGuideArea = baseAPI + '/island-guides/areas'
export const SrvIslandGuideAreaCRUD = objectPathEndPointAPI(
    baseAPIIslandGuideArea,
)
export const SrvIslandGuideAreaTrash = baseAPIIslandGuideArea + '/trash'
export const SrvIslandGuideAreaTrashWithId = (
    id: string | number = '',
): string => baseAPIIslandGuideArea + '/trash/' + id
export const SrvIslandGuideAreaRestore = (id: string | number = ''): string =>
    baseAPIIslandGuideArea + '/trash/' + id + '/restore'
