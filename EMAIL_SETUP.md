# Email Setup for GitHub Pages

Since GitHub Pages only supports static sites, you need a third-party service to handle form submissions. Here are the best options:

## Option 1: Formspree (Recommended) ⭐

**Pros:**

- Free tier: 50 submissions/month
- Easy setup (5 minutes)
- No backend required
- Works perfectly with static sites
- Spam protection included

**Setup Steps:**

1. **Sign up at [Formspree.io](https://formspree.io)**

   - Create a free account
   - Verify your email

2. **Create a new form**

   - Go to "New Form"
   - Name it "Portfolio Contact"
   - Copy your form endpoint (looks like: `https://formspree.io/f/xxxxxxxxxx`)

3. **Add to your project:**

   - Create a `.env.local` file in the root directory
   - Add: `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID`
   - Replace `YOUR_FORM_ID` with your actual Formspree form ID

4. **Update Contact.tsx:**

   - The code is already set up to use Formspree
   - Just replace `YOUR_FORMSPREE_ID` in the form action attribute with your actual ID

5. **For production (GitHub Pages):**
   - Add the environment variable to your GitHub repository secrets
   - Or hardcode it in the component (less secure but works)

**Alternative: Hardcode the endpoint** (if you don't want to use env variables):

```tsx
const formspreeEndpoint = "https://formspree.io/f/YOUR_ACTUAL_FORM_ID";
```

---

## Option 2: FormSubmit (Simplest)

**Pros:**

- Completely free
- No signup required
- Works immediately

**Setup:**

1. Change the form action to:

```tsx
<form action="https://formsubmit.co/khizernajeeb@gmail.com" method="POST">
```

2. Add hidden fields:

```tsx
<input type="hidden" name="_subject" value="Portfolio Contact Form" />
<input type="hidden" name="_captcha" value="false" />
<input type="hidden" name="_next" value="https://yourwebsite.com/thank-you" />
```

---

## Option 3: EmailJS (Client-side)

**Pros:**

- Free tier: 200 emails/month
- No backend needed
- Real-time email sending

**Setup:**

1. Sign up at [EmailJS.com](https://www.emailjs.com)
2. Create an email service
3. Install: `npm install @emailjs/browser`
4. Update Contact.tsx to use EmailJS SDK

---

## Option 4: Deploy to Vercel/Netlify

If you deploy to Vercel or Netlify instead of GitHub Pages, you can use:

- **Vercel**: Serverless functions (API routes work!)
- **Netlify**: Netlify Forms or serverless functions

This allows you to use your Resend API route that's already set up.

---

## Current Implementation

The contact form is currently set up for **Formspree**. To activate it:

1. Get your Formspree endpoint
2. Replace `YOUR_FORMSPREE_ID` in `components/Contact.tsx` (line ~50 and form action)
3. Or set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` environment variable

The form will work immediately once you add your Formspree ID!
