import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { BtnCircle } from '@/component/general/Button.tsx'

// Returns a new array with the item at "from" moved to "to"
export const moveArrayItem = <T,>(list: T[] = [], from: number, to: number) => {
    if (to < 0 || to >= list.length || from === to) return list

    const newList = [...list]
    const [item] = newList.splice(from, 1)
    newList.splice(to, 0, item)

    return newList
}

/**
 * Up / down buttons to change the position of one item in an ordered list.
 * onMove receives the current index and the index to move to.
 */
const BtnMoveOrder = ({
    index,
    total,
    onMove,
    className = '',
}: {
    index: number
    total: number
    onMove: (from: number, to: number) => void
    className?: string
}) => (
    <div className={'hstack gap-1 ' + className}>
        <BtnCircle
            className="btn-sm bg-neutral-500 border border-neutral-400"
            isDisabled={index === 0}
            action={{ onClick: () => onMove(index, index - 1) }}>
            <span title="Move up" className="d-inline-flex">
                <ArrowUp2 size="16" />
            </span>
        </BtnCircle>

        <BtnCircle
            className="btn-sm bg-neutral-500 border border-neutral-400"
            isDisabled={index === total - 1}
            action={{ onClick: () => onMove(index, index + 1) }}>
            <span title="Move down" className="d-inline-flex">
                <ArrowDown2 size="16" />
            </span>
        </BtnCircle>
    </div>
)

export default BtnMoveOrder
