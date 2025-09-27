# AirTable Integration Setup

## Configuration

To enable AirTable integration for appointment bookings, you need to set the following environment variables in your `.env` file:

```env
# AirTable Configuration
VITE_AIRTABLE_API_KEY=your_airtable_api_key_here
VITE_AIRTABLE_BASE_ID=your_airtable_base_id_here
VITE_AIRTABLE_TABLE_TERMINKALENDER=your_terminkalender_table_id_here
```

**Important:** In Vite applications, all environment variables must have the `VITE_` prefix to be exposed to client-side code.

## AirTable Table Structure

The "Terminkalender" table in AirTable should have the following fields:

| Field Name | Type | Required | Notes |
|------------|------|----------|--------|
| Name | Single line text | ✅ | Primary field (auto-combined from First + Last Name) |
| First Name | Single line text | ✅ | |
| Last Name | Single line text | ✅ | |
| Phone Number | Phone number | ✅ | |
| Appointment Date | Date | ✅ | Format: YYYY-MM-DD (ISO format) |
| Beschreibung | Long text | ✅ | Tattoo description |
| Body Part | Single line text | ✅ | |
| Tattoo Style | Single line text | ⚪ | Optional |
| Ungefähre Größe | Single line text | ✅ | Size: klein/mittel/gross |
| Fotos | Attachment | ⚪ | Reference image (not yet implemented) |
| Status | Single select | ✅ | Auto-set to "Lead" |
| Last modified | Date | - | Auto-formula field |
| Dana Notizen | Long text | - | Empty initially |

### Status Options
- Lead (default for new bookings)
- Anzahlung geleistet
- Done
- Termin cancelled

## How It Works

1. User fills out the booking form with their details
2. Form validates all required fields
3. On submission:
   - First Name and Last Name are combined into the Name field
   - Date is formatted to ISO format (YYYY-MM-DD) as required by AirTable
   - Status is automatically set to "Lead"
   - Data is sent to AirTable via API
4. Success/error feedback is shown to the user

## Note on File Uploads

File upload functionality for reference images is currently not implemented. AirTable requires files to be hosted externally (with a URL) before they can be attached to records. To enable this feature, you would need to:

1. Upload the file to a cloud storage service (e.g., AWS S3, Cloudinary)
2. Get the public URL of the uploaded file
3. Send the URL to AirTable in the 'Fotos' field

## Troubleshooting

- **"AirTable configuration is missing"**: Make sure all three environment variables are set in your `.env` file
- **API errors**: Check that your API key has write permissions for the specified base and table
- **Date format issues**: The integration automatically formats dates to DD/MM/YYYY format as required by European standards
