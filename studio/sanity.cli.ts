import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'n2qb0nmq',
    dataset: 'production'
  },
  deployment: {
    appId: 'dsyx6sggqm46y38iossere88',

    autoUpdates: true,
  },
})
