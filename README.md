 ### SaaS Portfolio Builder


![alt text](image.png)


A modern, full-stack application for developers to create and manage their personal portfolios. Built with the Next.js App Router, Supabase for authentication and database, and Tailwind CSS for styling.

## 🚀 Tech Stack
Framework: Next.js 14 (App Router)
Styling: Tailwind CSS
Database & Auth: Supabase (PostgreSQL)
Backend Logic: Next.js Server Actions
Rendering: Server-Side Rendering (SSR)

## ✨ Features
User Authentication: Secure sign-up and login via Supabase Auth.
Dashboard: Manage your profile details and projects.
Public Portfolio: Dynamic, SEO-friendly public pages (/u/username) rendered on the server.
Server Actions: Mutations handled directly on the server for security and simplicity.
Responsive Design: Fully responsive layout using Tailwind CSS.

## 📋 Prerequisites
Node.js 18.x or later
npm, yarn, or pnpm
A Supabase Account (free tier works)

## ⚙️ Installation & Setup
Follow these steps to get the project running locally.

1. Clone or Create the Project
If you haven't already created the project:
```
git clone https://github.com/makari25/saas-portifolio.git
```

npx create-next-app@latest saas-portfolio --typescript --tailwind --eslint --appcd saas-portfolio
2. Install Dependencies
Install the necessary Supabase packages:

bash

npm install @supabase/supabase-js @supabase/ssr
3. Set Up Environment Variables
Create a file named .env.local in the root of your project:

bash

touch .env.local
Add your Supabase credentials (found in your Supabase Dashboard under Project Settings > API):

env

NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
4. Database Schema Setup
Go to your Supabase Dashboard > SQL Editor and run the following query to set up the tables and security policies:

sql

-- 1. Profiles Table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. Projects Table
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  image_url text,
  live_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. Enable Row Level Security (RLS)
alter table profiles enable row level security;
alter table projects enable row level security;

-- 4. Policies
create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);

create policy "Users can insert their own profile"
  on profiles for insert with check (auth.uid() = id);

create policy "Users can update their own profile"
  on profiles for update using (auth.uid() = id);

create policy "Projects are viewable by everyone"
  on projects for select using (true);

create policy "Users can manage their own projects"
  on projects for all using (auth.uid() = user_id);

## 🏃 Running the Project
Start the development server:

npm run dev
Open http://localhost:3000 in your browser.

## 📁 Project Structure
Key files and folders in this architecture:

text

/
├── app/
│   ├── actions.ts         # Server Actions (Backend Logic)
│   ├── layout.tsx         # Root Layout
│   ├── page.tsx           # Landing Page
│   ├── dashboard/         # Protected User Dashboard
│   │   └── page.tsx
│   └── u/
│       └── [username]/    # Dynamic Public Portfolio (SSR)
│           └── page.tsx
├── lib/
│   └── supabase/
│       ├── server.ts      # Supabase Client for Server Components
│       └── client.ts      # Supabase Client for Client Components
├── components/            # Reusable UI Components
├── middleware.ts          # Auth Middleware for Session Management
└── .env.local             # Environment Variables

## 🔐 Authentication Flow
Middleware: Checks for valid session cookies on every request.
Protected Routes: Redirects unauthenticated users from /dashboard to /login.
Server Actions: Verifies user identity on the server before writing data to the database.

### 📄 License
This project is licensed under the MIT License.# saas-portifolio
