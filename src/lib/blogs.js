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
    // ✅ Modern Telugu Translation
    telugu: {
      title: "Shopify లో Google OAuth Login ని ఎలా యాడ్ చేయాలి",
      excerpt: "మీ Shopify Store కి Google login ని ఎలా యాడ్ చేయాలో ఈ Guide లో సింపుల్ గా తెలుసుకోండి. దీని కోసం Google Cloud Setup ఎలా చేయాలో కూడా వివరిస్తాము.",
      tag: "Guides",
      steps: [
        {
          title: "Shopify Store లో Google OAuth Login ని ఎలా సెటప్ చేయాలి (Step-by-Step)",
          subTitle: "",
          description_one: "ఈ రోజుల్లో Online Shopping చేసే కస్టమర్లు ఫాస్ట్ గా లాగిన్ అవ్వాలని కోరుకుంటారు. మీ Shopify Store లో Google OAuth Login యాడ్ చేయడం వల్ల User Experience మెరుగుపడుతుంది మరియు Sales కూడా పెరుగుతాయి.",
          description_two: "Google Login వల్ల కస్టమర్లు వాళ్ళ ఆల్రెడీ ఉన్న Google Accounts తోనే లాగిన్ అవ్వచ్చు. కొత్త Password క్రియేట్ చేయాల్సిన అవసరం ఉండదు, దీనివల్ల Checkout Process ఈజీ అవుతుంది.",
          description_three: "ఈ కంప్లీట్ Guide లో Google Login యాడ్ చేసే Process ని Step-by-Step చూద్దాం.",
        },
        {
          title: "",
          subTitle: "ముందుగా దీని వల్ల వచ్చే ఉపయోగాలు చూద్దాం:",
          bullets: [
            "కస్టమర్లకు ఫాస్ట్ Login Experience",
            "Password గుర్తుపెట్టుకునే తలనొప్పి ఉండదు",
            "Checkout Time లో Conversion Rate పెరుగుతుంది",
            "Safe మరియు Secure లాగిన్ మెథడ్"
          ],
        },
        {
          title: "Step 1 — Customer Accounts Settings చెక్ చేయండి",
          subTitle: "",
          description_one: "• మీ <b>Shopify Admin Dashboard</b> ఓపెన్ చేసి, కింద ఉన్న <b>Settings</b> ఐకాన్ Click చేయండి.",
          description_two: "• <b>Settings Sidebar</b> లో, <b>Customer accounts</b> Option ని సెలెక్ట్ చేయండి.",
          description_three: `• <b>"Sign-in links"</b> Section లో <b>"Customer accounts (Recommended)"</b> సెలెక్ట్ అయి ఉందో లేదో చూడండి.`,
          description_four: `• అదే పేజీలో <b>Authentication</b> Row ని వెతికి <b>Manage</b> బటన్ ని Click చేయండి.`,
          description_five: `• ఈ <b>Manage</b> బటన్ Click చేయడం వల్ల మీకు Login Options కనిపిస్తాయి.`,
          description_six: `• <b>"Available connections"</b> Section కింద మీకు రకరకాల Social Providers కనిపిస్తారు.`,
          description_seven: `• అక్కడ <b>Google</b> ని వెతికి <b>Connect</b> బటన్ ని Click చేసి Process స్టార్ట్ చేయండి.`,
          description_eight: `• ఇప్పుడు మీరు <b>Google Cloud Console</b> నుండి వచ్చే <b>Client ID</b> మరియు <b>Client Secret</b> ని ఇక్కడ ఎంటర్ చేయాల్సి ఉంటుంది.`
        },
        {
          // Images
        },
        {
          title: "Step 2 — Google Cloud Console సెటప్ చేయండి",
          subTitle: "OAuth App మరియు Credentials క్రియేట్ చేయడం",
          description_one: "• కొత్త Tab లో <a class='underline text-blue-800' href='https://console.cloud.google.com/' target='_blank'><b>https://console.cloud.google.com</b></a> ని ఓపెన్ చేయండి.",
          description_two: "• మీ Google Account తో సైన్ ఇన్ అవ్వండి. ఒకవేళ మీరు ఫస్ట్ టైమ్ వాడుతుంటే Setup Prompts ని ఫాలో అవ్వండి.",
        },
        {
          para_setps_img_slider: [
            {
              paragraph: "• పైన ఉన్న బార్ లో <b>Select a project</b> Click చేసి, <b>New Project</b> ని ఎంచుకోండి. మీ Store పేరుని Project Name గా ఇచ్చి <b>Create</b> Click చేయండి.",
              image: google_login_step_img_6
            },
            {
              paragraph: "• కొనసాగించడానికి <b>“New Project”</b> ని సెలెక్ట్ చేసుకోండి.",
              image: google_login_step_img_7
            },
            {
              paragraph: "• మీ Project Details ఎంటర్ చేసి <b>Create</b> బటన్ ని నొక్కండి.",
              image: google_login_step_img_8
            },
            {
              paragraph: "• Project క్రియేట్ అవ్వడానికి కొన్ని సెకన్లు పడుతుంది. ఆ తర్వాత వచ్చే Notification లో <b>Select Project</b> ని Click చేయండి.",
              image: google_login_step_img_9
            },
            {
              paragraph: "• Navigation Menu లో <b>APIs & Services</b> కి వెళ్లి <b>OAuth consent screen</b> Option ని ఎంచుకోండి.",
              image: google_login_step_img_10
            },
            {
              paragraph: "• Sidebar లో ఉన్న <b>OAuth consent screen</b> ని Click చేయండి.",
              image: google_login_step_img_11
            },
            {
              paragraph: "• <b>Get Started</b> బటన్ ని Click చేయండి.",
              image: google_login_step_img_12
            },
            {
              paragraph: "• మీ Project Information ఫిల్ చేసి Next Click చేయండి. Audience లో <b>External</b> సెలెక్ట్ చేయండి.",
              image: google_login_step_img_13
            },
            {
              paragraph: "• మీ Email ఇచ్చి, అన్ని Conditions కి అంగీకరిస్తూ <b>Create</b> Click చేయండి.",
              image: google_login_step_img_14
            },
            {
              paragraph: "• ఇప్పుడు <b>“Create OAuth client”</b> బటన్ ని Click చేయండి.",
              image: google_login_step_img_15
            },
            {
              paragraph: "• Application Type లో <b>“Web application”</b> సెలెక్ట్ చేయండి మరియు దానికి ఒక పేరు ఇవ్వండి.",
              image: google_login_step_img_16
            },
            {
              paragraph: "• Authorized JavaScript Origins లో <b>“Add URI”</b> Click చేసి అవసరమైన Links ని యాడ్ చేయండి.",
              image: google_login_step_img_17
            },
            {
              paragraph: "• మీ Shopify Settings నుండి Link ని Copy చేసి ఇక్కడ Paste చేయండి.",
              image: google_login_step_img_18
            },
            {
              paragraph: "• Authorized Redirect URIs లో కూడా Shopify ఇచ్చిన Redirect URL ని యాడ్ చేయండి.",
              image: google_login_step_img_19
            },
            {
              paragraph: "• మీ Shopify Admin నుండి Redirect URL ని Copy చేసి ఇక్కడ Save చేయండి.",
              image: google_login_step_img_20
            },
            {
              paragraph: "• అన్ని Details సరిగ్గా ఉన్నాయో లేదో చూసి <b>Create</b> Click చేయండి.",
              image: google_login_step_img_21
            },
            {
              paragraph: "• ఇప్పుడు క్రియేట్ అయిన <b>Client ID</b> ని Copy చేసి మీ Shopify Settings లో Paste చేయండి.",
              image: google_login_step_img_22
            },
            {
              paragraph: "• Project Details లోకి వెళ్లి <b>Client Secret</b> ని కూడా Copy చేయండి.",
              image: google_login_step_img_23
            },
            {
              paragraph: "• Copy చేసిన <b>Client Secret</b> ని Shopify Dashboard లో Save చేయండి.",
              image: google_login_step_img_24
            },
            {
              paragraph: "• వివరాలన్నీ చెక్ చేసుకుని పైన ఉన్న <b>Save</b> బటన్ ని Click చేయండి.",
              image: google_login_step_img_25
            },
            {
              paragraph: "• తిరిగి మీ Shopify Admin లోని Customer Accounts పేజీ కి వెళ్లి <b>Manage</b> Click చేయండి.",
              image: google_login_step_img_26
            },
            {
              paragraph: "• Google Login పక్కన ఉన్న మూడు చుక్కలపై Click చేసి <b>“Turn On”</b> చేయండి.",
              image: google_login_step_img_27
            },
            {
              paragraph: "• ఇప్పుడు మీ వెబ్‌సైట్ ఓపెన్ చేసి Account బటన్ Click చేస్తే <b>“Continue with Google”</b> Option కనిపిస్తుంది.",
              image: google_login_step_img_28
            },
            {
              paragraph: "• Setup కంప్లీట్ అయింది. కస్టమర్లు ఇప్పుడు ఈజీగా Google తో లాగిన్ అవ్వచ్చు.",
              image: google_login_step_img_29
            },
          ]
        },
      ]
    },
    // ✅ Modern Hindi Translation (Mixed with English)
    hindi: {
      title: "Shopify में Google OAuth Login कैसे ऐड करें",
      excerpt: "अपने Shopify store में Google login ऐड करने का आसान तरीका इस Guide में सीखें। इसके लिए Google Cloud setup कैसे करना है, यह भी हम बताएंगे।",
      tag: "Guides",
      steps: [
        {
          title: "Shopify Store में Google OAuth Login सेट करने का Step-by-Step तरीका",
          subTitle: "",
          description_one: "आज के समय में Online Shopping करने वाले कस्टूमर्स फ़ास्ट लॉगिन चाहते हैं। अपने Shopify Store में Google OAuth Login ऐड करने से User Experience बेहतर होता है और Sales भी बढ़ती हैं।",
          description_two: "Google Login की मदद से कस्टूमर्स अपने पुराने Google Accounts से ही लॉगिन कर सकते हैं। नया Password बनाने की ज़रूरत नहीं होती, जिससे Checkout Process आसान हो जाता है।",
          description_three: "इस कम्प्लीट Guide में हम Google Login ऐड करने का Process Step-by-Step देखेंगे।",
        },
        {
          title: "",
          subTitle: "शुरू करने से पहले इसके फायदे जान लेते हैं:",
          bullets: [
            "कस्टूमर्स के लिए फ़ास्ट Login Experience",
            "Password याद रखने की टेंशन खत्म",
            "Checkout के समय Conversion Rate बढ़ता है",
            "Safe और Secure लॉगिन मेथड"
          ],
        },
        {
          title: "Step 1 — Customer Accounts Settings चेक करें",
          subTitle: "",
          description_one: "• अपना <b>Shopify Admin Dashboard</b> ओपन करें और नीचे दिए गए <b>Settings</b> आइकॉन पर Click करें.",
          description_two: "• <b>Settings Sidebar</b> में, <b>Customer accounts</b> Option को सेलेक्ट करें.",
          description_three: `• <b>"Sign-in links"</b> Section में <b>"Customer accounts (Recommended)"</b> सेलेक्ट है या नहीं, यह चेक करें.`,
          description_four: `• उसी पेज पर <b>Authentication</b> Row ढूँढें और <b>Manage</b> बटन पर Click करें.`,
          description_five: `• <b>Manage</b> बटन Click करने पर आपको Login Options दिखाई देंगे.`,
          description_six: `• <b>"Available connections"</b> Section के नीचे आपको कई Social Providers मिलेंगे.`,
          description_seven: `• वहां <b>Google</b> को ढूँढें और <b>Connect</b> बटन पर Click करके Process शुरू करें.`,
          description_eight: `• अब आपको <b>Google Cloud Console</b> से मिलने वाला <b>Client ID</b> और <b>Client Secret</b> यहाँ एंटर करना होगा.`
        },
        {
          // Images
        },
        {
          title: "Step 2 — Google Cloud Console सेटअप करें",
          subTitle: "OAuth App और Credentials क्रिएट करना",
          description_one: "• नए Tab में <a class='underline text-blue-800' href='https://console.cloud.google.com/' target='_blank'><b>https://console.cloud.google.com</b></a> ओपन करें.",
          description_two: "• अपने Google Account से साइन इन करें. अगर आप पहली बार इस्तेमाल कर रहे हैं, तो Setup Prompts को फॉलो करें.",
        },
        {
          para_setps_img_slider: [
            {
              paragraph: "• ऊपर दिए गए बार में <b>Select a project</b> पर Click करें और <b>New Project</b> चुनें. अपने स्टोर का नाम Project Name में दें और <b>Create</b> पर Click करें.",
              image: google_login_step_img_6
            },
            {
              paragraph: "• आगे बढ़ने के लिए इस Modal से <b>“New Project”</b> सेलेक्ट करें.",
              image: google_login_step_img_7
            },
            {
              paragraph: "• अपनी Project Details एंटर करें और <b>Create</b> बटन दबाएं.",
              image: google_login_step_img_8
            },
            {
              paragraph: "• Project क्रिएट होने में कुछ सेकंड्स लगेंगे. उसके बाद आने वाले Notification में <b>Select Project</b> पर Click करें.",
              image: google_login_step_img_9
            },
            {
              paragraph: "• Navigation Menu में <b>APIs & Services</b> पर जाएं और <b>OAuth consent screen</b> Option चुनें.",
              image: google_login_step_img_10
            },
            {
              paragraph: "• Sidebar में दिए गए <b>OAuth consent screen</b> पर Click करें.",
              image: google_login_step_img_11
            },
            {
              paragraph: "• <b>Get Started</b> बटन पर Click करें.",
              image: google_login_step_img_12
            },
            {
              paragraph: "• अपनी Project Information भरें और Next Click करें. Audience में <b>External</b> सेलेक्ट करें.",
              image: google_login_step_img_13
            },
            {
              paragraph: "• अपना Email दें और सभी Conditions को मानकर <b>Create</b> पर Click करें.",
              image: google_login_step_img_14
            },
            {
              paragraph: "• अब <b>“Create OAuth client”</b> बटन पर Click करें.",
              image: google_login_step_img_15
            },
            {
              paragraph: "• Application Type में <b>“Web application”</b> चुनें और उसे एक नाम दें.",
              image: google_login_step_img_16
            },
            {
              paragraph: "• Authorized JavaScript Origins में <b>“Add URI”</b> पर Click करके ज़रूरी Links ऐड करें.",
              image: google_login_step_img_17
            },
            {
              paragraph: "• अपनी Shopify Settings से Link कॉपी करके यहाँ Paste करें.",
              image: google_login_step_img_18
            },
            {
              paragraph: "• Authorized Redirect URIs में भी Shopify द्वारा दिया गया Redirect URL ऐड करें.",
              image: google_login_step_img_19
            },
            {
              paragraph: "• अपने Shopify Admin से Redirect URL कॉपी करके यहाँ सेव करें.",
              image: google_login_step_img_20
            },
            {
              paragraph: "• सभी Details चेक करें और <b>Create</b> पर Click करें.",
              image: google_login_step_img_21
            },
            {
              paragraph: "• अब क्रिएट हुआ <b>Client ID</b> कॉपी करें और अपनी Shopify Settings में Paste करें.",
              image: google_login_step_img_22
            },
            {
              paragraph: "• Project Details में जाकर <b>Client Secret</b> को भी कॉपी करें.",
              image: google_login_step_img_23
            },
            {
              paragraph: "• कॉपी किया हुआ <b>Client Secret</b> अपनी Shopify Dashboard में सेव करें.",
              image: google_login_step_img_24
            },
            {
              paragraph: "• सभी डिटेल्स चेक करके ऊपर दिए गए <b>Save</b> बटन पर Click करें.",
              image: google_login_step_img_25
            },
            {
              paragraph: "• वापस अपने Shopify Admin के Customer Accounts पेज पर जाएं और <b>Manage</b> पर Click करें.",
              image: google_login_step_img_26
            },
            {
              paragraph: "• Google Login के पास दिए गए तीन डॉट्स पर Click करके <b>“Turn On”</b> करें.",
              image: google_login_step_img_27
            },
            {
              paragraph: "• अब अपनी वेबसाइट ओपन करें और Account बटन पर Click करें, वहां आपको <b>“Continue with Google”</b> Option दिखेगा.",
              image: google_login_step_img_28
            },
            {
              paragraph: "• Setup कम्पलीट हो गया है. कस्टूमर्स अब आसानी से Google से लॉगिन कर पाएंगे.",
              image: google_login_step_img_29
            },
          ]
        },
      ]
    },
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
