import SelectOptionPagedChoose, {
    SelectOptionPagedChooseProps,
} from '@/common/dataForm/SelectOptionPagedChoose.tsx'
import BlogCardPreview from '@/common/misc/BlogCardPreview.tsx'
import { apiBlogContent } from '@/service/api/contentManage.api.ts'

// Blog select with server search & paged options, chosen blogs shown as cards
const SelectOptionBlogPaged = (props: SelectOptionPagedChooseProps) => (
    <SelectOptionPagedChoose
        id="select-blog-paged"
        {...props}
        urlAPI={apiBlogContent.list}
        tokenCancel="tcBlogSelectPaged"
        title="Blog"
        titlePlural="Blogs"
        getLabel={(blog) => blog?.title}
        renderItem={(blog, remove, orderAction) => (
            <BlogCardPreview
                blog={blog}
                actions={{ remove }}
                extraAction={orderAction}
            />
        )}
    />
)

export default SelectOptionBlogPaged
