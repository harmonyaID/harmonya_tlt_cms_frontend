import { isEmpty } from 'lodash'
import SectionFormSEOInfo from '@/common/dataForm/SectionFormSEOInfo.tsx'
import SelectBaseOptionExpType from '@/common/dataForm/SelectBaseOptionExpType.tsx'
import PreviewFileModalLogic from '@/common/misc/PreviewFileModal.logic.tsx'
import CardDropdown from '@/component/card/CardDropdown.tsx'
import FormInput from '@/component/form/FormInput.tsx'
import FormUploadFile from '@/component/form/FormUploadFile.tsx'
import GeneralRowForm from '@/component/form/GeneralRowForm.tsx'
import FooterSubmit from '@/component/general/FooterSubmit.tsx'
import NavBreadcrumb from '@/component/general/NavBreadcrumb.tsx'
import { Loading } from '@/component/general/TextDefault.tsx'
import LoadingNotAvailable from '@/component/loading/LoadingNotAvailable.tsx'
import FormWrap from '@/component/wrapping/Form.wrap.tsx'
import { objectNavBread } from '@/config/objectNavBread.config.ts'
import { WrapFormContext } from '@/context/Form.context.tsx'
import { isLoadingAndDetail } from '@/helper/condition.helper.ts'
import useExpAreaMainForm from '@/page/experienceArea/hook/useExpAreaMainForm.hook.ts'
import boatPath from '@/path/boat.path.ts'
import experienceAreaPath from '@/path/experienceArea.path.ts'
import FormTinyMCE from '@/component/form/FormTinyMCE.tsx'
import CustomInfoForm from '@/common/dataFeature/customInformation/CustomInfoForm.tsx'
import { BtnPrimary } from '@/component/general/Button.tsx'
import SelectOptionProperty from '@/common/dataForm/SelectOptionProperty.tsx'
import SelectOptionBlog from '@/common/dataForm/SelectOptionBlog.tsx'
import SelectOptionExperienceTag from '@/common/dataForm/SelectOptionExperienceTag.tsx'
import SelectOptionExperience from '@/common/dataForm/SelectOptionExperience.tsx'
import SelectOptionExperienceType from '@/common/dataForm/SelectOptionExperienceType.tsx'
import ExpAreaCustomInfoForm from '@/page/experienceArea/component/ExpAreaCustomInfoForm.tsx'

