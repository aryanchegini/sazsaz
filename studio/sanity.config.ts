import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

// Project ID comes from studio/.env (SANITY_STUDIO_PROJECT_ID). Copy
// .env.example to .env and paste the ID from sanity.io/manage after you
// create the project. Dataset defaults to "production".
const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? '';
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production';

export default defineConfig({
  name: 'sazsaz',
  title: 'Saz Saz',
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
