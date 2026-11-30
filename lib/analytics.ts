export function umamiTrack(eventName: string, eventData?: umami.EventData) {
    if (typeof umami === "undefined") return;
    
    eventData ? umami.track(eventName, eventData) : umami.track(eventName);
}