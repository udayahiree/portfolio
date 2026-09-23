# Social Profile Developer Portfolio

A premium, minimalistic, and modern developer portfolio inspired by the interaction models of social platforms like X/Twitter. Built with **Next.js 16 (App Router)**, **React**, **Tailwind CSS v4**, and **Shadcn UI**.

---

## 📑 Table of Contents
1. [Architecture & Layout](#-architecture--layout)
2. [Global Configuration](#-global-configuration)
3. [Modifying the Feed & Content](#-modifying-the-feed--content)
4. [Customizing the Theme (Colors)](#-customizing-the-theme-colors)
5. [Local Development](#-local-development)

---

## 🏛 Architecture & Layout

The UI uses a **responsive 3-column layout**:
- **Left Sidebar** (`components/layout/left-sidebar.tsx`): Main navigation (Home, Profile, Projects, etc.). Sticks to the left on desktop, collapses into a bottom navigation bar on mobile.
- **Center Feed** (`app/(profile)/*`): The primary content area. Uses route groups (`(profile)`) so the profile header and layout persist across all tabs seamlessly without reloading.
- **Right Sidebar** (`components/layout/right-sidebar.tsx`): Persistent widgets (e.g., "You might know me for", "Currently building", "Design").

### Key Components
- **`ProfileHeader`**: Located in `components/profile/profile-header.tsx`. Handles the banner image, profile picture, bio, and follower stats.
- **`Post`**: Located in `components/profile/post.tsx`. Every entry (experience, project, thought) is rendered as a "Social Post" for extreme consistency.
- **`ProjectDrawer`**: Located in `components/profile/project-drawer.tsx`. Clicking a project post opens a sliding drawer instead of navigating to a new page.

---

## ⚙️ Global Configuration

All personal metadata is centralized. To change your name, email, or profile picture, edit:

**`config/site.ts`**
```ts
import profile from '../public/profile.jpg'

export const siteConfig = {
  profile: profile, // Replace profile.jpg in the public/ directory
  name: "Your Name",
  description: "Your Role / Tagline",
  email: "your.email@example.com",
};
```

**Banner Image:**
To change the aesthetic banner at the top of the profile, edit `components/profile/profile-header.tsx` and replace the `<img>` `src` URL:
```tsx
<img src="YOUR_IMAGE_URL" className="absolute inset-0 w-full h-full object-cover" />
```

---

## 📝 Modifying the Feed & Content

Your portfolio sections are organized into Next.js routes inside `app/(profile)/`.

### 1. Home Feed (`app/(profile)/page.tsx`)
This is the default view. You can add text posts, thoughts, or pin a primary introduction here using the `<Post />` component. 

### 2. Projects (`app/(profile)/projects/page.tsx`)
To add a new project:
1. Wrap a `<Post />` inside a `<ProjectDrawer />`.
2. Pass the project metadata to the `ProjectDrawer`.
```tsx
<ProjectDrawer
  project={{
    title: "Project Name",
    description: "Short description.",
    problem: "The problem you solved.",
    solution: "How you solved it.",
    features: ["Feature 1", "Feature 2"],
    techStack: ["Next.js", "React"],
    demoUrl: "https://...",
    githubUrl: "https://..."
  }}
>
  <Post timeAgo="Oct 2026" content="Launched my new project!" />
</ProjectDrawer>
```

### 3. Experience (`app/(profile)/experience/page.tsx`)
Render your work history using `<Post />` components. Use the `content` prop to write out your role, responsibilities, and achievements.

### 4. Skills & About (`app/(profile)/skills/page.tsx`, `about/page.tsx`)
Edit the JSX inside the `content` prop of the pinned post to update your skills pills or developer story.

---

## 🎨 Customizing the Theme (Colors)

This project uses **Tailwind CSS v4** with OKLCH colors. 

To change the colors, edit **`app/globals.css`**.

### Changing the Brand Color (Orange to anything else)
Find the `--primary` and `--primary-foreground` variables in both `:root` (Light mode) and `.dark` (Dark mode) blocks:
```css
  /* Brand Color */
  --primary: oklch(0.646 0.222 41.116); /* Change this OKLCH value */
```

### Adjusting the Dark Mode Palette
The `.dark` block uses a premium "near-black" and "soft-gray" palette. If you prefer a blue-tinted dark mode or pure black, adjust `--background` and `--card`:
```css
.dark {
  --background: oklch(0.13 0 0); /* Lower the first number for darker */
  --foreground: oklch(0.98 0 0); 
  ...
}
```

---

## 💻 Local Development

This project heavily utilizes `bun`.

**1. Install dependencies:**
```bash
bun install
```

**2. Run the development server:**
```bash
bun run dev
```

**3. Build for production:**
```bash
bun run build
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio in your browser.
