# Admin Guide: Managing Artworks via Supabase

This guide explains how to manage your artwork listings using the Supabase dashboard, since we don't have an admin interface in the MVP.

---

## Initial Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - **Project Name**: `artfolio` (or your preferred name)
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to your location
4. Wait for the project to be created (~2 minutes)

### 2. Set Up the Database

1. In your Supabase dashboard, click **SQL Editor** in the sidebar
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql` from your project
4. Paste it into the SQL editor
5. Click **Run** or press `Ctrl+Enter`
6. You should see "Success. No rows returned" - this is correct!

### 3. Create Storage Bucket

1. Click **Storage** in the sidebar
2. Click **New Bucket**
3. Enter:
   - **Name**: `artworks`
   - **Public bucket**: Toggle this ON (important!)
4. Click **Create Bucket**

### 4. Set Up Storage Policies

1. Click on the `artworks` bucket you just created
2. Go to **Policies** tab
3. Click **New Policy**
4. Under "For full customization", click **Get started**
5. Add this policy for public read access:
   - **Policy name**: `Public Access`
   - **Policy command**: `SELECT`
   - **Target roles**: `public`
   - **USING expression**: `true`
6. Click **Save Policy**

### 5. Get Your Credentials

1. Click **Settings** (gear icon) in the sidebar
2. Click **API**
3. Copy these two values:
   - **Project URL** - copy this
   - **anon public** key - copy this
4. Open your `.env.local` file in your project
5. Replace the placeholder values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

---

## Adding Your First Artwork

### Step 1: Upload the Image

1. Go to **Storage** > **artworks** bucket
2. Click **Upload File**
3. Select your artwork image
4. After upload, click on the image
5. Click **Get URL** or **Copy URL**
6. Copy this URL - you'll need it in the next step

### Step 2: Add Artwork Details

1. Go to **Table Editor** in the sidebar
2. Click on the `artworks` table
3. Click **Insert** > **Insert row**
4. Fill in the form:
   - **title**: e.g., "Abstract Dreams"
   - **description**: Brief description of the artwork
   - **price**: e.g., `150.00` (just the number)
   - **category**: Choose from: `Digital`, `Sketch`, `Painting`, or `Mixed Media`
   - **medium**: e.g., "Digital Art" or "Acrylic on Canvas"
   - **image_url**: Paste the URL you copied from Step 1
   - **is_available**: Check this box
   - **is_featured**: Check this box if you want it on the homepage
5. Click **Save**

🎉 Your artwork is now live on the website!

---

## Managing Artworks

### Viewing All Artworks

1. Go to **Table Editor** > **artworks**
2. You'll see all your artworks in a spreadsheet view

### Editing an Artwork

1. Click on any cell to edit it inline
2. Or click on a row and select **Edit** for a full form
3. Common edits:
   - Update price: Click the price cell and type new value
   - Mark as sold: Uncheck `is_available`
   - Feature/unfeature: Check/uncheck `is_featured`
4. Changes save automatically

### Deleting an Artwork

1. Click on the row you want to delete
2. Click the **trash icon** or **Delete**
3. Confirm the deletion
4. The artwork will be removed from your website

### Marking Artwork as Sold

**Don't delete sold artworks!** Instead:
1. Find the artwork row
2. Uncheck the `is_available` checkbox
3. This keeps the artwork in your database but marks it as unavailable

---

## Best Practices

### Image Guidelines

- **Format**: JPG or PNG
- **Size**: Keep under 5MB for faster loading
- **Resolution**: At least 1200px on the longest side
- **Naming**: Use descriptive names like `abstract-dreams.jpg`

### Pricing

- Enter prices as numbers only: `150.00` not `$150`
- Be consistent with decimals (always `.00` even for whole numbers)

### Descriptions

- Write 2-3 sentences
- Describe the artwork's story, inspiration, or technique
- Avoid overly technical jargon
- Focus on emotional connection

### Featured Artworks

- Feature your 6-9 best pieces for the homepage
- These should represent your style and quality
- Update featured artworks regularly to keep the site fresh

---

## Troubleshooting

### Image Not Showing

1. Check if the image URL starts with `https://`
2. Verify the `artworks` bucket is set to **Public**
3. Make sure storage policies allow public read access
4. Try opening the `image_url` in a browser - if it downloads instead of showing, the bucket might not be public

### Artwork Not Appearing on Website

1. Check if the artwork has a valid `image_url`
2. Verify all required fields are filled:
   - `title`
   - `image_url`
   - `category`
3. Try refreshing your website (hard refresh: `Ctrl+Shift+R`)

### Need to Bulk Upload?

For adding many artworks at once:
1. Prepare a CSV file with columns: title, description, price, category, medium, image_url, is_available, is_featured
2. Upload all images to Storage first
3. Copy their URLs
4. Use Supabase Table Editor's **Import from CSV** feature

---

## Quick Reference: Artwork Fields

| Field | Type | Required | Example |
|-------|------|----------|---------|
| `title` | Text | Yes | "Sunset Over Mountains" |
| `description` | Text | No | "A peaceful landscape painted during my travels..." |
| `price` | Number | No | `199.99` |
| `category` | Text | Yes | One of: `Digital`, `Sketch`, `Painting`, `Mixed Media` |
| `medium` | Text | No | "Acrylic on Canvas" |
| `image_url` | URL | Yes | `https://your-project.supabase.co/storage/v1/...` |
| `is_available` | Boolean | Auto | ✓ for yes, blank for no |
| `is_featured` | Boolean | Auto | ✓ for homepage, blank for gallery only |

---

## Next Steps

Once you're comfortable managing artworks:
1. Add 3-5 artworks to test the gallery
2. Check how they look on mobile and desktop
3. Share the link with friends for feedback
4. Monitor which artworks get the most inquiries
5. Update featured artworks based on popularity

---

Need help? Check the Supabase [documentation](https://supabase.com/docs) or reach out to me!
