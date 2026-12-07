export type Brand = {
  name: string;
  description: string;
  url: string;
  displayUrl: string;
  logo: { src: string; width: number; height: number };
};

export const brands: Brand[] = [
  {
    name: "Get Loose",
    description:
      "A market leader in parties for all occasions since 2014, with a huge network of venues, boats, entertainers, activities and transport. Our party planners help every group build a package that's uniquely theirs.",
    url: "https://www.getloose.com.au/",
    displayUrl: "getloose.com.au",
    logo: { src: "/brands/get-loose.png", width: 800, height: 117 },
  },
  {
    name: "Easy Boat Hire",
    description:
      "Party boats, luxury yachts and large function boats for any occasion. Our event coordinators help clients choose the right boat and put together catering and entertainment to suit their budget.",
    url: "https://www.easyboathire.com.au/",
    displayUrl: "easyboathire.com.au",
    logo: { src: "/brands/easy-boat-hire.png", width: 800, height: 144 },
  },
  {
    name: "Party Hero",
    description:
      "A marketplace connecting people planning parties and events with thousands of suppliers who make them happen – search by category, location and event type to find the right fit.",
    url: "https://partyhero.com.au/",
    displayUrl: "partyhero.com.au",
    logo: { src: "/brands/party-hero.png", width: 973, height: 108 },
  },
];
