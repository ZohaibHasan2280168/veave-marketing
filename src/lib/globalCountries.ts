export interface GlobalCountryOption {
  code: string;
  name: string;
  dialCode: string;
  defaultCity: string;
  cities: string[];
  timezones?: string[];
}

export const GLOBAL_COUNTRIES: GlobalCountryOption[] = [
  {
    code: "PK",
    name: "Pakistan",
    dialCode: "+92",
    defaultCity: "Lahore, Pakistan",
    cities: [
      "Lahore, Pakistan",
      "Karachi, Pakistan",
      "Sialkot, Pakistan",
      "Faisalabad, Pakistan",
      "Islamabad, Pakistan",
      "Rawalpindi, Pakistan",
      "Gujranwala, Pakistan",
      "Multan, Pakistan",
      "Peshawar, Pakistan",
    ],
    timezones: ["Asia/Karachi"],
  },
  {
    code: "US",
    name: "United States",
    dialCode: "+1",
    defaultCity: "New York, United States",
    cities: [
      "New York, United States",
      "Los Angeles, United States",
      "Chicago, United States",
      "Houston, United States",
      "Miami, United States",
      "San Francisco, United States",
      "Dallas, United States",
      "Atlanta, United States",
      "Seattle, United States",
      "Boston, United States",
    ],
    timezones: [
      "America/New_York",
      "America/Chicago",
      "America/Denver",
      "America/Los_Angeles",
      "America/Phoenix",
    ],
  },
  {
    code: "GB",
    name: "United Kingdom",
    dialCode: "+44",
    defaultCity: "London, United Kingdom",
    cities: [
      "London, United Kingdom",
      "Manchester, United Kingdom",
      "Birmingham, United Kingdom",
      "Leeds, United Kingdom",
      "Leicester, United Kingdom",
      "Glasgow, United Kingdom",
      "Bristol, United Kingdom",
    ],
    timezones: ["Europe/London"],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    dialCode: "+971",
    defaultCity: "Dubai, United Arab Emirates",
    cities: [
      "Dubai, United Arab Emirates",
      "Abu Dhabi, United Arab Emirates",
      "Sharjah, United Arab Emirates",
      "Ajman, United Arab Emirates",
    ],
    timezones: ["Asia/Dubai"],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    dialCode: "+966",
    defaultCity: "Riyadh, Saudi Arabia",
    cities: [
      "Riyadh, Saudi Arabia",
      "Jeddah, Saudi Arabia",
      "Dammam, Saudi Arabia",
      "Khobar, Saudi Arabia",
    ],
    timezones: ["Asia/Riyadh"],
  },
  {
    code: "DE",
    name: "Germany",
    dialCode: "+49",
    defaultCity: "Berlin, Germany",
    cities: [
      "Berlin, Germany",
      "Munich, Germany",
      "Hamburg, Germany",
      "Frankfurt, Germany",
      "Stuttgart, Germany",
      "Dusseldorf, Germany",
    ],
    timezones: ["Europe/Berlin"],
  },
  {
    code: "TR",
    name: "Turkey",
    dialCode: "+90",
    defaultCity: "Istanbul, Turkey",
    cities: [
      "Istanbul, Turkey",
      "Ankara, Turkey",
      "Izmir, Turkey",
      "Bursa, Turkey",
      "Gaziantep, Turkey",
      "Denizli, Turkey",
    ],
    timezones: ["Europe/Istanbul"],
  },
  {
    code: "CA",
    name: "Canada",
    dialCode: "+1",
    defaultCity: "Toronto, Canada",
    cities: ["Toronto, Canada", "Vancouver, Canada", "Montreal, Canada", "Calgary, Canada"],
    timezones: ["America/Toronto", "America/Vancouver"],
  },
  {
    code: "AU",
    name: "Australia",
    dialCode: "+61",
    defaultCity: "Sydney, Australia",
    cities: ["Sydney, Australia", "Melbourne, Australia", "Brisbane, Australia", "Perth, Australia"],
    timezones: ["Australia/Sydney", "Australia/Melbourne"],
  },
  {
    code: "BD",
    name: "Bangladesh",
    dialCode: "+880",
    defaultCity: "Dhaka, Bangladesh",
    cities: ["Dhaka, Bangladesh", "Chittagong, Bangladesh", "Gazipur, Bangladesh", "Narayanganj, Bangladesh"],
    timezones: ["Asia/Dhaka"],
  },
  {
    code: "CN",
    name: "China",
    dialCode: "+86",
    defaultCity: "Guangzhou, China",
    cities: ["Guangzhou, China", "Shenzhen, China", "Shanghai, China", "Hangzhou, China", "Ningbo, China", "Beijing, China"],
    timezones: ["Asia/Shanghai"],
  },
  {
    code: "IN",
    name: "India",
    dialCode: "+91",
    defaultCity: "Mumbai, India",
    cities: ["Mumbai, India", "Delhi, India", "Tiruppur, India", "Surat, India", "Bengaluru, India", "Ahmedabad, India"],
    timezones: ["Asia/Kolkata", "Asia/Calcutta"],
  },
  {
    code: "VN",
    name: "Vietnam",
    dialCode: "+84",
    defaultCity: "Ho Chi Minh City, Vietnam",
    cities: ["Ho Chi Minh City, Vietnam", "Hanoi, Vietnam", "Da Nang, Vietnam", "Hai Phong, Vietnam"],
    timezones: ["Asia/Ho_Chi_Minh", "Asia/Saigon"],
  },
  {
    code: "IT",
    name: "Italy",
    dialCode: "+39",
    defaultCity: "Milan, Italy",
    cities: ["Milan, Italy", "Florence, Italy", "Prato, Italy", "Rome, Italy", "Turin, Italy"],
    timezones: ["Europe/Rome"],
  },
  {
    code: "FR",
    name: "France",
    dialCode: "+33",
    defaultCity: "Paris, France",
    cities: ["Paris, France", "Lyon, France", "Marseille, France", "Lille, France"],
    timezones: ["Europe/Paris"],
  },
  {
    code: "NL",
    name: "Netherlands",
    dialCode: "+31",
    defaultCity: "Amsterdam, Netherlands",
    cities: ["Amsterdam, Netherlands", "Rotterdam, Netherlands", "Utrecht, Netherlands"],
    timezones: ["Europe/Amsterdam"],
  },
  {
    code: "ES",
    name: "Spain",
    dialCode: "+34",
    defaultCity: "Barcelona, Spain",
    cities: ["Barcelona, Spain", "Madrid, Spain", "Valencia, Spain"],
    timezones: ["Europe/Madrid"],
  },
  {
    code: "PT",
    name: "Portugal",
    dialCode: "+351",
    defaultCity: "Porto, Portugal",
    cities: ["Porto, Portugal", "Lisbon, Portugal", "Braga, Portugal", "Guimaraes, Portugal"],
    timezones: ["Europe/Lisbon"],
  },
  {
    code: "SE",
    name: "Sweden",
    dialCode: "+46",
    defaultCity: "Stockholm, Sweden",
    cities: ["Stockholm, Sweden", "Gothenburg, Sweden", "Malmo, Sweden"],
    timezones: ["Europe/Stockholm"],
  },
  {
    code: "DK",
    name: "Denmark",
    dialCode: "+45",
    defaultCity: "Copenhagen, Denmark",
    cities: ["Copenhagen, Denmark", "Aarhus, Denmark"],
    timezones: ["Europe/Copenhagen"],
  },
  {
    code: "NO",
    name: "Norway",
    dialCode: "+47",
    defaultCity: "Oslo, Norway",
    cities: ["Oslo, Norway", "Bergen, Norway"],
    timezones: ["Europe/Oslo"],
  },
  {
    code: "PL",
    name: "Poland",
    dialCode: "+48",
    defaultCity: "Warsaw, Poland",
    cities: ["Warsaw, Poland", "Lodz, Poland", "Krakow, Poland"],
    timezones: ["Europe/Warsaw"],
  },
  {
    code: "CH",
    name: "Switzerland",
    dialCode: "+41",
    defaultCity: "Zurich, Switzerland",
    cities: ["Zurich, Switzerland", "Geneva, Switzerland", "Basel, Switzerland"],
    timezones: ["Europe/Zurich"],
  },
  {
    code: "BE",
    name: "Belgium",
    dialCode: "+32",
    defaultCity: "Antwerp, Belgium",
    cities: ["Antwerp, Belgium", "Brussels, Belgium", "Ghent, Belgium"],
    timezones: ["Europe/Brussels"],
  },
  {
    code: "AT",
    name: "Austria",
    dialCode: "+43",
    defaultCity: "Vienna, Austria",
    cities: ["Vienna, Austria", "Graz, Austria"],
    timezones: ["Europe/Vienna"],
  },
  {
    code: "IE",
    name: "Ireland",
    dialCode: "+353",
    defaultCity: "Dublin, Ireland",
    cities: ["Dublin, Ireland", "Cork, Ireland"],
    timezones: ["Europe/Dublin"],
  },
  {
    code: "QA",
    name: "Qatar",
    dialCode: "+974",
    defaultCity: "Doha, Qatar",
    cities: ["Doha, Qatar"],
    timezones: ["Asia/Qatar"],
  },
  {
    code: "KW",
    name: "Kuwait",
    dialCode: "+965",
    defaultCity: "Kuwait City, Kuwait",
    cities: ["Kuwait City, Kuwait"],
    timezones: ["Asia/Kuwait"],
  },
  {
    code: "OM",
    name: "Oman",
    dialCode: "+968",
    defaultCity: "Muscat, Oman",
    cities: ["Muscat, Oman"],
    timezones: ["Asia/Muscat"],
  },
  {
    code: "BH",
    name: "Bahrain",
    dialCode: "+973",
    defaultCity: "Manama, Bahrain",
    cities: ["Manama, Bahrain"],
    timezones: ["Asia/Bahrain"],
  },
  {
    code: "EG",
    name: "Egypt",
    dialCode: "+20",
    defaultCity: "Cairo, Egypt",
    cities: ["Cairo, Egypt", "Alexandria, Egypt"],
    timezones: ["Africa/Cairo"],
  },
  {
    code: "MA",
    name: "Morocco",
    dialCode: "+212",
    defaultCity: "Casablanca, Morocco",
    cities: ["Casablanca, Morocco", "Tangier, Morocco", "Rabat, Morocco"],
    timezones: ["Africa/Casablanca"],
  },
  {
    code: "ZA",
    name: "South Africa",
    dialCode: "+27",
    defaultCity: "Johannesburg, South Africa",
    cities: ["Johannesburg, South Africa", "Cape Town, South Africa", "Durban, South Africa"],
    timezones: ["Africa/Johannesburg"],
  },
  {
    code: "NG",
    name: "Nigeria",
    dialCode: "+234",
    defaultCity: "Lagos, Nigeria",
    cities: ["Lagos, Nigeria", "Abuja, Nigeria"],
    timezones: ["Africa/Lagos"],
  },
  {
    code: "KE",
    name: "Kenya",
    dialCode: "+254",
    defaultCity: "Nairobi, Kenya",
    cities: ["Nairobi, Kenya", "Mombasa, Kenya"],
    timezones: ["Africa/Nairobi"],
  },
  {
    code: "MY",
    name: "Malaysia",
    dialCode: "+60",
    defaultCity: "Kuala Lumpur, Malaysia",
    cities: ["Kuala Lumpur, Malaysia", "Penang, Malaysia"],
    timezones: ["Asia/Kuala_Lumpur"],
  },
  {
    code: "SG",
    name: "Singapore",
    dialCode: "+65",
    defaultCity: "Singapore",
    cities: ["Singapore"],
    timezones: ["Asia/Singapore"],
  },
  {
    code: "ID",
    name: "Indonesia",
    dialCode: "+62",
    defaultCity: "Jakarta, Indonesia",
    cities: ["Jakarta, Indonesia", "Bandung, Indonesia", "Surabaya, Indonesia"],
    timezones: ["Asia/Jakarta"],
  },
  {
    code: "TH",
    name: "Thailand",
    dialCode: "+66",
    defaultCity: "Bangkok, Thailand",
    cities: ["Bangkok, Thailand", "Chiang Mai, Thailand"],
    timezones: ["Asia/Bangkok"],
  },
  {
    code: "JP",
    name: "Japan",
    dialCode: "+81",
    defaultCity: "Tokyo, Japan",
    cities: ["Tokyo, Japan", "Osaka, Japan"],
    timezones: ["Asia/Tokyo"],
  },
  {
    code: "KR",
    name: "South Korea",
    dialCode: "+82",
    defaultCity: "Seoul, South Korea",
    cities: ["Seoul, South Korea", "Busan, South Korea"],
    timezones: ["Asia/Seoul"],
  },
  {
    code: "BR",
    name: "Brazil",
    dialCode: "+55",
    defaultCity: "Sao Paulo, Brazil",
    cities: ["Sao Paulo, Brazil", "Rio de Janeiro, Brazil"],
    timezones: ["America/Sao_Paulo"],
  },
  {
    code: "MX",
    name: "Mexico",
    dialCode: "+52",
    defaultCity: "Mexico City, Mexico",
    cities: ["Mexico City, Mexico", "Monterrey, Mexico", "Guadalajara, Mexico"],
    timezones: ["America/Mexico_City"],
  },
  {
    code: "NZ",
    name: "New Zealand",
    dialCode: "+64",
    defaultCity: "Auckland, New Zealand",
    cities: ["Auckland, New Zealand", "Wellington, New Zealand"],
    timezones: ["Pacific/Auckland"],
  },
];

