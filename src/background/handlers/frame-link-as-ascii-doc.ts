import { plainText } from './utils.js'
import { createTabClient } from '@delight-rpc/webextension'
import { IFrameAPI } from '@src/contract.js'
import { getConfig } from '@background/storage.js'
import { formatURL } from '@utils/format-url.js'
import { createAsciiDocLink } from '@utils/create-ascii-doc-link.js'
import { CommandHandler } from './types.js'
import { isntUndefined } from 'extra-utils'

export const commandFrameLinkAsAsciiDoc: CommandHandler = async (info, tab) => {
  if (info.frameUrl) {
    const config = await getConfig()
    const url = formatURL(info.frameUrl, info.frameUrl, config.url)

    if (isntUndefined(tab.id) && tab.url) {
      const [tabClient, closeTabClient] = createTabClient<IFrameAPI>({
        tabId: tab.id
      , frameId: info.frameId
      })

      try {
        const title = await tabClient.getDocumentTitle()

        return plainText(createAsciiDocLink(url, title))
      } finally {
        closeTabClient()
      }
    } else {
      return plainText(createAsciiDocLink(url, tab.title))
    }
  }
}
