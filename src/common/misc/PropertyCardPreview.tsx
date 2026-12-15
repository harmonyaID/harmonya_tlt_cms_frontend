import { ReactNode } from 'react'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import { BtnCircleRemove } from '@/component/general/Button.tsx'

const PropertyCardInfo = ({ title, children }) => (
    <div className="d-flex justify-content-between gap-2 fs-12">
        <span className="text-neutral-200">{title}</span>
        <span className="text-end text-break">{children}</span>
    </div>
)

const MAX_TAG_PREVIEW = 3

// Area of the property itself, or of its first address that has one
const getPropertyArea = (property: Record<string, any> = {}) =>
    property?.area?.name ||
    (property?.addresses || []).find((vm) => vm?.area?.name)?.area?.name ||
    ''

// Bathroom total from the API when it is given, otherwise counted from the
// rooms whose room type is a bathroom
const getPropertyBathCount = (property: Record<string, any> = {}) => {
    const fromAPI =
        property?.bathroomCount ?? property?.bathCount ?? property?.bathrooms

    if (typeof fromAPI === 'number' || typeof fromAPI === 'string') {
        return fromAPI
    }

    return (property?.rooms || []).filter((vm) =>
        String(vm?.roomType?.name || '')
            .toLowerCase()
            .includes('bath'),
    ).length
}

/**
 * Card preview of one property (data shaped like the property list API):
 * cover, nickname, type, tags (max 3, the rest as +N), address, area,
 * bathrooms, guests, source, unit type and status.
 */
const PropertyCardPreview = ({
    property = {},
    actions = {},
    extraAction = null,
}: {
    property: Record<string, any>
    actions?: { remove?: (property: any) => void }
    // Extra buttons shown before the remove button (e.g. change order)
    extraAction?: ReactNode
}) => {
    const tags: any[] = property?.tags || []
    const shownTags = tags.slice(0, MAX_TAG_PREVIEW)
    const restTags = tags.slice(MAX_TAG_PREVIEW)

    return (
        <div className="card border border-neutral-400 overflow-hidden position-relative flex-row align-items-start gap-3 p-3 mb-0">
            {/* Actions on the top right: order (up / down) then remove */}
            {actions.remove || extraAction ? (
                <div className="position-absolute top-0 end-0 mt-2 me-2 hstack gap-1 z-2">
                    {extraAction}

                    {actions.remove ? (
                        <BtnCircleRemove
                            actions={{ remove: () => actions.remove(property) }}
                        />
                    ) : null}
                </div>
            ) : null}

            {/* Square cover: plain img so it always fills the 1:1 box exactly */}
            <div
                className="ratio ratio-1x1 bg-neutral-600 flex-shrink-0 rounded-2 overflow-hidden"
                style={{ width: 140 }}>
                <img
                    src={property?.coverPhoto || ImgGeneralDefault}
                    alt={property?.nickname || 'Property cover'}
                    loading="lazy"
                    className="w-100 h-100 object-fit-cover"
                    onError={(e) => {
                        if (!e.currentTarget.src.endsWith(ImgGeneralDefault)) {
                            e.currentTarget.src = ImgGeneralDefault
                        }
                    }}
                />
            </div>

            <div
                className="vstack gap-2 flex-grow-1"
                style={{
                    minWidth: 0,
                    // room for the buttons on the top right
                    paddingRight: extraAction ? 96 : actions.remove ? 40 : 0,
                }}>
                <div className="hstack flex-wrap gap-2">
                    <p className="fs-14 fw-500 mb-0 text-break">
                        {property?.nickname || property?.name || '-'}
                    </p>

                    {property?.type?.name ? (
                        <div className="fs-12 py-0 px-2 rounded-pill bg-tint-500">
                            {property.type.name}
                        </div>
                    ) : null}
                </div>

                {/* Tags badges, below the name */}
                {tags.length ? (
                    <div className="d-flex gap-1 flex-wrap align-items-center">
                        {shownTags.map((tag, index) => (
                            <BadgeStatusGeneral
                                key={tag?.id || index}
                                value={tag?.name || '-'}
                                className="text-bg-neutral-300 fw-normal"
                            />
                        ))}

                        {restTags.length ? (
                            <span
                                title={restTags
                                    .map((tag) => tag?.name)
                                    .join(', ')}>
                                <BadgeStatusGeneral
                                    value={'+' + restTags.length}
                                    className="text-bg-neutral-300 fw-normal"
                                />
                            </span>
                        ) : null}
                    </div>
                ) : null}

                {property?.address ? (
                    <p className="fs-12 text-neutral-200 mb-0 text-break">
                        {property.address}
                    </p>
                ) : null}

                <div className="vstack gap-1 pt-2 border-top border-neutral-400">
                    <PropertyCardInfo title="Area">
                        {getPropertyArea(property) || '-'}
                    </PropertyCardInfo>
                    <PropertyCardInfo title="Bathrooms">
                        {getPropertyBathCount(property) || '-'}
                    </PropertyCardInfo>
                    <PropertyCardInfo title="Guests">
                        {property?.occupancy || '-'}
                    </PropertyCardInfo>
                    <PropertyCardInfo title="Source">
                        {property?.sourceType?.name || '-'}
                    </PropertyCardInfo>
                    <PropertyCardInfo title="Unit Type">
                        {property?.unitType?.name || '-'}
                    </PropertyCardInfo>
                    <PropertyCardInfo title="Status">
                        {property?.status?.name || '-'}
                    </PropertyCardInfo>
                </div>
            </div>
        </div>
    )
}

export default PropertyCardPreview
