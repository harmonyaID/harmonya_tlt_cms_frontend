import { useEffect, useState } from 'react'
import { isEmpty } from 'lodash'
import HorizontalLoopDataLogic from '@/common/list/HorizontalLoopData.logic.tsx'
import { BtnPrimary } from '@/component/general/Button.tsx'
import LoadingNotAvailable from '@/component/loading/LoadingNotAvailable.tsx'
import OffCanvasGeneral from '@/component/offCanvas/OffCanvasGeneral.tsx'
import { objectListDetail } from '@/config/objectList.config.ts'
import { OCPropertyVariantSyncGuesty } from '@/config/offCanvas.config.ts'
import { formatDateTimeByTlt } from '@/helper/actionFormatDate.helper.ts'
import useDataDetailHook from '@/hook/base/useDataDetail.hook.ts'
import { getPropertyVariantSyncGuestyStatus } from '@/service/api/propertyVariant.api.ts'

const POLLING_INTERVAL = 5000

type SyncGuestyStatus = {
    running?: boolean
    total?: number
    synced?: number
    failed?: number
    finishedAt?: string | null
}

// openKey: increase on every open request, so the data is fetched again
const SyncGuestyOffCanvas = ({ openKey }: { openKey: number }) => {
    const [isOpen, setIsOpen] = useState(false)

    const { __detail, __isLoading, __actionReload } =
        useDataDetailHook<SyncGuestyStatus>({
            urlAPI: () => getPropertyVariantSyncGuestyStatus(),
            triggerBy: openKey,
            isAutoGet: openKey > 0,
        })

    useEffect(() => {
        if (openKey > 0) setIsOpen(true)
    }, [openKey])

    useEffect(() => {
        const el = document.getElementById(OCPropertyVariantSyncGuesty)
        const onHidden = () => setIsOpen(false)
        el?.addEventListener('hidden.bs.offcanvas', onHidden)
        return () => el?.removeEventListener('hidden.bs.offcanvas', onHidden)
    }, [])

    // Auto refresh while the sync is still running
    useEffect(() => {
        if (!isOpen || !__detail?.running) return

        const timer = setInterval(() => __actionReload(), POLLING_INTERVAL)
        return () => clearInterval(timer)
    }, [isOpen, __detail?.running])

    const total = Number(__detail?.total || 0)
    const synced = Number(__detail?.synced || 0)
    const failed = Number(__detail?.failed || 0)
    const percent =
        total > 0
            ? Math.min(100, Math.round(((synced + failed) / total) * 100))
            : 0

    return (
        <OffCanvasGeneral
            id={OCPropertyVariantSyncGuesty}
            title="Sync Guesty"
            width="480px"
            isCloseAnywhere>
            {isEmpty(__detail) && __isLoading ? (
                <LoadingNotAvailable isLoading={__isLoading} />
            ) : (
                <div className="vstack gap-4">
                    <HorizontalLoopDataLogic
                        config={{
                            titleColumn: 'col-5',
                            contentColumn: 'col-7',
                        }}
                        list={[
                            objectListDetail('Total', total),
                            objectListDetail('Synced', synced),
                            objectListDetail(
                                'Failed',
                                failed > 0 ? (
                                    <span className="text-danger fw-600">
                                        {failed}
                                    </span>
                                ) : (
                                    failed
                                ),
                            ),
                            objectListDetail(
                                'Finished At',
                                formatDateTimeByTlt(__detail?.finishedAt),
                            ),
                        ]}
                    />

                    {total > 0 ? (
                        <div>
                            <div className="d-flex justify-content-between fs-13 text-neutral-300 mb-1">
                                <span>Progress</span>
                                <span>{percent}%</span>
                            </div>
                            <div className="progress" style={{ height: 8 }}>
                                <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{ width: percent + '%' }}
                                />
                            </div>
                        </div>
                    ) : null}

                    <BtnPrimary
                        isOutline
                        isLoading={__isLoading}
                        handle={() => __actionReload()}>
                        Refresh
                    </BtnPrimary>
                </div>
            )}
        </OffCanvasGeneral>
    )
}

export default SyncGuestyOffCanvas
