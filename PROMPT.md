# Task: single-page demo website for সমীকরণ কোচিং সেন্টার

Build a single-page demo website for a Bangladeshi coaching center. This is only a quick preview to show the client, so keep it simple, clean and polished. No backend, no framework, no build step.

## Tech
- Plain HTML + CSS + a little vanilla JS, in 3 files: index.html, style.css, script.js (in the project root)
- Must open by double-clicking index.html
- Fully responsive, mobile-first (most visitors will be on phones)
- Font: Google Fonts "Hind Siliguri" (Bangla + Latin), with a system sans-serif fallback
- All content is in Bangla

## Assets (already in the project folder)
- images/official_logo.webp
- images/founder_01_Sheikh_Ashik_Rahman.webp
- images/founder_02_Wali_Ul_Ibn_Islam_Ayon.webp
- images/founder_03_Ahashan_Ali_Koushik.webp
- reference/leaflet.png : the existing printed leaflet. Use it only as a visual and content reference (look at the colors and the list of courses/services). Do NOT copy its mistakes (see below).
- The .txt file in the project root has the source content.
- Use the images as they are, no editing.
- Look at the logo and the leaflet and take the colors: navy blue, orange/yellow, white. Navy is the main color, orange for buttons and highlights.

## Sections (in this order)
1. Sticky navbar: logo + name "সমীকরণ", links to sections, a "কল করুন" button (tel:01348563165). Hamburger menu on mobile.
2. Hero: "সমীকরণ কোচিং সেন্টার", subtitle "ক্যাডেট এন্ড স্কুল কোচিং সেন্টার", tagline "মেধা বিকাশে দৃঢ় প্রত্যয়", a "ভর্তি চলছে" badge, and 2 buttons (call, "কোর্সসমূহ দেখুন"). Short line: "মুখস্তবিদ্যা নয়, যুক্তি নির্ভর পাঠদান".
3. About: short paragraph about building a strong academic foundation and success in cadet college admission tests.
4. Courses: cards for
   - ক্যাডেট ভর্তি কোচিং (বাংলা, ইংরেজি, গণিত ও সাধারণ জ্ঞান; লিখিত ও মৌখিক)
   - প্রাথমিক (২য়-৫ম শ্রেণি): সকল বিষয়, মৌলিক ভিত্তি গঠন ও সুন্দর হাতের লেখা
   - নিম্ন মাধ্যমিক (৬ষ্ঠ-৮ম শ্রেণি): গণিত, ইংরেজি, বিজ্ঞান ও সকল আবশ্যিক বিষয়
   - মাধ্যমিক (৯ম-১০ম শ্রেণি): বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগ
   For batch time, do NOT show "[সকাল-বিকাল]" (that is an unfilled placeholder on the leaflet). Write "সকাল ও বিকাল ব্যাচ" only.
5. Special highlight: "এসএসসি ২০২৭ মডেল টেস্ট" — ৩ মাস ব্যাপী; ৩১টি অধ্যায়ভিত্তিক পরীক্ষা; ১২টি ফাইনাল মডেল টেস্ট; সলভ ক্লাস; ১ম, ২য় ও ৩য় স্থানের জন্য বিশেষ পুরস্কার; কোর্স ফি ১,৫০০ টাকা. Do not show any start date.
6. Services: a grid of 8 cards with simple emoji or inline-SVG icons:
   - অফলাইন/অনলাইন প্রোগ্রাম
   - মেধাবী ও অভিজ্ঞ শিক্ষক
   - মানসম্মত স্টাডি ম্যাটেরিয়ালস
   - কনসেপ্ট বেইজড ক্লাস
   - ইউনিক এক্সাম সিস্টেম
   - সার্বক্ষণিক (Q&A) সেবা
   - Auto SMS রেজাল্ট
   - এক্সাম এনালাইসিস রিপোর্ট
   Write a one-line description for each, based on the leaflet text. Spell "সার্বক্ষণিক" correctly (the leaflet has a typo).
7. Founders: 3 cards with photo (circular crop via CSS object-fit only, don't edit the file), name and designation:
   - Sheikh Ashik Rahman: B.Sc. in Civil Engineering, TEC, University of Rajshahi
   - Wali Ul Ibn Islam (Ayon): Lecturer, Kurigram City College
   - Ahashan Ali (Koushik): B.Sc. Engineering in EEE, BAUST, Saidpur
   Use the given details only, don't invent any extra.
8. Contact: address "ঘোষপাড়া, সেবা ক্লিনিক সংলগ্ন, হাসপাতাল রোড, কুড়িগ্রাম সদর।", phone 01348-563165 (tel: link). Use ONLY this number. No contact form. Add a placeholder box for a map with a comment in the code.
9. Footer: logo, name, copyright.

## Behavior and design
- Smooth scroll, subtle fade-in on scroll (IntersectionObserver), hover effects on cards
- Keep it light: no heavy libraries, no animation packages
- Do NOT invent testimonials, statistics, student results, teacher names or social media links
- Add alt text on all images, use semantic HTML, and make sure Bangla text is readable (good line-height)
- Add a small HTML comment at the top saying: "Demo / preview version"

## When done
Tell me which files you created and how to open the site.