export const ALL_GLOBAL_CITIES: { label: string; countryCode: string }[] = GLOBAL_COUNTRIES.flatMap(
  (c) => c.cities.map((city) => ({ label: city, countryCode: c.code }))
);

export function getCountryFlagUrl(code: string): string {
  const clean = String(code || "PK").trim().toLowerCase();
  return `https://flagcdn.com/w40/${clean}.png`;
}

export function getCountryByCode(code: string): GlobalCountryOption {
  const upper = String(code || "PK").toUpperCase();
  return GLOBAL_COUNTRIES.find((c) => c.code === upper) || GLOBAL_COUNTRIES[0];
}

/**
 * Automatically recognizes the country from an entered phone string
 * (e.g. "+92 300...", "0044...", "03001234567" -> PK, "+971..." -> AE)
 */
export function detectCountryFromPhone(rawPhone: string): GlobalCountryOption | null {
  const trimmed = String(rawPhone || "").trim();
  if (!trimmed) return null;

  let normalized = trimmed.replace(/[\s()-]/g, "");
  if (normalized.startsWith("00")) {
    normalized = "+" + normalized.slice(2);
  }

  // Pakistani local mobile format 03xx-xxxxxxx
  if (/^03[0-5]\d{2,}/.test(normalized)) {
    return getCountryByCode("PK");
  }

  if (normalized.startsWith("+")) {
    // Sort by longest dialCode first so +971 / +880 / +351 match before shorter prefixes
    const sorted = [...GLOBAL_COUNTRIES].sort((a, b) => b.dialCode.length - a.dialCode.length);
    const match = sorted.find((c) => normalized.startsWith(c.dialCode));
    if (match) return match;
  }

  return null;
}

