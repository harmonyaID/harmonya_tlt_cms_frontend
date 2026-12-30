import { ReactNode } from 'react'

// Badge for the fields that are synced with Guesty
// (list of fields: report/Property_Variant_Guesty_Sync_Mapping.pdf)
export const BadgeFromGuesty = () => {
    return (
        <span
            className="badge text-bg-tint-500 fs-12 fw-400 rounded-pill align-middle"
            title="This field is synced with Guesty">
            From Guesty
        </span>
    )
}

// Label of an input + the "From Guesty" badge
const LabelFromGuesty = ({
    label,
    isShow = true,
}: {
    label: ReactNode
    isShow?: boolean
}) => {
    if (!isShow) return <>{label}</>

    return (
        // Wraps to the next line when there is no room, so the gaps keep the
        // label and the badge apart in both directions
        <span
            className="d-inline-flex flex-wrap align-items-center"
            style={{ columnGap: 8, rowGap: 4 }}>
            <span>{label}</span>

            <BadgeFromGuesty />
        </span>
    )
}

// Feature names that are synced with Guesty (bedrooms, beds, bathrooms)
const GUESTY_FEATURE_NAMES = [
    'bedroom',
    'bedrooms',
    'bed',
    'beds',
    'bathroom',
    'bathrooms',
]

export const isFeatureFromGuesty = (name: any = '') =>
    GUESTY_FEATURE_NAMES.includes(String(name).trim().toLowerCase())

export default LabelFromGuesty
