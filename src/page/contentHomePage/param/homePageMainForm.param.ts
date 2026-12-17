// SECTION 3 FORM
export const initSECTION3TabParam = {
    tabName: '',
    items: [],
}

export const initSECTION3TabsItemParam = {
    image: '',
    title: '',
    description: '',
    buttonText: '',
    buttonLink: '',
}

// Property type option is only for the ACCOMMODATION tab
export const initSECTION3AccommodationItemParam = {
    ...initSECTION3TabsItemParam,
    propertyTypeId: '',
    propertyTypeName: '',
    tags: [],
}

export const isSECTION3AccommodationTab = (tabName: any = '') =>
    String(tabName || '')
        .trim()
        .toUpperCase() === 'ACCOMMODATION'

// SECTION 4 FORM
export const initSECTION4ItemParam = {
    image: '',
    title: '',
    description: '',
    buttonText: '',
    buttonLink: '',
}

// SECTION 5 FORM
export const initSECTION5SlideParam = {
    background: '',
    buttonLink: '',
    buttonText: '',
    content: '',
    label: '',
}

// SECTION 7 FORM
export const MAX_SECTION7_ITEMS = 4

export const initSECTION7ItemParam = {
    title: '',
    description: '',
    icon: '',
}
