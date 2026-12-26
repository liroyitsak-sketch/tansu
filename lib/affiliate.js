// Provider-specific approved item links can be added here, not used by scoring.
// Candidate IDs -> { amazon: "https://...", awin: "https://...", rakuten: "...", cj: "..." }
export const approvedLinks = {};
export function retailerLink(candidate,provider="amazon") {
  const approved=approvedLinks[candidate.id]?.[provider];
  if(approved)return approved;
  const q=new URLSearchParams({k:candidate.name});
  if(process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG)q.set("tag",process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG);
  return "https://www.amazon.com/s?"+q;
}