/**
 * Automatically recognizes the country from a typed city or country location string
 */
export function detectCountryFromLocation(rawLocation: string): GlobalCountryOption | null {
  const q = String(rawLocation || "").trim().toLowerCase();
  if (q.length < 2) return null;

  // 1. Exact or prefix match on city name
  for (const country of GLOBAL_COUNTRIES) {
    if (country.name.toLowerCase() === q || country.code.toLowerCase() === q) {
      return country;
    }
    for (const city of country.cities) {
      const cityOnly = city.split(",")[0].trim().toLowerCase();
      if (q === cityOnly || q.startsWith(cityOnly + ",") || q.includes(cityOnly)) {
        return country;
      }
    }
  }

  // 2. Country name substring
  for (const country of GLOBAL_COUNTRIES) {
    if (q.includes(country.name.toLowerCase())) {
      return country;
    }
  }

  return null;
}

/**
 * Auto-detects user's country & city via Veave backend /api/public/geo-detect + browser timezone
 * (never calls ipapi.co directly from browser so 403 Forbidden never occurs).
 */
export async function detectBrowserCountryAndLocation(): Promise<{
  country: GlobalCountryOption;
  city: string;
}> {
  let detectedCountry = GLOBAL_COUNTRIES[0];
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      const tzMatch = GLOBAL_COUNTRIES.find((c) => c.timezones?.includes(tz));
      if (tzMatch) detectedCountry = tzMatch;
    }
  } catch {
    // ignore
  }

  const apiBase =
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_VEAVE_API_URL) ||
    "http://localhost:5000/api";

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${apiBase.replace(/\/+$/, "")}/public/geo-detect`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.countryCode) {
        const byCode = GLOBAL_COUNTRIES.find(
          (c) => c.code === String(data.countryCode).toUpperCase()
        );
        if (byCode) {
          detectedCountry = byCode;
          const resolvedCity = data?.city
            ? `${data.city}, ${byCode.name}`
            : data?.formattedLocation || byCode.defaultCity;
          return { country: byCode, city: resolvedCity };
        }
      }
    }
  } catch {
    // fall back to timezone match below
  }

  return { country: detectedCountry, city: detectedCountry.defaultCity };
}
