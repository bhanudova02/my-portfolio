import HeroImage from "../assets/hero.png";
import HeroAltImage from "../assets/hero-1.jpg";
import PromoImage from "../assets/section_img/PromotionalGridSection.png";

import BlogGooleAuthLogo from "../assets/blog/logo/blog_google_logo.jpg";
import google_login_step_img_1 from "../assets/blog/mian/google_login_step_img_1.png";
import google_login_step_img_2 from "../assets/blog/mian/google_login_step_img_2.png";
import google_login_step_img_3 from "../assets/blog/mian/google_login_step_img_3.png";
import google_login_step_img_4 from "../assets/blog/mian/google_login_step_img_4.png";
import google_login_step_img_5 from "../assets/blog/mian/google_login_step_img_5.png";
import google_login_step_img_6 from "../assets/blog/mian/google_login_step_img_6.png";
import google_login_step_img_7 from "../assets/blog/mian/google_login_step_img_7.png";
import google_login_step_img_8 from "../assets/blog/mian/google_login_step_img_8.png";
import google_login_step_img_9 from "../assets/blog/mian/google_login_step_img_9.png";
import google_login_step_img_10 from "../assets/blog/mian/google_login_step_img_10.png";
import google_login_step_img_11 from "../assets/blog/mian/google_login_step_img_11.png";
import google_login_step_img_12 from "../assets/blog/mian/google_login_step_img_12.png";
import google_login_step_img_13 from "../assets/blog/mian/google_login_step_img_13.png";
import google_login_step_img_14 from "../assets/blog/mian/google_login_step_img_14.png";
import google_login_step_img_15 from "../assets/blog/mian/google_login_step_img_15.png";
import google_login_step_img_16 from "../assets/blog/mian/google_login_step_img_16.png";
import google_login_step_img_17 from "../assets/blog/mian/google_login_step_img_17.png";
import google_login_step_img_18 from "../assets/blog/mian/google_login_step_img_18.png";
import google_login_step_img_19 from "../assets/blog/mian/google_login_step_img_19.png";
import google_login_step_img_20 from "../assets/blog/mian/google_login_step_img_20.png";
import google_login_step_img_21 from "../assets/blog/mian/google_login_step_img_21.png";
import google_login_step_img_22 from "../assets/blog/mian/google_login_step_img_22.png";
import google_login_step_img_23 from "../assets/blog/mian/google_login_step_img_23.png";
import google_login_step_img_24 from "../assets/blog/mian/google_login_step_img_24.png";
import google_login_step_img_25 from "../assets/blog/mian/google_login_step_img_25.png";
import google_login_step_img_26 from "../assets/blog/mian/google_login_step_img_26.png";
import google_login_step_img_27 from "../assets/blog/mian/google_login_step_img_27.png";
import google_login_step_img_28 from "../assets/blog/mian/google_login_step_img_28.png";
import google_login_step_img_29 from "../assets/blog/mian/google_login_step_img_29.png";


