// Customer reviews quoted verbatim from Aaben's public review feeds (Google,
// Houzz, BBB) as published on aaben.com, crawled 2026-11-28. Each review was
// parsed with its own name, date, source and star rating. Do not edit wording.
// `featured` marks reviews suited to the homepage carousel.

export type Review = {
  quote: string;
  author: string;
  source: "Google" | "Houzz" | "BBB";
  rating: number; // 1-5 stars, as shown on the source
  date: string; // ISO date the review was posted
  url?: string; // link to the review on its source site
  featured?: boolean;
};

// Google Business Profile links for Aaben Windows & Doors.
export const googleReviews = {
  // Overall rating shown on Aaben's Google Business Profile, confirmed by
  // Austin on 2026-11-28. Update it here when the Google rating changes.
  rating: 4.7,
  readUrl: "https://search.google.com/local/reviews?placeid=ChIJp4ssoFas0kwRPJywSdlLffM",
  leaveReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJp4ssoFas0kwRPJywSdlLffM",
};

export const reviews: Review[] = [
  {
    "author": "M. Schneider",
    "source": "Google",
    "rating": 5,
    "date": "2026-10-30",
    "quote": "Abben’s installers always go the extra mile to ensure the customer is happy with the quaility windows and doors they install.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xnd1dqQm9jamhhWkhNelpGY3phV1JNYUZCeVJHYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlgwWjBocjhaZHMzZFczaWRMaFByRGc%7C%7C?hl=en-US"
  },
  {
    "author": "d. crowder",
    "source": "Google",
    "rating": 5,
    "date": "2026-10-22",
    "quote": "Great customer service and talented installers, made the install run smoothly... ery happy customer.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pCc05scEpVR042UjBSNFJsSnVWakIwY1hCNFExRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOjBsNlpJUGN6R0R4RlJuVjB0cXB4Q1E%7C%7C?hl=en-US"
  },
  {
    "author": "G. Connolly",
    "source": "Google",
    "rating": 5,
    "date": "2026-10-16",
    "quote": "We had an excellent experience with Aaben, we had continuity of service with the same team doing the install across the 4 days. We are extremely happy with the new windows and would definitely recommend Aaben",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21kMFR6TlVWMG8zZGxaMmNVTkRjRTVQU0RaallYYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOmd0TzNUV0o3dlZ2cUNDcE5PSDZjYXc%7C%7C?hl=en-US"
  },
  {
    "author": "L. Esau",
    "source": "Google",
    "rating": 5,
    "date": "2026-10-16",
    "quote": "The new door installation was seamless. It looks fabulous and operates smoothly. Matt and Taylor were friendly and professional. When it's time to replace another door or window, I'll return to Aaben.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT214bWFGcGtZMUUwY1dreGJIWldPRGQyUXpWMVZXYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOmxmaFpkY1E0cWkxbHZWODd2QzV1VWc%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "R. MacDonnell",
    "source": "Google",
    "rating": 5,
    "date": "2026-10-06",
    "quote": "The wait was worth it. Matt and Taylor arrived to replace a custom patio window; which turned out to be a task more complicated than originally planned. Their professionalism was outstanding. I would seriously ask only for these two tradesmen again to do anything with the house in the future. We are very happy with our new entrance way that is far more secure and far more user-friendly than before.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tNeFQxODNNeTFyYVU5a2RrOXFVREJCZEdNeVgyYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOkMxT183My1raU9kdk9qUDBBdGMyX2c%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "S. Davis",
    "source": "Google",
    "rating": 5,
    "date": "2026-09-18",
    "quote": "From start to finish Aaben has been exceptional to deal with. Ben and Cory were professional and very communicative and our installers, Don and Derrick, were truly amazing and so talented at the work they do. I cannot believe how well our patio door turned out, it is better than I could have imagined.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xOYVMwRTRZVjlUYVhRMFMwbFVNV1JXTXpoV2ExRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlNaS0E4YV9TaXQ0S0lUMWRWMzhWa1E%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "L. Sickler",
    "source": "Google",
    "rating": 5,
    "date": "2026-09-15",
    "quote": "Very helpful and friendly staff",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2kxb01sZDNaVXhmV1V0RWRrbGhlRVpYWTFoak1GRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOi1oMld3ZUxfWUtEdklheEZXY1hjMFE%7C%7C?hl=en-US"
  },
  {
    "author": "H.",
    "source": "Houzz",
    "rating": 5,
    "date": "2026-08-31",
    "quote": "We had a problematic patio door and two windows. Aaben were professional and communicative at all steps, giving us a step by step for what was wrong, the fix and went above and beyond, replacing rotted wood, installing the door and windows and making it all look brand new. The installing carpenters tidied up, leaving everything in a way that the only way to tell was the brand new door, windows and gorgeous trim work.",
    "url": "https://www.houzz.com/professionals/window-sales-and-installation/aaben-windows-and-doors-ltd-pfvwus-pf~26764671",
    "featured": true
  },
  {
    "author": "R. Johnston",
    "source": "Google",
    "rating": 5,
    "date": "2026-08-31",
    "quote": "Installation was was completed on time, workers were tidy, professional and did n overall excellent job. Will be using them again to replace the remaining windows.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tSM09HSnZTMXB5ZFVwRmNUTmxaRk5JY25SdGRYYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOkR3OGJvS1pydUpFcTNlZFNIcnRtdXc%7C%7C?hl=en-US"
  },
  {
    "author": "R. Reid",
    "source": "Google",
    "rating": 5,
    "date": "2026-06-19",
    "quote": "Work was done on time, on budget and great installers to work with.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21wMGMzRXdXbU50WkdwalpWVTJNbEpRTTNaQ1ozYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOmp0c3EwWmNtZGpjZVU2MlJQM3ZCZ3c%7C%7C?hl=en"
  },
  {
    "author": "D. Hamamy",
    "source": "Google",
    "rating": 5,
    "date": "2026-06-13",
    "quote": "Great service start to finish. Thank You!",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT204NVdVWlNhazVPWms1Qlp6UnFNVWswYWtWbWRrRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOm85WUZSak5OZk5BZzRqMUk0akVmdkE%7C%7C?hl=en-US"
  },
  {
    "author": "R. Cowan",
    "source": "Google",
    "rating": 5,
    "date": "2026-06-12",
    "quote": "I had a fabulous experience with Aaben. They listened to what I wanted and then made suggestions regarding the type of window that would be best for me. The installers were efficient and professional. I would be pleased to recommend them.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25wS1ZqUXpZbWRLTjJRd1lWQXRUa0ppWWtsa2FYYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOnpKVjQzYmdKN2QwYVAtTkJiYklkaXc%7C%7C?hl=en-US"
  },
  {
    "author": "W. deGraaf",
    "source": "Google",
    "rating": 5,
    "date": "2026-06-06",
    "quote": "From start to finish the process went very well. Enjoying our new windows. Thank you Aaben Windows",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25CelVrbHhXREpCTkd4TE5rdG9Nbk53TW1VelRsRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOnBzUklxWDJBNGxLNktoMnNwMmUzTlE%7C%7C?hl=en-US"
  },
  {
    "author": "P. B",
    "source": "Google",
    "rating": 5,
    "date": "2026-06-01",
    "quote": "My process began with Chris, who was very thorough and patiently answered all of my questions. He provided me with great information that I hadn't known about previously. I received my quote and decided to go ahead with Aaben, based on both the previous reviews, and the service I had received so far. Aaben was amazing on working with me on planning my installation in May as requested. Last week, the team showed up each and every morning first thing. They were professional, clean and extremely accommodating. Again, patiently answering my questions. They cleaned up all along the way. Thank you for the excellent service.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pZM1QwOVdUVzlmTlZCb1psVnJNblF0Ym5WT1ltYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOjY3T09WTW9fNVBoZlVrMnQtbnVOYmc%7C%7C?hl=en-US"
  },
  {
    "author": "T. Kerr",
    "source": "Google",
    "rating": 5,
    "date": "2026-05-31",
    "quote": "Fantastic service, friendly and professional installers, good product!",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2w4NVowNW9aREZNWDJWYU1sRTRMVU5UVlhkaldHYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOl85Z05oZDFMX2VaMlE4LUNTVXdjWGc%7C%7C?hl=en-US"
  },
  {
    "author": "L. Debison",
    "source": "Google",
    "rating": 5,
    "date": "2026-05-09",
    "quote": "We have a beautiful new front door. The door looks amazing and the service from Aaben was excellent .",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xwU2JHSnZRMncwWDFJMWQxTm5SWGxxWDNabE9WRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlpSbGJvQ2w0X1I1d1NnRXlqX3ZlOVE%7C%7C?hl=en-US"
  },
  {
    "author": "A. Aish",
    "source": "Google",
    "rating": 5,
    "date": "2026-05-01",
    "quote": "All went well. Very good cleanup after .",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xsQ1ZtNTVTSEl3VWtobE1HRllka3hHUVVWek1XYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOllCVm55SHIwUkhlMGFYdkxGQUVzMWc%7C%7C?hl=en-US"
  },
  {
    "author": "W. Sepic",
    "source": "Google",
    "rating": 5,
    "date": "2026-05-01",
    "quote": "Excellent work. Very clean. Finished by early afternoon. Took everything away.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2w5bkxVSnJXWHB1VEVaaVJFTmxjak0xWWxwd2NrRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOl9nLUJrWXpuTEZiRENlcjM1YlpwckE%7C%7C?hl=en-US"
  },
  {
    "author": "K. Fox",
    "source": "Google",
    "rating": 5,
    "date": "2026-05-01",
    "quote": "The experience was amazing. The staff was polite, knowledgeable and pleasant. They answered all questions and explained the process clearly. On instalation day they were prompt, polite and very tidy. It was a stress free experience. I would highly recommend Aaben to any and all who might ask.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25KTE1rSmpYM001Y1dST09UUkhjRzkyYlhOeVJtYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOnJLMkJjX3M5cWROOTRHcG92bXNyRmc%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "J. T",
    "source": "Google",
    "rating": 5,
    "date": "2026-04-23",
    "quote": "Another great experience with Aaben. Installed a new front door, and Kaj helped us find an option that was within our budget. The installers are top notch, they know their craft. Thanks Aaben!",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChZDSUhNMG9nS0VJQ0FnSURXOW9YNEhBEAE!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CIHM0ogKEICAgIDW9oX4HA%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "W. W",
    "source": "Google",
    "rating": 5,
    "date": "2026-04-23",
    "quote": "Aaben did multiple measurements to make sure that the windows we ordered were accurate. The installation team was quiet, tidy and respectful - a huge plus, as I work from home.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2psdmREQXpibTV1T1haVk9XRlJkRzFqTTNCcmQzYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOjlvdDAzbm5uOXZVOWFRdG1jM3Brd3c%7C%7C?hl=en-US"
  },
  {
    "author": "J. Locke",
    "source": "Google",
    "rating": 5,
    "date": "2026-03-29",
    "quote": "Efficient, friendly, knowledgeable and a company you can trust. Their work was done in a timely manner, and very tidy. Our windows are amazing and we are so happy with our experience with Aaben Windows.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xGSVZXZGtPRmxqUzBZMk0yVnlVV2x3TXpWT2RXYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlFIVWdkOFljS0Y2M2VyUWlwMzVOdWc%7C%7C?hl=en-US"
  },
  {
    "author": "J. Hartgerink",
    "source": "Google",
    "rating": 5,
    "date": "2026-03-11",
    "quote": "I am pleased with the large front window you have installed for us. From the initial visit in late 2025 by Chris Cox to detemine what we wanted, to the installation date detemined in February which helped us save some money, to the communications from Aaben as the date drew closer, it all worked well for us. When I called to say we were away near the end of February, the scheduling person said Aaben could work with that, and then he called a few days later and suggested the next day for installation. That worked out very well for us, and for the installers, as the weather was sunny and not too cold. The installers were efficient, answered all my questions, and did a great job installing and cleaning up afterwards. We really love our new front window!",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21rMWVXbEdhME5uZGtGQlZreE1jMU5qUlhWeGJXYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOmk1eWlGa0NndkFBVkxMc1NjRXVxbWc%7C%7C?hl=en-US",
    "featured": true
  },
  {
    "author": "N. and",
    "source": "Houzz",
    "rating": 5,
    "date": "2026-02-04",
    "quote": "Our whole experience with Aaben was top notch. From sales to installation, service and administration. We're very happy with our new door and with all of the windows that we've had installed by you previously.",
    "url": "https://www.houzz.com/professionals/window-sales-and-installation/aaben-windows-and-doors-ltd-pfvwus-pf~26764671"
  },
  {
    "author": "R. Pettis",
    "source": "Google",
    "rating": 5,
    "date": "2026-01-13",
    "quote": "Excellent work as always",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xOTFJrbDNhbHBFYlZwS01tNXphVlJMYVdOcU5uYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlNLRkl3alpEbVpKMm5zaVRLaWNqNnc%7C%7C?hl=en-US"
  },
  {
    "author": "W. H",
    "source": "BBB",
    "rating": 5,
    "date": "2025-12-23",
    "quote": "We recently completed our fourth or fifth contract with Aaben. In total we replaced our windows: Living Room, Family Room, Patio Door, 2 Kitchen windows, 2 bedroom windows, 2 bathroom windows, 2 Dining Room windows, Laundry Room and 3 Basement windows. We have been, and obviously are very satisfied.",
    "url": "https://www.bbb.org/ca/on/kingston/profile/window-installation/aaben-windows-and-doors-ltd-0117-3214/customer-reviews"
  },
  {
    "author": "D. Thompson",
    "source": "Google",
    "rating": 5,
    "date": "2025-12-18",
    "quote": "Excellent job and workmanship from product install to clean up. Would recommend their services again and will do so in the new year.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xOWmNFeG1RVkpYZFRsZk9VOU1VRVJwWkhKaWVuYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlNZcExmQVJXdTlfOU9MUERpZHJienc%7C0dG4IwVU41l%7C?hl=en-US"
  },
  {
    "author": "M. (michel416)",
    "source": "Google",
    "rating": 5,
    "date": "2025-10-26",
    "quote": "We visited the showroom. There was a good selection of windows and doors. The customer service was excellent.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tFd2RVdExiMWhUYTFCM1RGODJTMVl5WnpaRGRuYxAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOkEwdUtLb1hTa1B3TF82S1YyZzZDdnc%7C0czYKmDCnlJ%7C?hl=en-US"
  },
  {
    "author": "W. T",
    "source": "BBB",
    "rating": 5,
    "date": "2025-10-02",
    "quote": "Our experience with Aaben Widows has been excellent. We had to replace a large section of the windows of the cathedral-shaped back of our house. Aaben was able to offer a wood-clad vinyl product that, after staining, matches the remaining wood-framed windows perfectly, and at a reasonable price. The installation process was very efficient, much smoother than we feared. No regrets whatsoever!",
    "url": "https://www.bbb.org/ca/on/kingston/profile/window-installation/aaben-windows-and-doors-ltd-0117-3214/customer-reviews",
    "featured": true
  },
  {
    "author": "B. Anderson",
    "source": "Google",
    "rating": 5,
    "date": "2025-09-20",
    "quote": "Very happy with the quality of the doors and the professionalism of the installer.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pnNFRVdzBOMko0Tldac2EyaHZMV3A1ZFhObVgxRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOjg4TUw0N2J4NWZsa2hvLWp5dXNmX1E%7C0cnUa0gMP28%7C?hl=en-US"
  },
  {
    "author": "B. Wenzl",
    "source": "Google",
    "rating": 5,
    "date": "2025-09-11",
    "quote": "Acaben is our first choice for windows and doors. This time they did a quality jo on time and within their quite.",
    "url": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xGR2FERlJXSEpmVEdwV1VqWjJlV3hJTVdVMmIwRRAB!2m1!1s0x0:0xf37d4bd949b09c3c!3m1!1s2@1:CAIQACodChtycF9oOlFGaDFRWHJfTGpWUjZ2eWxIMWU2b0E%7C%7C?hl=en-US"
  },
  {
    "author": "T. Steel",
    "source": "Google",
    "rating": 5,
    "date": "2025-08-16",
    "quote": "We had our livingroom window replaced in July 2025. The workers were professional, paid attention to details, answered our questions. They were prompt and cleaned everything up. We are very happy with our new casement window. Definitely recommend them!",
    "url": "https://search.google.com/local/reviews?placeid=ChIJp4ssoFas0kwRPJywSdlLffM"
  },
  {
    "author": "D. McDowell",
    "source": "Google",
    "rating": 5,
    "date": "2025-08-16",
    "quote": "I would recommend Aaben to anyone. Their people are friendly, knowledgeable and professional. They have always gone above and beyond for me when installing windows. Their windows solved my condensation problems and as a promised bonus they reduced road noises. The expertise and diligence of every one of their employees from the front office to the estimators to the installation team is amazing. Good people and good products make a difference.",
    "url": "https://search.google.com/local/reviews?placeid=ChIJp4ssoFas0kwRPJywSdlLffM",
    "featured": true
  }
];
