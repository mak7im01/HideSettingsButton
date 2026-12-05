const addonConfig = {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    directoryName: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    name: 'HideSettingsButton',
    description: 'Скрывает иконку настроек в боковом меню Яндекс Музыки',
    version: '1.0.0',
    author: ['dobryjigrok'],
    type: 'web-addon',
    image: 'Assets/logo.png',
    banner: 'Assets/banner.png',
    libraryLogo: 'Assets/logo.png',
    tags: ['ui', 'settings', 'hide', 'navbar'],
    dependencies: [],
    allowedUrls: [],
    supportedVersions: [],
    cssScope: 'global',
    requirements: {
        minHostApi: 1,
        capabilities: ['lifecycle-v1'],
    },
}

export default addonConfig
