import { objectPathMenu } from '@/config/base/objectPath.config.js'
import { experienceSetting } from '@/path/experienceManage.path.ts'

const experienceTagPath = {
    ...objectPathMenu(experienceSetting.default + '/tag'),
}

export default experienceTagPath
