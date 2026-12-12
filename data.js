// Lease & Tell pilot properties. Source: workspace/lease-and-tell/usc-housing-catalog.md (verified Dec 9, 2026).
// No invented prices, ratings, or reviews. Only University Gateway has a published price.
const PROPERTIES = [
  { id: "birnkrant", name: "Birnkrant Residential College", type: "Dorms", area: "On campus, central", address: "642 W 34th St, Los Angeles, CA 90089", price: null },
  { id: "new-north", name: "New North Residential College", type: "Dorms", area: "On campus, central", address: "635 McCarthy Way, Los Angeles, CA 90089", price: null },
  { id: "mccarthy-honors", name: "McCarthy Honors Residential College", type: "Dorms", area: "USC Village, on campus", address: "3069 S McClintock Ave, Los Angeles, CA 90089", price: null },
  { id: "parkside-ah", name: "Parkside Arts & Humanities Residential College", type: "Dorms", area: "Parkside, southwest campus", address: "930 W 37th Pl, Los Angeles, CA 90089", price: null },
  { id: "parkside-international", name: "Parkside International Residential College", type: "Dorms", area: "Parkside, southwest campus", address: "3771 S McClintock Ave, Los Angeles, CA 90089", price: null },
  { id: "webb-tower", name: "Webb Tower", type: "Dorms", area: "On campus, West Residential College", address: "1015 W 34th St, Los Angeles, CA 90089", price: null },
  { id: "parkside-apartments", name: "Parkside Apartments", type: "Dorms", area: "Parkside, southwest campus", address: "2730 S McClintock Ave, Los Angeles, CA 90089", price: null },
  { id: "cardinal-gardens", name: "Cardinal Gardens", type: "Apartments", area: "North University Park, USC Housing", address: "3131 S McClintock Ave, Los Angeles, CA 90007", price: null },
  { id: "the-lorenzo", name: "The Lorenzo", type: "Apartments", area: "West Adams", address: "325 W Adams Blvd, Los Angeles, CA 90007", price: null },
  { id: "university-gateway", name: "University Gateway", type: "Apartments", area: "Figueroa Corridor", address: "3335 S Figueroa St, Los Angeles, CA 90007", price: "$7,200/semester per person (published USC Housing 2026-2027 rate)" },
  { id: "west-27th-place", name: "West 27th Place", type: "Apartments", area: "North of campus / Figueroa", address: "530 W 27th St, Los Angeles, CA 90007", price: null },
  { id: "the-505", name: "The 505", type: "Apartments", area: "Figueroa Corridor", address: "505 W 31st St, Los Angeles, CA 90007", price: null },
  { id: "tuscany", name: "Tuscany Apartments", type: "Apartments", area: "Figueroa Corridor", address: "3770 S Figueroa St, Los Angeles, CA 90007", price: null },
  { id: "hub-la-figueroa", name: "Hub LA Figueroa", type: "Apartments", area: "Figueroa Corridor", address: "2722 S Figueroa St, Los Angeles, CA 90007", price: null },
  { id: "shrine-collection", name: "Shrine Collection", type: "Apartments", area: "North University Park, Shrine Pl", address: "3030 Shrine Pl, Los Angeles, CA 90007", price: null }
];
const TAGS = ["Quiet space", "Social atmosphere", "Good management", "Bad management", "Clean", "Dirty", "Safe area", "Sketchy area", "Good amenities", "Bad wifi", "Close to campus", "Far walk", "Budget friendly", "Overpriced", "Good roommates vibe", "Thin walls"];
