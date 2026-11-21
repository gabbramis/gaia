export const blackFridayEndsAt = Date.parse('2026-11-30T03:00:00Z');

export function shouldShowBlackFridayCampaign() {
  return Date.now() < blackFridayEndsAt;
}
