import { useState } from 'react'
import { InfoCircle } from 'iconsax-react'

// Info icon that shows an explanation when it is hovered / focused
const InfoTooltip = ({
    text,
    size = 16,
    width = 280,
}: {
    text: string
    size?: number
    width?: number
}) => {
    const [isShow, setIsShow] = useState(false)

    return (
        <span
            className="position-relative d-inline-flex align-middle ms-1"
            tabIndex={0}
            aria-label={text}
            onMouseEnter={() => setIsShow(true)}
            onMouseLeave={() => setIsShow(false)}
            onFocus={() => setIsShow(true)}
            onBlur={() => setIsShow(false)}>
            <InfoCircle
                size={size}
                variant="Bold"
                className="text-neutral-300"
                style={{ cursor: 'help' }}
            />

            {isShow ? (
                <span
                    role="tooltip"
                    className="position-absolute start-0 bg-neutral-100 text-white rounded-2 p-2 fs-12 fw-400 shadow"
                    style={{
                        top: '100%',
                        marginTop: 6,
                        width,
                        zIndex: 1080,
                        whiteSpace: 'normal',
                        backgroundColor: '#212529',
                    }}>
                    {text}
                </span>
            ) : null}
        </span>
    )
}

export default InfoTooltip
