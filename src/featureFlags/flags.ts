export const FLAGS = {
  NEW_SEARCH_UI: 'new_search_ui',
} as const;

export type FeatureFlag = (typeof FLAGS)[keyof typeof FLAGS];
