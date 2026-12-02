# AERON worldwide clock directory

Source: [GeoNames cities500](https://download.geonames.org/export/dump/cities500.zip), [countryInfo](https://download.geonames.org/export/dump/countryInfo.txt), and [admin1CodesASCII](https://download.geonames.org/export/dump/admin1CodesASCII.txt), retrieved December 2, 2026.

License: [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Attribution is also displayed in the directory.

Coverage: 237,587 populated places across 246 countries and territories. GeoNames cities500 includes populated places with more than 500 inhabitants, plus administrative seats. This is not every settlement on Earth; names, coverage, and time-zone assignments may be incomplete.

`world-cities.json` contains country names, region names, IANA time zones, and city rows `[geonameId, name, asciiNameOrEmpty, countryCode, regionIndex, timeZoneIndex]`. Rows are ordered by descending population. No population values are needed at runtime. Dates, times, and daylight-saving transitions use the browser's IANA time-zone rules, not fixed offsets.