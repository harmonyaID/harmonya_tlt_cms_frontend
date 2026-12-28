import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import TableThemeLogic from '@/common/table/TableTheme.logic.tsx'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import {
    TblLineFirstPrimary,
    TblPointData,
} from '@/component/general/TablePartial.tsx'
import TextTrueOrFalse from '@/component/general/TextTrueOrFalse.tsx'
import { isToBoolean } from '@/helper/condition.helper.ts'

const MAX_TAG_PREVIEW = 3

// Compact table of the experiences saved on a property (detail page)
const PropertyExperienceTable = ({ list = [] }: { list: any[] }) => (
    <div className="row overflow-y position-relative">
        <div className="col-md-12 table-responsive-md">
            <TableThemeLogic
                isLoading={false}
                isNoWrap
                ths={['Name', 'Info.', 'Tags', 'Contact', 'Status Active']}
                tds={list}>
                {list.map((vm, index) => {
                    const tags: any[] = Array.isArray(vm?.tags) ? vm.tags : []
                    const restTags = tags.slice(MAX_TAG_PREVIEW)

                    return (
                        <tr key={vm?.id || index}>
                            <td>
                                <div className="hstack gap-3 align-items-center">
                                    <img
                                        src={vm?.thumbnail || ImgGeneralDefault}
                                        alt={vm?.name || 'Experience cover'}
                                        loading="lazy"
                                        className="avatar-46 rounded object-fit-cover flex-shrink-0"
                                        onError={(e) => {
                                            if (
                                                !e.currentTarget.src.endsWith(
                                                    ImgGeneralDefault,
                                                )
                                            ) {
                                                e.currentTarget.src =
                                                    ImgGeneralDefault
                                            }
                                        }}
                                    />

                                    <div>
                                        <TblLineFirstPrimary
                                            value={vm?.name || '-'}
                                        />

                                        <TblPointData title="Area">
                                            {vm?.area?.name || '-'}
                                        </TblPointData>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <TblPointData title="Type">
                                    {vm?.type?.name || '-'}
                                </TblPointData>

                                <TblPointData title="Open Hours">
                                    {vm?.openHours || '-'}
                                </TblPointData>
                            </td>
                            <td>
                                {tags.length ? (
                                    <div className="d-flex gap-1 flex-wrap">
                                        {tags
                                            .slice(0, MAX_TAG_PREVIEW)
                                            .map((tag, tagIdx) => (
                                                <BadgeStatusGeneral
                                                    key={tag?.id || tagIdx}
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
                                                    value={
                                                        '+' + restTags.length
                                                    }
                                                    className="text-bg-neutral-300 fw-normal"
                                                />
                                            </span>
                                        ) : null}
                                    </div>
                                ) : (
                                    '-'
                                )}
                            </td>
                            <td>
                                <TblPointData title="Whatsapp">
                                    {vm?.contactInfo?.whatsapp ||
                                        vm?.whatsapp ||
                                        '-'}
                                </TblPointData>

                                <TblPointData title="Instagram">
                                    {vm?.instagram || '-'}
                                </TblPointData>
                            </td>
                            <td>
                                <TextTrueOrFalse
                                    value={isToBoolean(vm?.isActive)}
                                />
                            </td>
                        </tr>
                    )
                })}
            </TableThemeLogic>
        </div>
    </div>
)

export default PropertyExperienceTable