const ExperienceAreaMainForm = ({ isEdit = false }: { isEdit?: boolean }) => {
    const {
        __formRequest,
        __isLoading,
        __pageStateDataSearch,
        __mapImage,
        __removeMapImage,

        // Detail
        __isLoadingDetail,
        __detailFormRequest,

        // Chang Form
        __setFormRequest,
        __handleChange,
        __handleChangeWithParent,

        // Banner
        __previewFeaturedImage,
        __setPreviewFeaturedImage,
        __previewBanner,
        __setPreviewBanner,
        __handleBannerRemove,

        // SEO
        __seoThumbnail,
        __setSetSEOThumbnail,
        __handleSEOThumbnailRemove,

        __handleCustomInfoAdd,
        __handleCustomInfoRemove,
        __handleCustomInfoChange,

        __listProperties,
        __handlePropertyRemove,
        __handlePropertyChoose,

        __handleChooseBlog,
        __handleBlogRemove,
        __listBlogs,
        __listTags,
        __handleTagChoose,
        __handleTagRemove,

        __listExperienceSection1,
        __handleExp1Choose,
        __handleExp1Remove,

        __listExperienceSection2,
        __handleExp2Remove,
        __handleExp2Choose,

        // Submit / Cancel
        __handleSubmit,
        __handleCancel,
    } = useExpAreaMainForm({ isEdit })

    return (
        <>
            <NavBreadcrumb
                navs={[
                    objectNavBread('Area', {
                        url: experienceAreaPath.main,
                        state: __pageStateDataSearch,
                    }),
                    objectNavBread(isEdit ? 'Edit' : 'Add'),
                ]}
            />

            {isEdit &&
            isLoadingAndDetail(__isLoadingDetail, __detailFormRequest) ? (
                <LoadingNotAvailable isLoading={__isLoadingDetail} isNotFound />
            ) : (
                <>
                    <FormWrap
                        actions={{
                            handleSubmit: () => __handleSubmit(),
                        }}
                        className="vstack gap-3">
                        <CardDropdown title="Area Information" isShow>
                            <div className="row">
                                <div className="col-md-8">
                                    <WrapFormContext
                                        formRequest={__formRequest}
                                        actions={{
                                            change: __handleChange,
                                            changePropertyOld:
                                                __handlePropertyChoose,
                                            changeBlogOld: __handleChooseBlog,
                                            changeTagsOld: __handleTagChoose,
                                            changeExperienceSection1Old:
                                                __handleExp1Choose,
                                            changeExperienceSection2Old:
                                                __handleExp2Choose,
                                        }}>
                                        <GeneralRowForm
                                            label="Form Type"
                                            isRequired>
                                            <SelectBaseOptionExpType
                                                name="experienceTypeId"
                                                isRequired
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Name" isRequired>
                                            <FormInput
                                                name="name"
                                                required
                                                placeholder="e.g JUNGUTBATU"
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Description">
                                            <FormTinyMCE
                                                name="description"
                                                placeholder="e.g Nestled along a pristine stretch of coastline in Nusa Lembongan."
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Additional Content">
                                            <FormTinyMCE
                                                name="additionalContent"
                                                placeholder="e.g Nestled along a pristine stretch of coastline in Nusa Lembongan."
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Custom Informations">
                                            <div className="vstack gap-3">
                                                {__formRequest.customInformations?.map(
                                                    (group, index) => (
                                                        <ExpAreaCustomInfoForm
                                                            key={index}
                                                            group={group}
                                                            actions={{
                                                                onChange: (
                                                                    group,
                                                                ) =>
                                                                    __handleCustomInfoChange(
                                                                        index,
                                                                        group,
                                                                    ),
                                                                onRemove: () =>
                                                                    __handleCustomInfoRemove(
                                                                        index,
                                                                    ),
                                                            }}
                                                        />
                                                    ),
                                                )}
                                            </div>

                                            <BtnPrimary
                                                type="button"
                                                isOutline
                                                className="w-100 mb-3"
                                                handle={() =>
                                                    __handleCustomInfoAdd()
                                                }>
                                                Add New Group
                                            </BtnPrimary>
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Properties">
                                            <SelectOptionProperty
                                                name="propertyIds"
                                                disabled={
                                                    __formRequest.propertyIds
                                                        .length == 9
                                                }
                                                nameOfChange="changePropertyOld"
                                                isUseHook
                                                isOnlyChoose
                                                isMulti
                                                isClearable
                                                ids={__formRequest?.propertyIds}

                                                // Layout Only Choose
                                                dataList={__listProperties}
                                                dataActions={{
                                                    remove: __handlePropertyRemove,
                                                }}
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Blogs">
                                            <SelectOptionBlog
                                                name="blogIds"
                                                disabled={
                                                    __formRequest.blogIds
                                                        ?.length == 4
                                                }
                                                nameOfChange="changeBlogOld"
                                                isUseHook
                                                isOnlyChoose
                                                isMulti
                                                isClearable
                                                ids={__formRequest?.blogIds}

                                                // Layout Only Choose
                                                dataList={__listBlogs}
                                                dataActions={{
                                                    remove: __handleBlogRemove,
                                                }}
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Tags">
                                            <SelectOptionExperienceTag
                                                name="tagIds"
                                                nameOfChange="changeTagsOld"
                                                isUseHook
                                                isOnlyChoose
                                                isMulti
                                                isClearable
                                                ids={__formRequest?.tagIds || []}
                                                dataList={__listTags}
                                                dataActions={{
                                                    remove: __handleTagRemove,
                                                }}
                                            />
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Experience Section 1">
                                            <div className="row">
                                                <div className="col-md-4">
                                                    <SelectOptionExperienceType
                                                        name="experienceSection1TypeId"
                                                        isUseHook
                                                        className="mb-lg-0 mb-2"
                                                        label="Type"
                                                    />
                                                </div>
                                                <div className="col">
                                                    <SelectOptionExperience
                                                        name="experienceSection1Ids"
                                                        label="Experience"
                                                        typeId={
                                                            __formRequest.experienceSection1TypeId
                                                        }
                                                        disabled={
                                                            __formRequest
                                                                .experienceSection1Ids
                                                                ?.length == 4
                                                        }
                                                        nameOfChange="changeExperienceSection1Old"
                                                        isUseHook
                                                        isOnlyChoose
                                                        isMulti
                                                        isClearable
                                                        ids={
                                                            __formRequest?.experienceSection1Ids
                                                        }

                                                        // Layout Only Choose
                                                        dataList={
                                                            __listExperienceSection1
                                                        }
                                                        dataActions={{
                                                            remove: __handleExp1Remove,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Experience Section 2">
                                            <div className="row">
                                                <div className="col-md-4">
                                                    <SelectOptionExperienceType
                                                        name="experienceSection2TypeId"
                                                        isUseHook
                                                        className="mb-lg-0 mb-2"
                                                        label="Type"
                                                    />
                                                </div>
                                                <div className="col">
                                                    <SelectOptionExperience
                                                        label="Experience"
                                                        name="experienceSection2Ids"
                                                        typeId={
                                                            __formRequest.experienceSection2TypeId
                                                        }
                                                        disabled={
                                                            __formRequest
                                                                .experienceSection2Ids
                                                                ?.length == 4
                                                        }
                                                        nameOfChange="changeExperienceSection2Old"
                                                        isUseHook
                                                        isOnlyChoose
                                                        isMulti
                                                        isClearable
                                                        ids={
                                                            __formRequest?.experienceSection2Ids
                                                        }

                                                        // Layout Only Choose
                                                        dataList={
                                                            __listExperienceSection2
                                                        }
                                                        dataActions={{
                                                            remove: __handleExp2Remove,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Featured Image">
                                            {__previewFeaturedImage ? (
                                                <>
                                                    <div className="pb-3">
                                                        {/*<p className="mb-2 text-neutral-100">*/}
                                                        {/*    Featured Image*/}
                                                        {/*</p>*/}

                                                        <PreviewFileModalLogic
                                                            dataUrl={__previewFeaturedImage?.toString()}
                                                            dataBy="file"
                                                            dataFile={
                                                                __previewFeaturedImage
                                                            }
                                                            isShowBtnRemove
                                                            actions={{
                                                                remove: () =>
                                                                    __handleBannerRemove(
                                                                        'featuredImage',
                                                                    ),
                                                            }}
                                                            classNameWidth="w-100 max-h-148px"
                                                        />
                                                    </div>
                                                </>
                                            ) : (
                                                <FormUploadFile
                                                    // label="Featured Image"
                                                    name="featuredImage"
                                                    required
                                                    isUseHook={false}
                                                    isPreview={false}
                                                    recommendedSize="1200 x 675px"
                                                    accept="image/*"
                                                    actions={{
                                                        onChange: (
                                                            _,
                                                            newFiles,
                                                        ) => {
                                                            const img =
                                                                new Image()
                                                            const objectUrl =
                                                                URL.createObjectURL(
                                                                    newFiles,
                                                                )

                                                            img.onload = () => {
                                                                __handleChange(
                                                                    'featuredImage',
                                                                    newFiles,
                                                                )
                                                            }

                                                            img.src = objectUrl
                                                        },
                                                        handleDataFiles: (
                                                            newDataFiles,
                                                        ) => {
                                                            __setPreviewFeaturedImage(
                                                                newDataFiles.url,
                                                            )
                                                        },
                                                    }}
                                                />
                                            )}
                                        </GeneralRowForm>

                                        <GeneralRowForm label="Banner Image">
                                            {__previewBanner ? (
                                                <>
                                                    <div className="pb-3">
                                                        <p className="mb-2 text-neutral-100">
                                                            Banner Image
                                                        </p>

                                                        <PreviewFileModalLogic
                                                            dataUrl={__previewBanner?.toString()}
                                                            dataBy="file"
                                                            dataFile={
                                                                __previewBanner
                                                            }
                                                            isShowBtnRemove
                                                            actions={{
                                                                remove: () =>
                                                                    __handleBannerRemove(
                                                                        'banner',
                                                                    ),
                                                            }}
                                                            classNameWidth="w-100 max-h-148px"
                                                        />
                                                    </div>
                                                </>
                                            ) : (
                                                <FormUploadFile
                                                    // label="Banner Image"
                                                    name="banner"
                                                    required
                                                    isUseHook={false}
                                                    isPreview={false}
                                                    accept="image/*"
                                                    recommendedSize="1620 x 275px"
                                                    actions={{
                                                        onChange: (
                                                            _,
                                                            newFiles,
                                                        ) => {
                                                            const img =
                                                                new Image()
                                                            const objectUrl =
                                                                URL.createObjectURL(
                                                                    newFiles,
                                                                )

                                                            img.onload = () => {
                                                                __handleChange(
                                                                    'banner',
                                                                    newFiles,
                                                                )
                                                            }

                                                            img.src = objectUrl
                                                        },
                                                        handleDataFiles: (
                                                            newDataFiles,
                                                        ) => {
                                                            __setPreviewBanner(
                                                                newDataFiles.url,
                                                            )
                                                        },
                                                    }}
                                                />
                                            )}
                                        </GeneralRowForm>
                                    </WrapFormContext>

                                    <WrapFormContext
                                        formRequest={__formRequest}
                                        actions={{
                                            change: __handleChange,
                                        }}>
                                        <GeneralRowForm label="Map Image">
                                            {__mapImage ? (
                                                <div className="pb-3">
                                                    <PreviewFileModalLogic
                                                        dataUrl={__mapImage}
                                                        dataBy="file"
                                                        dataFile={__mapImage}
                                                        isShowBtnRemove
                                                        actions={{
                                                            remove: __removeMapImage,
                                                        }}
                                                        classNameWidth="col-md-4"
                                                    />
                                                </div>
                                            ) : (
                                                <FormUploadFile
                                                    name="mapImage"
                                                    isUseHook={false}
                                                    recommendedSize="1975 x 623px"
                                                    classNameLayoutImage="col-md-5"
                                                    value={
                                                        __formRequest.mapImage
                                                    }
                                                    actions={{
                                                        onChange:
                                                            __handleChange,
                                                    }}
                                                />
                                            )}
                                        </GeneralRowForm>
                                    </WrapFormContext>
                                </div>
                            </div>
                        </CardDropdown>

                        <SectionFormSEOInfo
                            classNameColumn="col-md-8"
                            __formRequest={__formRequest}
                            __handleChangeWithParent={__handleChangeWithParent}

                            // SEO Thumbnail
                            __seoThumbnail={__seoThumbnail}
                            __setSetSEOThumbnail={__setSetSEOThumbnail}
                            __handleSEOThumbnailRemove={
                                __handleSEOThumbnailRemove
                            }
                        />

                        <FooterSubmit
                            isLoading={__isLoading}
                            handleCancel={() =>
                                __handleCancel(__pageStateDataSearch)
                            }
                        />
                    </FormWrap>
                </>
            )}
        </>
    )
}

export default ExperienceAreaMainForm
