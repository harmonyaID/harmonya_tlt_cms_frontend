import { ReactNode } from 'react'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import { BtnCircleRemove } from '@/component/general/Button.tsx'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'
import { isToBoolean } from '@/helper/condition.helper.ts'

const MAX_TAG_PREVIEW = 3

const ExperienceCardInfo = ({ title, children }) => (
    <div className="d-flex justify-content-between gap-2 fs-12">
        <span className="text-neutral-200">{title}</span>
        <span className="text-end text-break">{children}</span>
    </div>
)

/**
 * Card preview of one experience (data shaped like the experience list API):
 * thumbnail, name, type, tags, area, open hours, contacts and status.
 */
const ExperienceCardPreview = ({
    experience = {},
    actions = {},
    extraAction = null,
}: {
    experience: Record<string, any>
    actions?: { remove?: (experience: any) => void }
    // Extra buttons shown before the remove button (e.g. change order)
    extraAction?: ReactNode
}) => {
    const tags: any[] = Array.isArray(experience?.tags) ? experience.tags : []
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
                            actions={{
                                remove: () => actions.remove(experience),
                            }}
                        />
                    ) : null}
                </div>
            ) : null}

            {/* Square cover */}
            <div
                className="ratio ratio-1x1 bg-neutral-600 flex-shrink-0 rounded-2 overflow-hidden"
                style={{ width: 140 }}>
                <img
                    src={experience?.thumbnail || ImgGeneralDefault}
                    alt={experience?.name || 'Experience cover'}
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
                <div className="hstack gap-2 flex-wrap">
                    <p className="fs-14 fw-500 mb-0 text-break">
                        {experience?.name || '-'}
                    </p>

                    {experience?.type?.name ? (
                        <BadgeStatusGeneral
                            value={experience.type.name}
                            className="text-bg-neutral-300 fw-normal"
                        />
                    ) : null}
                </div>

                {tags.length ? (
                    <div className="d-flex gap-1 flex-wrap">
                        {shownTags.map((vm, index) => (
                            <BadgeStatusGeneral
                                key={vm?.id || index}
                                value={vm?.name || '-'}
                                className="text-bg-neutral-300 fw-normal"
                            />
                        ))}
                        {restTags.length ? (
                            <span
                                title={restTags
                                    .map((vm) => vm?.name)
                                    .join(', ')}>
                                <BadgeStatusGeneral
                                    value={'+' + restTags.length}
                                    className="text-bg-neutral-300 fw-normal"
                                />
                            </span>
                        ) : null}
                    </div>
                ) : null}

                <div className="vstack gap-1 pt-2 border-top border-neutral-400">
                    <ExperienceCardInfo title="Area">
                        {experience?.area?.name || '-'}
                    </ExperienceCardInfo>
                    <ExperienceCardInfo title="Open Hours">
                        {experience?.openHours || '-'}
                    </ExperienceCardInfo>
                    <ExperienceCardInfo title="Whatsapp">
                        {experience?.contactInfo?.whatsapp ||
                            experience?.whatsapp ||
                            '-'}
                    </ExperienceCardInfo>
                    <ExperienceCardInfo title="Instagram">
                        {experience?.instagram || '-'}
                    </ExperienceCardInfo>
                    <ExperienceCardInfo title="Website">
                        {experience?.website || '-'}
                    </ExperienceCardInfo>
                    <ExperienceCardInfo title="Status Active">
                        <TextTrueOrFalse
                            value={isToBoolean(experience?.isActive)}
                        />
                    </ExperienceCardInfo>
                </div>
            </div>
        </div>
    )
}

export default ExperienceCardPreview
