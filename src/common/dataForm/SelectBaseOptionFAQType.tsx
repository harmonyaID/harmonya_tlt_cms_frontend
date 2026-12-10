import SelectBaseOption from '@/common/dataForm/SelectBaseOption.tsx'
import { SelectBaseOptionProps } from '@/common/dataForm/type/selectOption.type.ts'
import useDataListHook from '@/hook/base/useDataList.hook.ts'
import { apiFAQType } from '@/service/api/contentManageSetting.api.ts'

const SelectBaseOptionFAQType = (props: SelectBaseOptionProps) => {
    const { __list, __isLoading } = useDataListHook({
        urlAPI: ({ search }) =>
            apiFAQType.list({ search, page: 0 }, 'tcSelectBaseOptionFAQType'),
    })

    const onChange = props.actions?.onChange

    // Pass the selected FAQ type as the 4th argument, so callers can save its name too
    const actions = onChange
        ? {
              ...props.actions,
              onChange: (name, value, event) =>
                  onChange(
                      name,
                      value,
                      event,
                      __list.find((vm) => String(vm.id) === String(value)),
                  ),
          }
        : props.actions

    return (
        <SelectBaseOption
            {...props}
            {...(actions ? { actions } : {})}
            listStore={__list}
            disabled={__isLoading}
            isLoadingStore={__isLoading}
        />
    )
}

export default SelectBaseOptionFAQType
