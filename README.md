# Job Portal
A job portal web app where job seekers can discover and apply to roles. Built as a learning project, step by step.

## Tech Stack
- React + TypeScript
- React Router (`react-router-dom`) for routing
- Mantine for UI components
- Tabler Icons (@tabler/icons-react) for icons
- Tailwind CSS for styling

## Getting Started
```bash
# install dependencies
npm install
# start the dev server
npm run dev
```

## Project Structure

```
src/
  components/    Reusable UI (Navbar, Layout, Hero)
  LandingPage/   this folder conatins the components of the landing page.
  pages/         Route-level pages (Home, Jobs, JobDetails, NotFound)
  assets/        Images and static assets
public/          Static files served as-is (hero images)
```

## Development Flow

How the project is being built, in order:

1. **Project setup**: initialise React + TypeScript, install Tailwind and React Router.
2. **Routing**: wrap the app in `BrowserRouter`, define routes with `Routes` / `Route`.
3. **Layout**: shared `Layout` component with `Navbar` and an `Outlet` for pages.
4. **Navigation**: `NavLink` for the navbar (active link styling), `Link` for in-page navigation.
5. **Home page**: hero section with headline, sub-heading, search bar and hero image.
6. **Jobs listing**: list of jobs with links to dynamic job detail pages (`/jobs/:jobId`).
7. **Search and filters**: store filters in the URL using `useSearchParams`.
8. **Authentication and protected routes**: login flow with redirect back using `useLocation`.
9. **Applications**: apply flow and tracking for job seekers.

## Roadmap

- [x] Project setup
- [x] Routing and layout
- [x] Navbar with active links
- [ ] Hero section (in progress)
- [ ] Jobs listing page
- [ ] Job details page
- [ ] Search and filters
- [ ] Authentication
- [ ] Apply to a job
- [ ] Employer dashboard

## Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>
```

Types: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`.
Type	Use for
feat	A new feature
fix	A bug fix
style	Formatting or CSS changes with no logic change
refactor	Code restructuring with no behaviour change
docs	README or comments
chore	Setup, dependencies, config

Examples:

```
feat(navbar): add NavLink with active state styling
fix(hero): center hero image inside section
docs: add project README
```

## Screenshots
![initial homepage](assets/initial.png)
_Add screenshots here once the UI is ready._

## License

MIT