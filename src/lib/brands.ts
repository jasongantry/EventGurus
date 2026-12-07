export type Brand = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  displayUrl: string;
  logo: { src: string; width: number; height: number };
};

export const brands: Brand[] = [
  {
    name: "Get Loose",
    tagline: "Your party planning hub",
    description:
      "A market leader in hens and bucks parties since 2014, with a huge network of venues, boats, entertainers, activities and transport. Our party planners help every group build a package that's uniquely theirs.",
    url: "https://www.getloose.com.au/",
    displayUrl: "getloose.com.au",
    logo: { src: "/brands/get-loose.png", width: 800, height: 117 },
  },
  {
    name: "Easy Boat Hire",
    tagline: "Private boat charters",
    description:
      "Party boats, luxury yachts and large function boats for any occasion. Our event coordinators help clients choose the right boat and put together catering and entertainment to suit their budget.",
    url: "https://www.easyboathire.com.au/",
    displayUrl: "easyboathire.com.au",
    logo: { src: "/brands/easy-boat-hire.png", width: 800, height: 144 },
  },
  {
    name: "Party Hero",
    tagline: "Australia's party & event marketplace",
    description:
      "A marketplace connecting people planning parties and events with the suppliers who make them happen – search by category, location and event type to find the right fit.",
    url: "https://partyhero.com.au/",
    displayUrl: "partyhero.com.au",
    logo: { src: "/brands/party-hero.png", width: 973, height: 108 },
  },
];
