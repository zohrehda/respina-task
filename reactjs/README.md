# Customer Manager
React app for managing customers and their services.

- API base URL: `.env` -> `VITE_API_BASE_URL` (default `/api`)
- Theme colors: `src/styles/index.css` (RGB triplets for primary, error, success, warning)

## Tools and packages

| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI library |
| `react-router-dom` | Routing, with `loader` and `action` for API calls |
| `@tanstack/react-query` | Data fetching and caching (used together with the router loaders) |
| `formik` + `yup` | Forms (`useFormik`) and validation |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling; theme colors are CSS variables in `src/index.css` |
| `vite`, `@vitejs/plugin-react` | Dev server and build; the `@` alias points to `src/` |

## Folder structure

 ```
reactjs/
├── src/
│   ├── features/                 # one folder per feature
│   │   ├── customers/
│   │   │   ├── api/              # API calls and queries
│   │   │   ├── components/       # components used only by this feature
│   │   │   ├── hooks/            # hooks used only by this feature
│   │   │   └── index.js          # public API of the feature
│   │   └── services/             # same layout as customers
│   ├── shared/                   # code used by all features
│   │   ├── api/                  # base URL and fetch wrapper
│   │   ├── components/           # layout, list, pagination, switch, form fields
│   │   └── hooks/
│   ├── styles/                   # global styles and theme colors
│   ├── app.jsx                   # routes and providers
│   └── main.jsx                  # app entry
├── .env                          # environment variables (API base URL)
├── docker-compose.yml
├── Dockerfile
├── index.html
└── jsconfig.json                 # "@" alias for imports
```

## Note
- `memo` to avoid re-render