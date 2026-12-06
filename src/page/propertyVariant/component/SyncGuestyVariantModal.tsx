import { useEffect, useState } from 'react'
import FormCheckbox from '@/component/form/FormCheckbox.tsx'
import ModalConfirm from '@/component/modal/ModalConfirm.tsx'
import {
    MDPropertyVariantSyncGuesty,
    MDPropertyVariantSyncGuestyAll,
} from '@/config/modal.config.ts'
import actionModal from '@/helper/base/actionModal.helper.ts'
import { isSuccess } from '@/helper/base/condition.helper.ts'
import {
    syncAllPropertyVariantGuesty,
    syncPropertyVariantGuesty,
} from '@/service/api/propertyVariant.api.ts'

// isAll: sync every property variant, otherwise only the given variant
const SyncGuestyVariantModal = ({
    variant = {},
    isAll = false,
    onClose,
}: {
    variant?: { id?: string | number; nickname?: string }
    isAll?: boolean
    onClose?: () => void
}) => {
    const modalId = isAll
        ? MDPropertyVariantSyncGuestyAll
        : MDPropertyVariantSyncGuesty

    const [isLoading, setIsLoading] = useState(false)
    const [isIncludePhotos, setIsIncludePhotos] = useState(false)

    // Reset the option for every selected variant
    useEffect(() => {
        setIsIncludePhotos(false)
    }, [variant?.id])

    const _handleClose = () => {
        actionModal(modalId, true)
        setIsIncludePhotos(false)
        onClose?.()
    }

    const _handleSubmit = () => {
        if (!isAll && !variant?.id) return

        setIsLoading(true)

        const formRequest: { photos: 0 | 1 } = {
            photos: isIncludePhotos ? 1 : 0,
        }

        ;(isAll
            ? syncAllPropertyVariantGuesty(formRequest)
            : syncPropertyVariantGuesty(
                  variant.id as string | number,
                  formRequest,
              )
        )
            .then((resData) => {
                if (isSuccess(resData)) _handleClose()
            })
            .finally(() => setIsLoading(false))
    }

    return (
        <ModalConfirm
            id={modalId}
            title={isAll ? 'Sync All to Guesty' : 'Sync to Guesty'}
            titleButton="Sync"
            isLoading={isLoading}
            actions={{
                handleSubmit: _handleSubmit,
                handleCancel: _handleClose,
            }}>
            <p className="mt-2 mb-3 fs-14 text-neutral-300">
                {isAll ? (
                    'Sync all property variants to Guesty.'
                ) : (
                    <>
                        Sync{' '}
                        <span className="fw-600 text-neutral-100">
                            {variant?.nickname || 'this property variant'}
                        </span>{' '}
                        to Guesty.
                    </>
                )}
            </p>

            <div className="d-flex justify-content-center mb-4">
                <FormCheckbox
                    id={isAll ? 'sync-guesty-all-photos' : 'sync-guesty-photos'}
                    name="photos"
                    label="Include Photos"
                    value={isIncludePhotos ? 1 : 0}
                    defaultChecked={isIncludePhotos}
                    change={(e) => setIsIncludePhotos(e.target.checked)}
                />
            </div>
        </ModalConfirm>
    )
}

export default SyncGuestyVariantModal
