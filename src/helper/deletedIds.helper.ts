/**
 * deletedIds.helper
 * ------------------------------------------------------------
 * Helpers for the "delete..." params of the edit forms.
 *
 * The API no longer removes a relation just because it is missing from the
 * request: on edit, the ids that were saved before and are no longer in the
 * form must be sent in a "delete...Ids" param (and a "delete..." flag of
 * 0 | 1 when a whole list is cleared).
 * ------------------------------------------------------------
 */

const isValidId = (id: any) => id !== undefined && id !== null && id !== ''

/**
 * Ids of a list. Each item can be an id itself or an object, in which case
 * the id is read from "key". Items without an id (not saved yet) are skipped.
 */
export const pickIds = (list: any = [], key: string = 'id'): any[] =>
    (Array.isArray(list) ? list : [])
        .map((vm) => (vm !== null && typeof vm === 'object' ? vm[key] : vm))
        .filter(isValidId)

/**
 * Ids that were saved before (savedIds) and are not in the form anymore
 * (currentIds). An id that was removed and then chosen again is not deleted.
 * 1 and '1' are the same id.
 */
export const getDeletedIds = (savedIds: any = [], currentIds: any = []) => {
    const current = new Set(pickIds(currentIds).map(String))
    const added = new Set<string>()

    return pickIds(savedIds).filter((id) => {
        const key = String(id)

        if (current.has(key) || added.has(key)) return false

        added.add(key)

        return true
    })
}

/**
 * Flag for a list that was fully cleared on edit:
 * 1 = the list had data when the form was opened and is empty now, else 0.
 */
export const getDeleteAllFlag = (
    savedList: any = [],
    currentList: any = [],
): 0 | 1 => {
    const wasFilled = Array.isArray(savedList) && savedList.length > 0
    const isCleared = !Array.isArray(currentList) || currentList.length === 0

    return wasFilled && isCleared ? 1 : 0
}
