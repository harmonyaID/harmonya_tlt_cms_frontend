import { ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import BtnMoveOrder, {
    moveArrayItem,
} from '@/component/general/BtnMoveOrder.tsx'
import SelectOption from '@/component/form/SelectOption.tsx'
import keepKeysForFormData from '@/helper/keepKeysForFormData.helper.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'

const PAGE_LIMIT = 20
const SEARCH_DELAY = 400

export interface SelectOptionPagedChooseProps {
    id?: string
    label?: string
    className?: string
    placeholder?: string
    disabled?: boolean

    // Chosen data, listed below the select and hidden from the options
    dataList?: any[]
    // 0 = no limit
    max?: number

    actions?: {
        choose?: (data: any) => void
        remove?: (data: any) => void
        // When given, the chosen data can be reordered (up / down buttons);
        // receives the whole list in its new order
        reorder?: (newList: any[]) => void
    }
}

interface SelectOptionPagedChooseConfig {
    // Paged list API (the "list" of an API object)
    urlAPI: (search: any, tokenCancel?: string) => Promise<any>
    tokenCancel: string
    // Name shown in the texts, e.g. "Blog" / "Blogs"
    title: string
    titlePlural: string
    getLabel: (data: any) => string
    // Preview of one chosen data.
    // orderAction: the up / down buttons, to place next to the remove button
    renderItem: (
        data: any,
        remove: (data: any) => void,
        orderAction: ReactNode,
    ) => ReactNode
}

/**
 * Select that searches on the server and loads the options page by page
 * (next page when the option list is scrolled to the bottom), so it stays
 * light even with a large number of data. The chosen data are kept by the
 * parent (dataList) and previewed below the select.
 */
const SelectOptionPagedChoose = ({
    id = 'select-paged-choose',
    label = '',
    className = '',
    placeholder = '',
    disabled = false,
    dataList = [],
    max = 0,
    actions = {},

    urlAPI,
    tokenCancel,
    title,
    titlePlural,
    getLabel,
    renderItem,
}: SelectOptionPagedChooseProps & SelectOptionPagedChooseConfig) => {
    const [options, setOptions] = useState<any[]>([])
    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)
    const [isHasMore, setIsHasMore] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    // Nothing is requested until the select is opened for the first time
    const [isOpened, setIsOpened] = useState(false)

    // Ignore the response of a request that is no longer the latest one
    const requestId = useRef(0)

    const _getData = (passPage: number, passSearch: string) => {
        const currentRequest = ++requestId.current

        setIsLoading(true)

        urlAPI(
            { search: passSearch, page: passPage, limit: PAGE_LIMIT },
            tokenCancel,
        )
            .then((res) => {
                if (currentRequest !== requestId.current) return

                setIsLoading(false)

                if (isSuccess(res)) {
                    const newList: any[] = res?.result || []
                    const pagination: any = res?.pagination || {}
                    const totalPages =
                        pagination?.totalPages ?? pagination?.totalPage

                    setOptions((prev) =>
                        passPage === 1 ? newList : [...prev, ...newList],
                    )
                    setPage(passPage)
                    setIsHasMore(
                        totalPages
                            ? passPage < totalPages
                            : newList.length >= PAGE_LIMIT,
                    )
                }
            })
            .catch(() => {
                if (currentRequest === requestId.current) setIsLoading(false)
            })
    }

    // First open & every search change: start again from page 1
    useEffect(() => {
        if (!isOpened) return

        const timeout = setTimeout(
            () => _getData(1, search),
            search ? SEARCH_DELAY : 0,
        )

        return () => clearTimeout(timeout)
    }, [isOpened, search])

    const _handleLoadMore = () => {
        if (!isLoading && isHasMore) _getData(page + 1, search)
    }

    const chosenIds = useMemo(() => dataList.map((vm) => vm?.id), [dataList])

    const isMax = max > 0 && dataList.length >= max

    const selectOptions = useMemo(
        () =>
            options
                .filter((vm) => !chosenIds.includes(vm.id))
                .map((vm) => ({ value: vm.id, label: getLabel(vm), data: vm })),
        [options, chosenIds],
    )

    return (
        <>
            <SelectOption
                id={id}
                className={className}
                label={label}
                placeholder={
                    placeholder || 'Type to search ' + title.toLowerCase()
                }
                disabled={disabled || isMax}
                options={selectOptions}
                onChange={(option) => {
                    // keep every key of the API data when the form is sent
                    // as multipart (null / empty values would be dropped)
                    if (option?.data && !isMax) {
                        actions.choose?.(keepKeysForFormData(option.data))
                    }
                }}
                others={{
                    // chosen data are listed below, keep the select empty
                    value: null,
                    isLoading,
                    // searching is done by the API
                    filterOption: () => true,
                    onMenuOpen: () => setIsOpened(true),
                    onMenuScrollToBottom: _handleLoadMore,
                    onInputChange: (value, { action }) => {
                        if (action === 'input-change') setSearch(value)
                        if (action === 'menu-close') setSearch('')
                    },
                    loadingMessage: () => 'Loading...',
                    noOptionsMessage: () =>
                        isLoading
                            ? 'Loading...'
                            : 'No ' + title.toLowerCase() + ' found',
                }}
            />

            {dataList?.length ? (
                <>
                    <p className="fs-12 mb-2 fw-600">
                        Total {titlePlural} : {dataList.length}
                        {max > 0 ? ' / ' + max : ''}
                    </p>
                    <div className="row g-3 mb-4">
                        {dataList.map((vm, index) => (
                            <div className="col-12" key={vm?.id || index}>
                                {renderItem(
                                    vm,
                                    (data) => actions.remove?.(data),
                                    actions.reorder && dataList.length > 1 ? (
                                        <BtnMoveOrder
                                            index={index}
                                            total={dataList.length}
                                            onMove={(from, to) =>
                                                actions.reorder(
                                                    moveArrayItem(
                                                        dataList,
                                                        from,
                                                        to,
                                                    ),
                                                )
                                            }
                                        />
                                    ) : null,
                                )}
                            </div>
                        ))}
                    </div>
                </>
            ) : null}
        </>
    )
}

export default SelectOptionPagedChoose
