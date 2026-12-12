import TableThemeLogic from '@/common/table/TableTheme.logic.tsx'
import { TblLineFirstPrimary } from '@/component/general/TablePartial.tsx'
import { BoxImage } from '@/component/general/Image.tsx'
import {
    BtnCircleDetail,
    BtnCircleEdit,
    BtnCircleRemove,
} from '@/component/general/Button.tsx'
import { isShowPagination } from '@/helper/base/condition.helper.ts'
import Pagination from '@/component/general/Pagination.tsx'
import { configDefaultPagination } from '@/config/pagination.config.ts'
import { BadgeStatusGeneral } from '@/component/general/Badge.tsx'
import TrashActionButtons from '@/common/dataFeature/trash/TrashActionButtons.tsx'

const MAX_TAG_PREVIEW = 4

const ExpTypeTable = ({
    isTrash = false,
    __isLoading,
    __list,
    __pagination,
    actions,
}: {
    isTrash?: boolean
    __isLoading: boolean
    __list: any[]
    __pagination: any
    actions: {
        __handleToDetail?: (id) => void
        __handleChooseRemove?: (id) => void
        __handleToEdit?: (id) => void
        __actionPagination: (page, search?: any) => void
        __handleChoosePermanentRemove?: (data: any) => void
        __handleChooseRestore?: (data: any) => void
        __handleChooseDetail?: (data: any) => void
    }
}) => {
    return (
        <>
            <div className="row overflow-y position-relative">
                <div className="col-md-12">
                    <TableThemeLogic
                        isLoading={__isLoading}
                        isNoWrap
                        ths={[
                            // {
                            //     content: 'Area',
                            //     className: 'max-w-200px',
                            // },
                            'Order',
                            'Name',
                            { content: 'Tags', className: 'max-w-300px' },
                            'Featured Image',
                            'Banner',
                            // 'Description',
                            '',
                        ]}
                        tds={__list}>
                        {__list.map((vm, index) => {
                            return (
                                <tr
                                    key={index}
                                    // onClick={(e) => {
                                    //     e.stopPropagation()
                                    //     __handleChooseDetail(vm)
                                    // }}
                                    // title="Preview Detail"
                                    // className="cursor-pointer"
                                >
                                    <td>{vm?.order ?? 0}</td>
                                    <td>
                                        <TblLineFirstPrimary
                                            value={vm?.name || ''}
                                        />
                                    </td>
                                    <td className="max-w-300px text-wrap">
                                        {vm?.tags?.length ? (
                                            <div className="d-inline-flex gap-2 flex-wrap">
                                                {vm.tags
                                                    .slice(0, MAX_TAG_PREVIEW)
                                                    .map((tag, tagIndex) => (
                                                        <BadgeStatusGeneral
                                                            value={
                                                                tag?.name || '-'
                                                            }
                                                            className="text-bg-neutral-300 fw-normal"
                                                            key={tagIndex}
                                                        />
                                                    ))}
                                                {vm.tags.length >
                                                MAX_TAG_PREVIEW ? (
                                                    <span
                                                        title={vm.tags
                                                            .slice(
                                                                MAX_TAG_PREVIEW,
                                                            )
                                                            .map(
                                                                (tag) =>
                                                                    tag?.name,
                                                            )
                                                            .join(', ')}>
                                                        <BadgeStatusGeneral
                                                            value={`+${vm.tags.length - MAX_TAG_PREVIEW}`}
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
                                        <BoxImage
                                            isSizeDefault={true}
                                            src={vm.featuredImage}
                                        />
                                    </td>
                                    <td>
                                        <BoxImage
                                            isSizeDefault={true}
                                            src={vm.banner}
                                        />
                                    </td>
                                    {/*<td>*/}
                                    {/*    {vm.description ? (*/}
                                    {/*        <RenderHtml*/}
                                    {/*            html={vm.description}*/}
                                    {/*        />*/}
                                    {/*    ) : (*/}
                                    {/*        '-'*/}
                                    {/*    )}*/}
                                    {/*</td>*/}
                                    <td>
                                        <div className="hstack gap-2 justify-content-end">
                                            {isTrash ? (
                                                <TrashActionButtons
                                                    selected={vm}
                                                    actions={{
                                                        restore:
                                                            actions?.__handleChooseRestore,
                                                        permanentRemove:
                                                            actions?.__handleChoosePermanentRemove,
                                                    }}
                                                />
                                            ) : (
                                                <>
                                                    <BtnCircleRemove
                                                        actions={{
                                                            remove: (e) => {
                                                                e.stopPropagation()
                                                                actions?.__handleChooseRemove(
                                                                    vm,
                                                                )
                                                            },
                                                        }}
                                                    />

                                                    <BtnCircleEdit
                                                        title="Edit Data"
                                                        actions={{
                                                            edit: (e) => {
                                                                e.stopPropagation()
                                                                actions?.__handleToEdit(
                                                                    vm.id,
                                                                )
                                                            },
                                                        }}
                                                    />

                                                    <BtnCircleDetail
                                                        actions={{
                                                            onClick: (e) => {
                                                                e.stopPropagation()
                                                                actions?.__handleChooseDetail(
                                                                    vm,
                                                                )
                                                            },
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </TableThemeLogic>
                </div>
            </div>

            {isShowPagination(__isLoading, __list, __pagination) ? (
                <Pagination
                    onMove={(step) => actions?.__actionPagination(step)}
                    className="mt-2"
                    pagination={configDefaultPagination(
                        __pagination,
                        'totalPage',
                    )}
                />
            ) : null}
        </>
    )
}

export default ExpTypeTable
