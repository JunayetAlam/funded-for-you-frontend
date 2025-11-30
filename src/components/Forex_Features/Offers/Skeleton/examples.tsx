/**
 * Offer Skeleton Components Usage Examples
 *
 * These skeleton loaders match the design of the offer cards and can be used
 * while data is being fetched.
 */

import { OfferCardSkeleton, OfferListSkeleton } from "./index";

// Example 1: Single Offer Card Skeleton
// Use this when loading a single offer card
function SingleOfferExample() {
  return <OfferCardSkeleton />;
}

// Example 2: Single Offer Card with Tag
// Use this for the first card in an accordion that shows additional offers
function SingleOfferWithTagExample() {
  return <OfferCardSkeleton showTag={true} />;
}

// Example 3: Single Offer Card without Black Holes
// Use this for cards that don't need the decorative black holes
function SingleOfferWithoutBlackHolesExample() {
  return <OfferCardSkeleton hideBlackHoles={true} />;
}

// Example 4: List of Offer Cards (Default 3 cards)
// Use this when loading a list of offer cards
function OfferListDefaultExample() {
  return <OfferListSkeleton />;
}

// Example 5: Custom Number of Offer Cards
// Specify the number of skeleton cards to display
function OfferListCustomCountExample() {
  return <OfferListSkeleton count={5} />;
}

// Example 6: Offer List with Tags
// Use this when all cards in the list should show tags
function OfferListWithTagsExample() {
  return <OfferListSkeleton count={4} showTag={true} />;
}

// Example 7: Practical Usage in a Component
function OffersPageExample() {
  const isLoading = true; // Your loading state
  const offers: any[] = []; // Your offers data

  return (
    <div>
      {isLoading ? (
        <OfferListSkeleton count={3} />
      ) : (
        offers.map((offer: any) => (
          // Your actual offer card component
          <div key={offer.id}>{/* SingleOffer component */}</div>
        ))
      )}
    </div>
  );
}

export {
  OfferListCustomCountExample,
  OfferListDefaultExample,
  OfferListWithTagsExample,
  OffersPageExample,
  SingleOfferExample,
  SingleOfferWithoutBlackHolesExample,
  SingleOfferWithTagExample,
};
