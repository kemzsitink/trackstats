import { NextResponse } from "next/server";

export async function GET() {
  const trackCards = [
    {
      title: "Blox Fruits",
      image: "https://tr.rbxcdn.com/180DAY-37cc49a6bdb03b5a4394db84ff264fe5/768/432/Image/Webp/noFilter",
      href: "/trackstats/blox-fruits/",
      status: "Operational"
    },
    {
      title: "Adopt Me",
      image: "https://tr.rbxcdn.com/180DAY-0ff5d201d40a057a5150968c4681cb8a/768/432/Image/Webp/noFilter",
      href: "/trackstats/adopt-me/",
      status: "Operational"
    },
    {
      title: "Anime Last Stand",
      image: "https://tr.rbxcdn.com/180DAY-c73836476f9130ac79468503f6de3a9b/768/432/Image/Webp/noFilter",
      href: "/trackstats/anime-last-stand/",
      status: "Operational"
    },
    {
      title: "Attack On Titan Revolution",
      image: "https://tr.rbxcdn.com/180DAY-5340a12b15ac2b53dbd7a1518c6aa2e9/768/432/Image/Webp/noFilter",
      href: "/trackstats/attack-on-titan-revolution/",
      status: "Operational"
    },
    {
      title: "Bee Swarm Simulator",
      image: "https://tr.rbxcdn.com/180DAY-8d26dcb333e237ef13ef6e2bf125799e/768/432/Image/Webp/noFilter",
      href: "/trackstats/bee-swarm-simulator/",
      status: "Operational"
    },
    {
      title: "Bubble Gum Simulator INFINITY",
      image: "https://tr.rbxcdn.com/180DAY-b9cd25a8fe8b866cae79e781379ed330/768/432/Image/Webp/noFilter",
      href: "/trackstats/bubble-gum-simulator-infinity/",
      status: "Operational"
    },
    {
      title: "Pet Simulator 99",
      image: "https://tr.rbxcdn.com/180DAY-19535fcb1987420189bfcc2e6233852d/768/432/Image/Webp/noFilter",
      href: "/trackstats/pet-simulator-99/",
      status: "Operational"
    },
    {
      title: "King Legacy",
      image: "https://tr.rbxcdn.com/180DAY-18e8a0b996e46c561a1f50dbef7adb49/768/432/Image/Webp/noFilter",
      href: "/trackstats/king-legacy/",
      status: "Operational"
    },
    {
      title: "Grow A Garden",
      image: "https://tr.rbxcdn.com/180DAY-65a62a2708685b8a8eeafe96064be83d/768/432/Image/Webp/noFilter",
      href: "/trackstats/grow-a-garden/",
      status: "Operational"
    },
    {
      title: "Garden Tower Defense",
      image: "https://tr.rbxcdn.com/180DAY-554f8be015f2af1a463143d3a2b31ac6/768/432/Image/Webp/noFilter",
      href: "/trackstats/garden-tower-defense/",
      status: "Operational"
    },
    {
      title: "Tower Defense Simulator",
      image: "https://tr.rbxcdn.com/180DAY-fc68a97874f332cccec65fce905f929f/768/432/Image/Webp/noFilter",
      href: "/trackstats/tower-defense-simulator/",
      status: "Operational"
    },
    {
      title: "Murder Mystery 2",
      image: "https://tr.rbxcdn.com/180DAY-9712501c7ff29c2243d0fd3bfb47d93d/768/432/Image/Webp/noFilter",
      href: "/trackstats/murder-mystery-2/",
      status: "Operational"
    },
    {
      title: "Dead Rails",
      image: "https://tr.rbxcdn.com/180DAY-da525289338642275e4838a07d685e93/768/432/Image/Webp/noFilter",
      href: "/trackstats/dead-rails/",
      status: "Operational"
    },
    {
      title: "Steal A Brainrots",
      image: "https://tr.rbxcdn.com/180DAY-0a1cbd9f3000421ffcb5541f5c2f5fac/768/432/Image/Webp/noFilter",
      href: "/trackstats/steal-a-brainrots/",
      status: "Operational"
    },
    {
      title: "DIG",
      image: "https://tr.rbxcdn.com/180DAY-38334daf4b8073ee8d3d9976dfc7bfe8/768/432/Image/Webp/noFilter",
      href: "/trackstats/dig/",
      status: "Operational"
    },
    {
      title: "All Star Tower Defense X",
      image: "https://tr.rbxcdn.com/180DAY-fd7c4e0d7660c05d0472a13d90b3c4d2/768/432/Image/Webp/noFilter",
      href: "/trackstats/all-star-tower-defense-x/",
      status: "Operational"
    },
    {
      title: "99 Nights in the Forest",
      image: "https://tr.rbxcdn.com/180DAY-643b9b9285f3bd9b63cf392db12a4d87/768/432/Image/Webp/noFilter",
      href: "/trackstats/99-nights-in-the-forest/",
      status: "Operational"
    },
    {
      title: "Blue Lock",
      image: "https://tr.rbxcdn.com/180DAY-1bc1a2705663aed2b53096a649b69bf5/768/432/Image/Webp/noFilter",
      href: "/trackstats/blue-lock/",
      status: "Operational"
    },
    {
      title: "Hunty Zombie",
      image: "https://tr.rbxcdn.com/180DAY-fcaa4962b89852f05886fcc544e22af7/768/432/Image/Webp/noFilter",
      href: "/trackstats/hunty-zombie/",
      status: "Operational"
    },
    {
      title: "Fish It",
      image: "https://tr.rbxcdn.com/180DAY-600081d81c133f2c6dc8bb52522f2845/768/432/Image/Webp/noFilter",
      href: "/trackstats/fish-it/",
      status: "Operational"
    }
  ];

  return NextResponse.json({ trackCards });
}