export const blogPosts = [
  {
    slug: "shopify-google-oauth-login",
    title: "How to Add Google OAuth Login in Shopify",
    excerpt: "Learn how to add Google OAuth login to your Shopify store using secure social login apps and Google Cloud OAuth setup.",
    tag: "Guides",
    readTime: "5 min read",
    date: "Feb 22, 2026",
    logo: BlogGooleAuthLogo,
    image: HeroImage,

    // ✅ Added extra useful blog metadata (optional but recommended)
    author: "Bhanu Dova",
    category: "Shopify Development",
    rating: 4.9,
    ratingCount: 126,
    keywords: [
      "Shopify Google login",
      "Shopify OAuth",
      "Google OAuth Shopify tutorial",
      "Shopify social login setup",
      "Shopify authentication guide"
    ],
    steps: [
      {
        title: "Integrating Google OAuth Login in Shopify Store Theme (Step-by-Step Guide)",
        subTitle: "",
        description_one: "In today’s ecommerce experience, customers expect fast and easy login options. One of the best ways to improve user experience and increase conversions is by adding Google OAuth Login to your Shopify store.",
        description_two: "Google login allows customers to sign in with their existing Google accounts without creating a new password, reducing friction and improving checkout completion rates.",
        description_three: "In this guide, we will walk through the complete process of adding Google OAuth login to Shopify.",
      },

      {
        title: "",
        subTitle: "Before starting, let’s understand the benefits:",
        bullets: [
          "Faster login experience for customers",
          "Reduced password fatigue and friction",
          "Increased conversion rates at checkout",
          "Trusted authentication method"
        ],
      },
      {
        title: "Step 1 — Install a Social Login App",
        subTitle: "",
        description_one: "• Open your <b>Shopify Admin dashboard</b> and click the <b>Settings</b> gear icon at the bottom left.",
        description_two: "• On the <b>Settings sidebar</b>, select the <b>Customer accounts</b> menu option",
        description_three: `• Under the <b>"Sign-in links"</b> section, ensure <b>"Customer accounts (Recommended)"</b> is selected.`,
        description_four: `• On the same <b>Customer accounts</b> page, look for the <b>Authentication</b> row (which says "Manage sign-in methods and account access") and click the <b>Manage</b> button.`,
        description_five: `• Click the <b>Manage</b> button located on that row to open your login options.`,
        description_six: `• Under the <b>"Available connections"</b> section, you will see a list of social providers.`,
        description_seven: `• Find <b>Google</b> in the list and click the <b>Connect</b> button to begin the integration.`,
        description_eight: `• You will then be prompted to enter your <b>Client ID</b> and <b>Client Secret</b> from the <b>Google Cloud Console</b>.`
      },
      {
        setps_img: [google_login_step_img_1, google_login_step_img_2, google_login_step_img_3, google_login_step_img_4, google_login_step_img_5]
      },


      {
        title: "Step 2 — Configure Google Cloud Console",
        subTitle: "Create OAuth app, consent screen, and credentials",
        description_one: "• Open the <a class='underline text-blue-800'  href='https://console.cloud.google.com/' target='_blank'><b>https://console.cloud.google.com</b></a> in a new tab.",
        description_two: "• Sign in with your Google account. If you are new to Google Cloud, complete the initial setup prompts first.",
      },
      {
        para_setps_img_slider: [
          {
            paragraph: "• From the top bar, click <b>Select a project</b> and then click <b>New Project</b>. Enter a clear project name (for example, your store name), then click <b>Create</b>.",
            image: google_login_step_img_6
          },
          {
            paragraph: "• Now select <b>“New Project”</b> from this modal to continue.",
            image: google_login_step_img_7
          },
          {
            paragraph: "• On this page, enter your project name, select your organization and parent resource, then click the Create button.",
            image: google_login_step_img_8
          },
          {
            paragraph: "• You Need Wait Few Seconds For Project Creation. After Project Creation You WIll See A Notifaiton On That Notifation Click <b>Select Project</b> Button.",
            image: google_login_step_img_9
          },
          {
            paragraph: "• Top Bar Click <b>Navigation Menu</b> (three horizontal lines) and Go To <b>APIs & Services</b> > <b>OAuth consent screen</b>.",
            image: google_login_step_img_10
          },
          {
            paragraph: "• Click APIs And Services > OAuth consent screen from the left sidebar. ",
            image: google_login_step_img_11
          },
          {
            paragraph: "• Click The Get Stated Button ",
            image: google_login_step_img_12
          },
          {
            paragraph: "• Fill The Project Inforamtion Section Form And Click Next Audience Section Select Etnernally Only And Click Next",
            image: google_login_step_img_13
          },
          {
            paragraph: "• Enter the contact email and click Next. Then select the “I agree” checkbox, click Continue, and finally click the Create button.",
            image: google_login_step_img_14
          },
          {
            paragraph: "• Click the “Create OAuth client” button to continue.",
            image: google_login_step_img_15
          },
          {
            paragraph: "• On the Create OAuth Client ID page, select the Application Type as “Web application.” Then enter any name in the Application Name field. This name is only for identification purposes and will not be visible to users. After entering the details, continue with the next configuration steps.",
            image: google_login_step_img_16
          },
          {
            paragraph: "• Click the “Add URI” button twice under Authorized JavaScript Origins and add both required URLs.",
            image: google_login_step_img_17
          },
          {
            paragraph: "• Copy the Authorized JavaScript Origins URLs from your Shopify Sign in with Google settings page. Then go back to the Google Cloud Console and paste these URLs into the Authorized JavaScript Origins “Add URI” fields. Make sure both URLs are added correctly before proceeding.",
            image: google_login_step_img_18
          },
          {
            paragraph: "• After adding the two Authorized JavaScript Origins URLs, scroll down to the Authorized Redirect URIs section. Click the “Add URI” button twice to create two fields, then enter the required redirect URLs provided by Shopify. Make sure both URLs are added correctly before continuing.",
            image: google_login_step_img_19
          },
          {
            paragraph: "• Copy the Authorized Redirect URLs from your Shopify Sign in with Google settings page. Then paste both URLs into the Authorized Redirect URIs fields in the Google Cloud Console. Ensure the URLs match exactly to avoid authentication errors. After adding all URLs, continue to the next step.",
            image: google_login_step_img_20
          },
           {
            paragraph: "• After adding the Authorized JavaScript Origins URLs and Authorized Redirect URLs, review all the entered details carefully. Once everything is correct, click the Create button to generate your OAuth Client ID and complete the setup.",
            image: google_login_step_img_21
          },
           {
            paragraph: "• After the OAuth client is created, copy the Client ID from the Google Cloud popup. Then go to your Shopify “Sign in with Google” settings page and paste the Client ID into the Credentials Client ID field. Make sure the value is copied correctly to avoid login issues.",
            image: google_login_step_img_22
          },
           {
            paragraph: "• Go to the Clients section and click your OAuth project name. You will be redirected to the project details page. Scroll down to the Client Secrets section and copy the Client Secret value, which will be required for the Shopify Google Sign-In setup.",
            image: google_login_step_img_23
          },
           {
            paragraph: "• On the Client details page, scroll down to the Client Secrets section. Copy the Client Secret value and go back to your Shopify “Sign in with Google” settings page. Paste the Client Secret into the Client Secret field to complete the credential setup.",
            image: google_login_step_img_24
          },
           {
            paragraph: "• After successfully pasting the Client ID and Client Secret into the Shopify Google Sign-In credentials fields, review the details carefully. Then click the Save button at the top to apply the changes and activate the configuration.",
            image: google_login_step_img_25
          },
           {
            paragraph: "• Now go back to the Customer Accounts page in your Shopify admin. Under the Authentication section, click the Manage button to configure the Google sign-in option.",
            image: google_login_step_img_26
          },
           {
            paragraph: "• In the Sign-in options section, click the three dots next to Google and select “Turn On.” After enabling it, open your live store website to verify that the Google login option is working properly.",
            image: google_login_step_img_27
          },
           {
            paragraph: "• Open your live store website and click the Account button in the header. Then select “Other sign-in options,” where you will see the “Continue with Google” login option available for users.",
            image: google_login_step_img_28
          },
           {
            paragraph: "• Setup is now complete. Users can successfully log in to your store using their Google account through the “Continue with Google” option.",
            image: google_login_step_img_29
          },
        ]
      },




    ],


  },
];

export function getBlogBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
