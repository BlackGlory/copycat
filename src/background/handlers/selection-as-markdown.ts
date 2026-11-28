import { plainText } from './utils.js'
import { createTabClient } from '@delight-rpc/webextension'
import { IFrameAPI } from '@src/contract.js'
import { CommandHandler } from './types.js'
import { getConfig } from '@background/storage.js'
import { isntUndefined, pipeAsync } from 'extra-utils'
import { offscreen } from '@background/offscreen-client.js'
import { isntNull } from '@blackglory/prelude'

export const commandSelectionAsMarkdown: CommandHandler = async (info, tab) => {
  if (isntUndefined(tab.id)) {
    const baseURL = info.frameUrl ?? info.pageUrl ?? tab.url

    if (baseURL) {
      const config = await getConfig()
      const [tabClient, closeTabClient] = createTabClient<IFrameAPI>({
        tabId: tab.id
      , frameId: info.frameId
      })

      try {
        const html = await tabClient.getSelectionHTML()
        if (isntNull(html)) {
          return plainText(
            await pipeAsync(
              html
            , offscreen.sanitizeHTML
            , html => offscreen.formatURLsInHTML(html, baseURL, config.url)
            , html => offscreen.convertHTMLToMarkdown(html, config.markdown)
            )
          )
        }
      } finally {
        closeTabClient()
      }
    }
  }
}
