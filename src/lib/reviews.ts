/*
 * Reviews from the Reita Learning Studio Google Business Profile.
 * Copy each one exactly: displayed name, star rating and full wording. Never write or shorten one.
 * While this list is empty the homepage shows the approved reader stories in the same place.
 */
export type GoogleReview = { name: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const GOOGLE_REVIEWS: GoogleReview[] = [];
