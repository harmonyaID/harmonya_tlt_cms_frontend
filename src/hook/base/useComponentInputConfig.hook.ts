import { ChangeEvent } from 'react'
import _ from 'lodash'
import { eventChange } from '@/helper/base/actionEvent.helper.ts'
import { ChangeEventCallbackInput, ContextInput } from '../type/hook.type'

const useComponentInputConfigHook = (
    ctx: ContextInput,
    onChange: ChangeEventCallbackInput | null,
    propsName: string,
    propsValue: any,
) => {
    const ctxValue = !_.isEmpty(ctx.__value)
        ? ctx.__value[propsName]
        : undefined

    // 0 is a real value (order 0, discount 0, ...), it must not be treated as
    // empty: otherwise the input stays blank on edit and "0" cannot be typed
    const dataValue =
        (ctxValue || ctxValue === 0) && _.isNull(onChange)
            ? ctxValue
            : propsValue

    const _handleChange: any = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = eventChange(event)

        // The form context is used even while its data is still empty
        // (e.g. a section / item with no value yet), otherwise the input
        // cannot be typed in until another field fills that data first
        _.isFunction(ctx.__handleChange) && _.isNull(onChange)
            ? ctx.__handleChange(name, value, event)
            : !_.isNull(onChange)
              ? onChange(name, value, event)
              : null
    }

    return {
        dataValue,
        handleChange: _handleChange,
    }
}

export default useComponentInputConfigHook
