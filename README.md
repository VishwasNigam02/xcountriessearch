# Country Search

A React app that shows the flags and names of the world's countries and filters them as you type. The cards and layout are plain CSS flexbox, without a UI library.

## Features

- Shows every country when the page opens.
- Filters by any part of the name, ignoring upper and lower case. For example, "ind" finds India, Indonesia and British Indian Ocean Territory.
- Shows no cards when nothing matches.
- Logs an error to the console if the data can't be loaded.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xcountriessearch.git
cd xcountriessearch
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` fetches all the countries once, then filters that list with the search text.
- `src/components/SearchBar.js` shows the search input.
- `src/components/CountryCard.js` shows one flag and name.
