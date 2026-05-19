# CVE Scanner Overview

A Next.js application that displays CVE (Common Vulnerabilities and Exposures) data in a filterable, sortable, and paginated table.

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/LukeFBM/CVE_Luca_Capruzzi.git
cd CVE_Luca_Capruzzi
npm install
```

### Running the Project

```bash
# Development server
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

```bash
npm run lint    # Run ESLint
```

## Architectural Decisions

### Tech Stack

- **Next.js 16** with App Router for server-side rendering and file-based routing
- **Tailwind CSS 4** for utility-first styling with custom theme tokens
- **shadcn/ui + Base UI** for accessible, unstyled primitive components
- **TanStack React Query** for data fetching with caching and error handling
- **TypeScript** throughout for type safety

### Data-Driven Table Architecture

The table is built around a `ColumnDef<T>` generic interface. Each column is defined as an object in an array, specifying its key, label, whether it's sortable, cell styling, and a render function. Both the header (`CVETableHeader`) and rows (`CVETableRow`) map over this same array rather than hardcoding individual `<TableHead>` or `<TableCell>` elements.

This was a deliberate choice for scalability: adding, removing, or reordering columns requires editing only the column definitions array, not the component JSX. The table components themselves are generic and reusable for any data type.

### Dynamic Column Widths

Column widths are calculated as `100 / columns.length` percent via a `<colgroup>`, combined with `table-fixed` layout. This ensures:

- **Consistent widths across pages** - columns don't shift when content varies between paginated pages
- **Automatic redistribution** - adding or removing a column automatically recalculates widths without hardcoded percentages
- **No hardcoded pixel widths** - the layout scales naturally with the number of columns

### TanStack React Query for Data Fetching

TanStack React Query was chosen over plain `fetch` or `useEffect` for data fetching because it provides built-in caching, automatic background refetching, loading/error states, and retry logic out of the box. This eliminates boilerplate and gives us a more resilient data layer with minimal code.

### Why Not TanStack Table

Since this is a data-light table with a small number of columns and straightforward filtering/sorting/pagination, the simple `<Table>` primitive from shadcn was sufficient. TanStack Table adds significant power (virtual scrolling, column resizing, row grouping, complex aggregations) but also complexity. For a table of this scope, it would be over-engineering. For a larger, more feature-heavy data table with advanced requirements, TanStack Table would be the clear choice.

### Custom Hooks for Separation of Concerns

- `useCVEData` - handles data fetching and caching via React Query
- `useCVEFilters` - manages filter state, search, sorting, and computed filtered data
- `usePagination` - encapsulates pagination logic

Each hook owns a specific domain, keeping the main `CVEPageClient` component clean and focused on composition.

### Design Tokens over Hardcoded Values

We prioritized Tailwind theme tokens and reusable CSS custom properties over hardcoded values. Colors used in multiple places (`#25475E`, `#1A1C1D`, `#95D1FF`, `#FF7676`) are defined as CSS variables in `globals.css` and registered in the Tailwind `@theme` block, so they can be used as standard utility classes:

- `border-table-border`, `bg-surface-primary`, `text-text-accent`, `text-icon-urgent`

Similarly, custom font sizes not covered by default Tailwind (`10px`, `9px`) are registered as theme tokens (`text-2xs`, `text-3xs`) with their corresponding line heights. This means a design change (e.g., updating the border color) requires editing a single CSS variable rather than searching and replacing across multiple files.

### Typography

Two fonts are loaded via `next/font/google` for automatic optimization and zero layout shift:

- **DM Sans** (`font-sans`) - used for general UI text, table cell data, and the page title
- **JetBrains Mono** (`font-mono`) - used for table headers, severity badges, filter labels, and pagination

This pairing was chosen to visually distinguish data labels and metadata (mono) from content (sans).

## Project Structure

```
src/
  app/                    # Next.js App Router
    globals.css           # Theme tokens, CSS variables, base styles
    layout.tsx            # Root layout with font setup
    page.tsx              # Home page
  components/
    cve-table/            # Table components (header, row, severity badge, patch status)
    filters/              # Filter toolbar, severity/patch dropdowns, filter chips
    pagination/           # Pagination controls
    providers/            # React Query provider
    ui/                   # Base UI primitives (table, button, checkbox, etc.)
  constants/              # Severity labels, colors, ordering
  hooks/                  # Custom hooks (data fetching, filtering, pagination)
  lib/                    # Utilities (cn helper)
  types/                  # TypeScript type definitions
```
