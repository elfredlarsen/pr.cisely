
- Categories are per-user (categories.user_id + RLS auth.uid()=user_id); new users get a copy of category_templates via handle_new_user. Why: changes must never affect other users.
- No role system: user_roles/app_role dropped; access is purely per-user via RLS auth.uid(). Why: admin features removed.
- Category prefs live on categories (sort_order, hidden) and profiles.last_category_id (FK, ON DELETE SET NULL); never on profiles arrays or localStorage. Why: single source of truth, follows the user across devices.
- ER diagram lives in docs/er-diagram.md and must be updated with schema changes. Why: keep documentation in sync.
- Destructive text utilities use a separate text token from destructive backgrounds, including hover variants. Why: dark-theme error text needs contrast without changing button fills.
- UI changes must follow DESIGN.md (design guide and style prompt). Why: consistent design across all pages.
- Category operations must prevent deleting or hiding the user's last active category, both in the UI and in server validation. Why: the stopwatch always needs a valid category to record against.
- Interactive elements keep a hit area of at least 44×44 px with 8 px spacing at every breakpoint; never shrink them with sm:/md: classes. Why: DESIGN.md Fitts' rule applies on desktop too.
- Color tokens and text/icon usages must reach 4.5:1 contrast in both light and dark themes. Why: WCAG 2.1 AA requirement in DESIGN.md.
