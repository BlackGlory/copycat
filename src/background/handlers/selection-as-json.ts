import { plainText } from './utils.js'
import { createTabClient } from '@delight-rpc/webextension'
import { IFrameAPI } from '@src/contract.js'
import { CommandHandler } from './types.js'
import { isntUndefined } from 'extra-utils'

export const commandSelectionAsJSON: CommandHandler = async (info, tab) => {
  if (isntUndefined(tab.id)) {
    const [tabClient, closeTabClient] = createTabClient<IFrameAPI>({
      tabId: tab.id
    , frameId: info.frameId
    })

    try {
      const text = await tabClient.getSelectionText()

      return plainText(JSON.stringify((text)))
    } finally {
      closeTabClient()
    }
  }
}
