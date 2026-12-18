const rawMode = (import.meta.env.VITE_LAUNCH_MODE || 'preview').trim()
const kitFormAction = (import.meta.env.VITE_KIT_FORM_ACTION || '').trim()
const volunteerEndpoint = (import.meta.env.VITE_VOLUNTEER_ENDPOINT || '').trim()
const youtubeUrl = (import.meta.env.VITE_YOUTUBE_URL || '').trim()
const skoolUrl = (import.meta.env.VITE_SKOOL_URL || '').trim()

const isLiveMode = rawMode === 'live'

export const LAUNCH = {
  mode: rawMode,
  kitFormAction,
  volunteerEndpoint,
  youtubeUrl,
  skoolUrl,
  kitLive: isLiveMode && Boolean(kitFormAction),
  volunteerLive: isLiveMode && Boolean(volunteerEndpoint),
  youtubeLive: isLiveMode && Boolean(youtubeUrl),
  skoolLive: isLiveMode && Boolean(skoolUrl),
  isPreviewBuild: !isLiveMode || !kitFormAction || !volunteerEndpoint,
}
