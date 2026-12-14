import {
    _shapeMethodGet,
    _shapeMethodGetSearch,
    _shapeMethodPost,
    _shapeMethodPut,
    _shapeObjectMethodCRUD,
} from '@/service/api/_coreAPI/_config.api.ts'
import {
    SrvLogActivity,
    SrvLogActivitySettingAction,
    SrvLogActivitySettingType,
    SrvSystemGuestyConfig,
    SrvSystemInfo,
    SrvSystemInfoCacheClear,
    SrvSystemInfoCacheConfigClear,
    SrvSystemInfoCacheOptimize,
    SrvSystemInfoCacheOptimizeClear,
    SrvSystemInfoCacheQueueRestart,
    SrvSystemInfoCacheRouteClear,
    SrvSystemInfoCacheViewClear,
    SrvSystemNotifications,
    SrvSystemNotificationStaticFirebase,
    SrvSystemNotificationStaticMailtrap,
    SrvSystemNotificationStaticPostmark,
    SrvSystemNotificationStaticProviderTypes,
    SrvSystemRedirection,
    SrvSystemTestGuestyConfig,
    SrvSystemTrackingAnalytics,
    SrvWebConfig,
    SrvWebConfigUpdate,
} from '@/service/api/_systemManagement.endPoint.ts'
import { objectPathEndPointAPI } from '@/config/base/objectPath.config.ts'

export const getWebConfig = () =>
    _shapeMethodGet(SrvWebConfig, 'tcSrvWebConfig')

export const updateWebConfig = (id, formRequest: any) =>
    _shapeMethodPut(SrvWebConfigUpdate(id), formRequest)

// Log Activity
export const getLogActivity = (formRequest) =>
    _shapeMethodGetSearch(SrvLogActivity, formRequest, 'tcSrvLogActivity')

export const getLogActivitySettingAction = (formRequest) =>
    _shapeMethodGetSearch(
        SrvLogActivitySettingAction,
        formRequest,
        'tcSrvLogActivitySettingAction',
    )

export const getLogActivitySettingType = (formRequest) =>
    _shapeMethodGetSearch(
        SrvLogActivitySettingType,
        formRequest,
        'tcSrvLogActivitySettingType',
    )

// System Info
export const getLogActivitySetting = () => _shapeMethodGet(SrvSystemInfo)

// System Clear
export const runCacheClearSI = () => _shapeMethodPost(SrvSystemInfoCacheClear)

export const runCacheInfoClearSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheConfigClear)

export const runCacheOptimizeSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheOptimize)

export const runCacheOptimizeClearSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheOptimizeClear)

export const runCacheQueueRestartSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheQueueRestart)

export const runCacheRouteClearSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheRouteClear)

export const runCacheViewClearSI = () =>
    _shapeMethodPost(SrvSystemInfoCacheViewClear)

// System Guesty
export const getGuestyConfig = () =>
    _shapeMethodGet(SrvSystemGuestyConfig, 'tcSrvSystemGuestyConfig')

export const updateGuestyConfig = (formRequest) =>
    _shapeMethodPut(SrvSystemGuestyConfig, formRequest)

export const testGuestyConfig = (formRequest = {}) =>
    _shapeMethodPost(SrvSystemTestGuestyConfig, formRequest)

// Redirections
export const apiRedirectionCRUD = _shapeObjectMethodCRUD(SrvSystemRedirection)

// Tracking Analytics
export const apiTrackingAnalyticsCRUD = _shapeObjectMethodCRUD(
    SrvSystemTrackingAnalytics,
)

// Notification
export const apiNotificationsCRUD = _shapeObjectMethodCRUD(
    SrvSystemNotifications,
    'tcSrvNotificationsCRUD',
)
export const getNotificationStaticProviderType = () =>
    _shapeMethodGet(
        SrvSystemNotificationStaticProviderTypes,
        'tcStaticProviderType',
    )
export const getNotificationStaticPostmark = () =>
    _shapeMethodGet(SrvSystemNotificationStaticPostmark, 'tcStaticPostmark')
export const getNotificationStaticFirebase = () =>
    _shapeMethodGet(SrvSystemNotificationStaticFirebase, 'tcStaticFirebase')
export const getNotificationStaticMailtrap = () =>
    _shapeMethodGet(SrvSystemNotificationStaticMailtrap, 'tcStaticMailtrap')
