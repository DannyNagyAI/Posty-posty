// Download all static lines together on first listen. The PWA also precaches them.
export const getClips=async()=> (await import('virtual:posty-voice')).default
