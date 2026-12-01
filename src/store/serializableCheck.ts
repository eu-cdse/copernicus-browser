// Redux state and actions should be plain JSON. The paths below are KNOWN exceptions that have not been
// converted yet (follow-up of #1050) - everything else is checked by Redux Toolkit's serializableCheck
// middleware, which logs a console error in development when a non-serializable value is stored.
//
// Do not add new entries to hide a new violation: store a primitive instead (e.g. an ISO string rather
// than a Moment, a key rather than a function, `L.latLngBounds` -> `boundsToJson` from
// utils/leafletBounds.utils). Remove entries as the fields are converted.
//
// Keep the entries as narrow as possible: a state path ignores itself and everything below it, and an
// ignored action skips the check for its whole payload. Prefer the specific field over the whole slice.

// State paths: dot-notation strings, or RegExp where only the leaves of a list item are exceptions.
export const SERIALIZABLE_CHECK_IGNORED_PATHS: (string | RegExp)[] = [
  // Moment objects
  'timelapse.fromTime',
  'timelapse.toTime',
  // timelapse pins (added from the visualization panel): only their time range and data fusion timespans
  /^timelapse\.pins\.\d+\.(fromTime|toTime)$/,
  /^timelapse\.pins\.\d+\.dataFusion\.\d+\.timespan(\.|$)/,
  'visualization.fromTime',
  'visualization.toTime',
  'searchResults.searchFormData',
  // compared layers: only their time range and data fusion timespans are Moments, not the whole layer
  /^compare\.comparedLayers\.\d+\.(fromTime|toTime)$/,
  /^compare\.comparedLayers\.\d+\.dataFusion\.\d+\.timespan(\.|$)/,
  // Moment / Date objects in data fusion `timespan` (ensureCorrectDataFusionFormat builds moment.utc values
  // for pins, share links and URLs; the default Sentinel-2 highlight uses Date objects). Pins hold them in
  // `pins.items[].item.dataFusion`; the rest of a pin is plain (constructPinFromProps stores ISO strings).
  'visualization.dataFusion',
  /^pins\.items\.\d+\.item\.dataFusion\.\d+\.timespan(\.|$)/,
  // functions / callbacks
  'compare.compareMode',
  'resultsSection.sortState',
  'searchResults.searchResult.next',
  // theme `name` is a translated function (name: () => t`...`) in the mode and user-instance lists only;
  // the URL and RRD lists are plain and stay checked
  'themes.themesLists.mode',
  'themes.themesLists.user_instances',
  'modal.params',
  // AbortController instances
  'productDownload.cancelTokens',
  // React elements
  'floatingPanelNotification.notificationMsg',
];

// Paths inside an action. Only the Redux Toolkit default is kept: these apply to EVERY action type, so
// anything else here would silence a future action that carries a non-serializable value. Actions that
// legitimately carry the exceptions above are listed individually in SERIALIZABLE_CHECK_IGNORED_ACTIONS.
// (Setting this option replaces the default, so `meta.arg` is restored explicitly.)
export const SERIALIZABLE_CHECK_IGNORED_ACTION_PATHS: string[] = ['meta.arg', 'meta.baseQueryMeta'];

// Whole actions (their payload is not checked) whose payload carries the exceptions above.
export const SERIALIZABLE_CHECK_IGNORED_ACTIONS: string[] = [
  // Moment values
  'timelapse/setFromTime',
  'timelapse/setToTime',
  'timelapse/addPin',
  'visualization/setVisualizationTime',
  // catch-all setter (many callers): carries Moments in fromTime/toTime and data fusion timespans. The
  // state check above is the backstop for every other field it sets.
  'visualization/setVisualizationParams',
  'compare/addToCompare',
  'compare/addComparedLayers',
  'compare/restoreComparedLayers',
  'searchResults/setSearchFormData',
  // data fusion timespans (Moment / Date) inside pins
  'pins/updateItems',
  'pins/updatePinsByType',
  // functions / callbacks
  'compare/setCompareMode',
  // theme `name` is a translated function in the mode and user-instance lists (the URL and RRD lists are plain)
  'themes/setModeThemesList',
  'themes/setUserInstancesThemesList',
  'resultsSection/setSortState',
  'searchResults/setSearchResult',
  'modal/addModal',
  // AbortController
  'productDownload/setCancelToken',
  // React element
  'floatingPanelNotification/setFloatingPanelNotification',
];

export const serializableCheckOptions = {
  ignoredPaths: SERIALIZABLE_CHECK_IGNORED_PATHS,
  ignoredActionPaths: SERIALIZABLE_CHECK_IGNORED_ACTION_PATHS,
  ignoredActions: SERIALIZABLE_CHECK_IGNORED_ACTIONS,
};
