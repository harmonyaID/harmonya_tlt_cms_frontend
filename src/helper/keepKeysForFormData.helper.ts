import { isArray, isPlainObject } from 'lodash'

/**
 * keepKeysForFormData
 * ------------------------------------------------------------
 * A form sent as multipart/form-data cannot carry null, an empty array or an
 * empty object: axios skips those keys, so they never reach the API and the
 * saved data only has part of its keys.
 *
 * This returns a copy where those values become '' (deeply), so every key of
 * the data is still sent.
 * ------------------------------------------------------------
 */
const keepKeysForFormData = (value: any): any => {
    if (value === null || value === undefined) return ''

    if (isArray(value)) {
        return value.length ? value.map(keepKeysForFormData) : ''
    }

    if (isPlainObject(value)) {
        const keys = Object.keys(value)

        if (!keys.length) return ''

        return keys.reduce((result, key) => {
            result[key] = keepKeysForFormData(value[key])
            return result
        }, {})
    }

    return value
}

export default keepKeysForFormData
