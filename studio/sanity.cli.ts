import { defineCliConfig } from 'sanity/cli';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? '';
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production';

export default defineCliConfig({
  api: { projectId, dataset },
  // Studio deploys to https://<name>.sanity.studio via `npx sanity deploy`.
  studioHost: 'sazsaz',
  deployment: {
    appId: 'att5br6ryqm7y9ps9m2mj7l3',
  },
});
