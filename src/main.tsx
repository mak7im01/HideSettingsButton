import { defineAddon } from '@pulsesync/addon-sdk'

import addonConfig from '../addon.config.mjs'

const STYLE_ID = 'hide-settings-button-style'

export default defineAddon({
    id: addonConfig.id,
    name: addonConfig.name,

    start() {
        // Inject CSS to hide the settings nav element
        const style = document.createElement('style')
        style.id = STYLE_ID
        // The settings button is a <nav aria-label="Настройки"> element
        style.textContent = `nav[aria-label="Настройки"] { display: none !important; }`
        document.head.appendChild(style)

        return () => {
            document.getElementById(STYLE_ID)?.remove()
        }
    },
})
