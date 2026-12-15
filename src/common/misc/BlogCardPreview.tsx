import { ReactNode } from 'react'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import { BtnCircleRemove } from '@/component/general/Button.tsx'
import { isToBoolean } from '@/helper/condition.helper.ts'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'

const BlogCardInfo = ({ title, children }) => (
    <div className="d-flex justify-content-between gap-2 fs-12">
        <span className="text-neutral-200">{title}</span>
        <span className="text-end text-break">{children}</span>
    </div>
)

const MAX_CATEGORY_PREVIEW = 3

// max = 0 shows everything, otherwise the rest is summarized as "+N"
const BlogCardBadges = ({
    title,
    list = [],
    max = 0,
}: {
    title: string
    list: any[]
    max?: number
}) => {
    if (!list?.length) return null

    const shown = max > 0 ? list.slice(0, max) : list
    const rest = list.slice(shown.length)

    return (
        <div>
            <p className="fs-12 text-neutral-200 mb-1">{title}</p>
            <div className="d-flex gap-1 flex-wrap">
                {shown.map((vm, index) => (
                    <BadgeStatusGeneral
                        key={vm?.id || index}
                        value={vm?.name || '-'}
                        className="text-bg-neutral-300 fw-normal"
                    />
                ))}
                {rest.length ? (
                    <span title={rest.map((vm) => vm?.name).join(', ')}>
                        <BadgeStatusGeneral
                            value={'+' + rest.length}
                            className="text-bg-neutral-300 fw-normal"
                        />
                    </span>
                ) : null}
            </div>
        </div>
    )
}

/**
 * Card preview of one blog (data shaped like the blog list API): thumbnail,
 * title, excerpt, categories, tags, author, publish date and status.
 */
const BlogCardPreview = ({
    blog = {},
    actions = {},
    extraAction = null,
}: {
    blog: Record<string, any>
    actions?: { remove?: (blog: any) => void }
    // Extra buttons shown before the remove button (e.g. change order)
    extraAction?: ReactNode
}) => (
    <div className="card border border-neutral-400 overflow-hidden position-relative flex-row align-items-start gap-3 p-3 mb-0">
        {/* Actions on the top right: order (up / down) then remove */}
        {actions.remove || extraAction ? (
            <div className="position-absolute top-0 end-0 mt-2 me-2 hstack gap-1 z-2">
                {extraAction}

                {actions.remove ? (
                    <BtnCircleRemove
                        actions={{ remove: () => actions.remove(blog) }}
                    />
                ) : null}
            </div>
        ) : null}

        {/* Square cover: plain img so it always fills the 1:1 box exactly */}
        <div
            className="ratio ratio-1x1 bg-neutral-600 flex-shrink-0 rounded-2 overflow-hidden"
            style={{ width: 140 }}>
            <img
                src={blog?.thumbnail || ImgGeneralDefault}
                alt={blog?.title || 'Blog cover'}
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
            <p className="fs-14 fw-500 mb-0 text-break">{blog?.title || '-'}</p>

            {blog?.excerpt ? (
                <p className="fs-12 text-neutral-200 mb-0 text-break">
                    {blog.excerpt}
                </p>
            ) : null}

            <BlogCardBadges
                title="Category"
                list={blog?.categories}
                max={MAX_CATEGORY_PREVIEW}
            />
            <BlogCardBadges title="Tags" list={blog?.tags} />

            <div className="vstack gap-1 pt-2 border-top border-neutral-400">
                <BlogCardInfo title="Author">
                    {blog?.author || '-'}
                </BlogCardInfo>
                <BlogCardInfo title="Published At">
                    {blog?.publishedAt || '-'}
                </BlogCardInfo>
                <BlogCardInfo title="Status Active">
                    <TextTrueOrFalse value={isToBoolean(blog?.isActive)} />
                </BlogCardInfo>
                <BlogCardInfo title="Visible">
                    <TextTrueOrFalse value={isToBoolean(blog?.visibility)} />
                </BlogCardInfo>
            </div>
        </div>
    </div>
)

export default BlogCardPreview
