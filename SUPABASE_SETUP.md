# Supabase Integration Setup

## Configuration

To enable Supabase integration for appointment bookings, you need to set the following environment variables in your `.env` file:

```env
# Supabase Configuration
VITE_SUPABASE_PROJECT_URL=https://rcphvsfugahdxofdnrcb.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Important:** In Vite applications, all environment variables must have the `VITE_` prefix to be exposed to client-side code.

## Supabase Database Structure

### Table: `appointments`

**Schema:**

```sql
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  birth_date DATE NOT NULL,
  email TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  tattoo_style TEXT NOT NULL,
  color BOOLEAN NOT NULL DEFAULT false,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  tattoo_duration NUMERIC(4,2) NOT NULL,
  artist_notes TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**Indexes:**
- `idx_appointments_date` on `appointment_date` (for fast date queries)
- `idx_appointments_status` on `status` (for filtering active bookings)

**Auto-update Trigger:**
- `updated_at` automatically updates on row modification

**Row Level Security (RLS):**
- Currently: Wide-open policy (allow all for testing)
- Future: Implement proper auth-based policies

**Realtime:**
- ✅ **Enabled** - PWA subscribes to INSERT/UPDATE/DELETE events

## Form Fields

The booking form on the website collects the following information:

| Field Name | Database Column | Type | Required | Notes |
|------------|----------------|------|----------|--------|
| Vorname | `first_name` | text | ✅ | |
| Nachname | `last_name` | text | ✅ | |
| Geburtsdatum | `birth_date` | date | ✅ | Must be 18+ years old |
| Telefon | `mobile_number` | text | ✅ | |
| E-Mail | `email` | text | ✅ | Validated email format |
| Gewünschte Uhrzeit | `appointment_time` | time | ✅ | Format: HH:MM:SS |
| Tattoo-Stil | `tattoo_style` | text | ✅ | e.g., Realistisch, Traditional |
| Farbe | `color` | boolean | ✅ | true = Farbig, false = Schwarz-Weiß |
| Geschätzte Dauer | `tattoo_duration` | numeric | ✅ | In hours (e.g., 3.5) |
| - | `artist_notes` | text | - | Empty initially, editable in PWA |
| - | `status` | text | ✅ | Always set to 'active' for new bookings |
| Selected Date | `appointment_date` | date | ✅ | Format: YYYY-MM-DD (ISO format) |

### Status Options
- **active** (default for new bookings from website)
- **completed** (set by artist in PWA)
- **cancelled** (set by artist in PWA)

## How It Works

1. User selects a date from the calendar
2. Calendar shows dates that already have active appointments as "booked"
3. User fills out the booking form with their details
4. Form validates all required fields (including 18+ age check)
5. On submission:
   - Date is formatted to ISO format (YYYY-MM-DD)
   - Time is formatted with seconds (HH:MM:SS)
   - Color is converted to boolean
   - Duration is converted to numeric
   - Status is automatically set to "active"
   - Data is sent to Supabase via API
6. Success/error feedback is shown to the user
7. Calendar automatically refreshes to show the new booking
8. PWA receives real-time update and displays the appointment instantly

## API Functions

### `fetchBookedDates()`
**Purpose:** Retrieve all booked appointment dates to display in calendar

**Query:**
```javascript
supabase
  .from('appointments')
  .select('appointment_date')
  .eq('status', 'active')
  .order('appointment_date', { ascending: true })
```

**Returns:** Array of unique date strings (YYYY-MM-DD format)

### `submitBookingToSupabase(formData)`
**Purpose:** Submit new appointment booking to database

**Insert:**
```javascript
supabase
  .from('appointments')
  .insert([appointmentData])
  .select()
```

**Returns:** `{ success: true, data }` or `{ success: false, error }`

## Real-time Integration

The booking system is integrated with the PWA appointment manager through Supabase's real-time features:

- When a booking is submitted from the website, it appears instantly in the PWA
- The PWA can manage appointments (edit notes, change status, cancel)
- Changes made in the PWA do not affect the website's booking functionality

## Data Flow

```
WEBSITE (Customer Facing)
    ↓
  [Booking Form]
    ↓
  submitBookingToSupabase()
    ↓
  Supabase Database
  (appointments table)
    ↓
  Real-time Subscription
    ↓
PWA (Artist Tool)
  (Shows appointment instantly)
```

## Troubleshooting

- **"Missing Supabase environment variables"**: Make sure both `VITE_SUPABASE_PROJECT_URL` and `VITE_SUPABASE_ANON_KEY` are set in your `.env` file
- **API errors**: Check that RLS policies allow inserts from anonymous users
- **Date format issues**: The integration automatically formats dates to YYYY-MM-DD as required by PostgreSQL
- **Age validation fails**: Ensure birth date calculation accounts for month and day differences
- **Calendar not showing bookings**: Check that `fetchBookedDates()` is being called on page load

## Development vs Production

**Development:**
- Use `.env` file with your environment variables
- Database has wide-open RLS policies for testing

**Production (Netlify):**
- Set environment variables in Netlify dashboard (Site settings → Environment variables)
- Consider implementing proper RLS policies based on authentication
- Ensure HTTPS is enabled (automatic with Netlify)

## Migration from Airtable

This system replaces the previous Airtable integration. Key differences:

| Aspect | Airtable | Supabase |
|--------|----------|----------|
| Authentication | API Key | Anon Key + RLS |
| API Type | REST | JavaScript SDK |
| Time Storage | Not separate | ✅ Separate TIME field |
| Real-time | ❌ No | ✅ Yes |
| Form Fields | 7 fields | 10 fields (added: birthDate, email, time, color, duration) |
| Status Values | "Lead" | "active", "completed", "cancelled" |

## Security Notes

- ⚠️ The Supabase anon key is safe to expose in client-side code
- ⚠️ RLS policies control what operations are allowed
- ⚠️ Never commit `.env` files to version control
- ⚠️ Birth date is required for legal age verification (tattoo regulations)
- ✅ Email validation is enforced at form level
- ✅ All required fields are validated before submission

