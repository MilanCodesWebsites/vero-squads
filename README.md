# vero

ai-powered nafdac product verification. snap a photo of any product, we read the nafdac number off it, verify it against the registry, and tell you exactly what you're holding.

built for a hackathon. works end to end.

## how it works

1. user uploads a photo of a product on `/verify`
2. gemini vision reads the nafdac registration number from the image
3. user enters their email and pays ₦500 via squad (bank transfer)
4. after payment, we scrape the nafdac registry for the product details
5. result shows up on screen and gets emailed to the user via resend

## tech stack

- next.js (app router, deployed on vercel)
- supabase (postgres, no auth — email is the only identifier)
- tailwind css + shadcn/ui
- gemini vision api (nafdac number extraction from images)
- squad payment api (bank transfer checkout + webhooks)
- resend (transactional email)
- separate express.js scraper on railway (puppeteer + cheerio)

## project structure

```
app/
├── verify/
│   └── page.tsx              # the verification page (upload → pay → result)
├── api/
│   ├── extract/route.ts      # sends image to gemini, returns nafdac number
│   ├── checkout/route.ts     # creates supabase record + squad payment link
│   ├── webhook/route.ts      # squad webhook → scrape → save result → email
│   └── send-report/route.ts  # sends verification report email via resend
lib/
├── supabase.ts               # public supabase client (browser polling)
└── supabase-admin.ts         # server-only supabase client (api routes)
components/                   # landing page components + shadcn/ui
```

## env vars

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
SQUAD_SECRET_KEY=
SQUAD_PUBLIC_KEY=
SCRAPER_API_URL=
SCRAPER_API_SECRET=
RESEND_API_KEY=
```

## running locally

```bash
pnpm install
cp .env.local.example .env.local
# fill in your keys
pnpm dev
```

## the flow in detail

- `/verify` page has two steps: upload + scan, then pay
- `POST /api/extract` takes a base64 image, sends it to gemini 3.1 flash, returns the nafdac number and confidence level
- `POST /api/checkout` creates a pending record in supabase, calls squad to generate a checkout url (transfer only), redirects user there
- `POST /api/webhook` receives squad's payment confirmation, verifies the hmac signature, calls the scraper service, saves the result, sends the email
- `POST /api/send-report` fetches the verification record and sends a branded html email via resend
- after payment, the verify page polls supabase every 3 seconds until the status changes to `complete`, then shows the full report

## supabase table

one table called `verifications`:

```sql
create table verifications (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  nafdac_number text,
  product_name text,
  manufacturer text,
  result jsonb,
  payment_ref text unique,
  squad_transaction_ref text,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

alter table verifications enable row level security;

create policy "allow public read by payment_ref"
  on verifications for select using (true);
```

## separate scraper service

the nafdac scraper lives in its own repo and runs on railway. see [vero-scraper](https://github.com/your-username/vero-scraper) for details.

## notes

- no auth system — email is the only user identifier
- squad is set to transfer-only (no card payments)
- the scraper has a fallback cache of known products for when the nafdac portal is down
- this is a hackathon project, not production software
