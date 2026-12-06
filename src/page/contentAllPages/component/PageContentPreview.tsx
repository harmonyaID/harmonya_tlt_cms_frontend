import { ReactNode } from 'react'
import RCImage from 'rc-image'
import { isArray, isEmpty, isPlainObject, startCase } from 'lodash'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import HorizontalLoopDataLogic from '@/common/list/HorizontalLoopData.logic.tsx'
import PreviewEmbedMap from '@/component/general/PreviewEmbedMap.tsx'
import TinyMCERenderer from '@/component/general/TinyMCERenderer.tsx'
import { objectListDetail } from '@/config/objectList.config.ts'

const RICH_TEXT_KEYS = ['description', 'vsDescription', 'content']
const MAP_KEYS = ['linkEmbedMap']

const isImageKey = (key: string) =>
    /(image|icon)$/i.test(key) || key.toLowerCase() === 'file'

const isEmptyValue = (value: any) =>
    value === null ||
    value === undefined ||
    value === '' ||
    (typeof value === 'object' && isEmpty(value))

// Section key: SECTION1 -> Section 1, SubSection1 -> Sub Section 1
const labelOf = (key: string | number) =>
    typeof key === 'number'
        ? '#' + (key + 1)
        : startCase(String(key).replace(/(\D)(\d+)$/, '$1 $2'))

const parseContent = (content: any) => {
    if (typeof content === 'string') {
        const text = content.trim()
        if (text.startsWith('{') || text.startsWith('[')) {
            try {
                return JSON.parse(text)
            } catch {
                return content
            }
        }
    }
    return content
}

const extractMapSrc = (value: string) =>
    value.match(/src=["']([^"']+)["']/)?.[1] || value

const RenderImage = ({ src }: { src: string }) => (
    <div className="wp-img-preview" style={{ maxWidth: 280 }}>
        <RCImage
            src={src}
            alt="Preview File"
            fallback={ImgGeneralDefault}
            className="data-img data-img-contain"
        />
    </div>
)

const renderValue = (key: string | number, value: any): ReactNode => {
    if (isEmptyValue(value)) return '-'

    if (isArray(value)) {
        return (
            <div className="vstack gap-3">
                {value.map((item, index) => (
                    <div
                        className="border rounded-2 p-3"
                        key={index}>
                        <div className="fw-600 fs-13 text-neutral-300 mb-2">
                            {labelOf(index)}
                        </div>
                        {renderValue(index, item)}
                    </div>
                ))}
            </div>
        )
    }

    if (isPlainObject(value)) {
        return <ObjectPreview data={value} />
    }

    if (typeof key === 'string') {
        const text = String(value)

        if (isImageKey(key)) return <RenderImage src={text} />

        if (MAP_KEYS.includes(key)) {
            return (
                <PreviewEmbedMap
                    src={extractMapSrc(text)}
                    isDefaultHeight={false}
                    className="ratio ratio-21x9"
                />
            )
        }

        if (RICH_TEXT_KEYS.includes(key)) {
            // Plain text (textarea) keeps its line breaks, HTML renders as is
            return /<[a-z][\s\S]*>/i.test(text) ? (
                <TinyMCERenderer content={text} />
            ) : (
                <div className="pre-line text-break">{text}</div>
            )
        }

        return <span className="text-break">{text}</span>
    }

    return <span className="text-break">{String(value)}</span>
}

const ObjectPreview = ({ data }: { data: Record<string, any> }) => (
    <HorizontalLoopDataLogic
        list={Object.entries(data).map(([key, value]) =>
            objectListDetail(labelOf(key), renderValue(key, value)),
        )}
    />
)

const PageContentPreview = ({ content }: { content: any }) => {
    const data = parseContent(content)

    if (isEmptyValue(data)) return null

    // Page without template: content is a rich text
    if (!isPlainObject(data)) {
        return (
            <HorizontalLoopDataLogic
                list={[
                    objectListDetail(
                        'Content',
                        <TinyMCERenderer content={data} />,
                    ),
                ]}
            />
        )
    }

    return (
        <div className="vstack gap-4">
            {Object.entries(data).map(([sectionKey, sectionValue]) => (
                <div
                    key={sectionKey}
                    className="border-top pt-4">
                    <div className="fw-600 fs-16 text-neutral-100 mb-3">
                        {labelOf(sectionKey)}
                    </div>
                    {isPlainObject(sectionValue) ? (
                        <ObjectPreview data={sectionValue as any} />
                    ) : (
                        renderValue(sectionKey, sectionValue)
                    )}
                </div>
            ))}
        </div>
    )
}

export default PageContentPreview
