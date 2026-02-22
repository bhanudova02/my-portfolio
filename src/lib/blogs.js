import HeroImage from "../assets/hero.png";
import HeroAltImage from "../assets/hero-1.jpg";
import PromoImage from "../assets/section_img/PromotionalGridSection.png";

import BlogGooleAuthLogo from "../assets/blog/logo/blog_google_logo.jpg";
import google_login_step_img_1 from "../assets/blog/mian/google_login_step_img_1.png";
import google_login_step_img_2 from "../assets/blog/mian/google_login_step_img_2.png";
import google_login_step_img_3 from "../assets/blog/mian/google_login_step_img_3.png";
import google_login_step_img_4 from "../assets/blog/mian/google_login_step_img_4.png";
import google_login_step_img_5 from "../assets/blog/mian/google_login_step_img_5.png";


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
        subTitle: "Generate your API Credentials",
        description_one: "• Open the <a class='underline text-blue-800'  href='https://console.cloud.google.com/' target='_blank'><b>https://console.cloud.google.com</b></a> in a new tab.",
        description_two: "• On the top navigation bar, click <b>Select a project</b> and then <b>New Project</b> to name it after your store.",
        description_three: "• Navigate to <b>APIs & Services > OAuth consent screen</b> from the left-hand menu.",
        description_four: "• Choose <b>External</b> as the User Type and click <b>Create</b>.",
        description_five: "• Fill in the <b>App name</b>, <b>User support email</b>, and <b>Developer contact information</b>.",
        description_six: "• Go to the <b>Credentials</b> tab, click <b>+ Create Credentials</b>, and select <b>OAuth client ID</b>.",
        description_seven: "• Set the Application type to <b>Web application</b> and add your <b>Authorized JavaScript origins</b> and <b>Redirect URIs</b> provided by Shopify.",
        description_eight: "• Click <b>Create</b>, then copy the generated <b>Client ID</b> and <b>Client Secret</b> to use in your Shopify settings."
      },

    ],


  },
];

export function getBlogBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
