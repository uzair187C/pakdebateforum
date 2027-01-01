/**
 * PAK DEBATE FORUM — Public Localization Module (I18N)
 * English (en) ↔ Simplified Chinese (zh-CN)
 * ────────────────────────────────────────────────────────────
 * Single lightweight translation dictionary & engine for the public website.
 */

const I18N = {
  lang: 'en',

  /* ══════════════════════════════════════════════════════════
   * ENGLISH DICTIONARY
   * ══════════════════════════════════════════════════════════ */
  en: {
    /* ── Shared states, forms and errors ────── */
    "btn.try_again": "Try Again",
    "btn.watch": "Watch Video",
    "status.closed": "Registration Closed",
    "program.years": "years",
    "program.coach": "Coach",
    "event.ended": "This event has ended",
    "event.new_tab": "(opens in a new tab)",
    "events.none_title": "No Upcoming Events Right Now",
    "events.none_text": "New tournaments and workshops are announced here first. Get in touch to hear about the next one.",
    "state.error_title": "Something Went Wrong",
    "state.error_text": "We couldn't load this right now. Check your connection and try again.",
    "resources.soon": "Coming soon",
    "form.required": "Please fill in this field.",
    "form.email": "Please enter a valid email address, like name@example.com.",
    "form.age": "Please enter an age between 8 and 99.",
    "form.sending": "Sending…",
    "form.offline": "We couldn't reach the server. Check your connection and try again.",
    "form.number": "Please enter a whole number.",
    "team.title": "Register",
    "team.name": "Name of representative",
    "team.email": "Representative email",
    "team.institution": "Institution",
    "team.institution_hint": "Write N/A if independent.",
    "team.contact": "Alternative contact",
    "team.contact_hint": "WhatsApp number with country code, Discord username, etc.",
    "team.teams": "Number of team slots",
    "team.judges": "Number of judge slots",
    "team.judges_hint": "N–1: one judge fewer than your teams.",
    "team.notes": "Anything else you would like us to know?",
    "team.submit": "Submit registration",
    "contact.sent": "Message sent! We'll get back to you within 1–2 business days.",
    "register.target_label": "Programme or Event",
    "register.choose": "— Select a programme or event —",
    "register.choose_failed": "Could not load the list. Please refresh the page.",
    "register.group_programs": "Academy Programmes",
    "register.group_events": "Events Open for Registration",
    "register.event_title": "Event Registration",
    "register.event_subtitle": "Complete the form to register for this event. Our team will contact you to confirm your place.",
    "register.program_title": "Programme Application",
    "register.program_subtitle": "Complete the form to apply for this programme. Our team will follow up within 2 business days.",
    "register.received": "Your registration has been received (reference {id}). We will contact you at {email} shortly.",
    "nav.search": "Search",
    "nav.dark": "Dark mode",
    "nav.light": "Light mode",
    "nav.switch_lang": "Switch language",
    "nav.switch_theme": "Switch between dark and light mode",
    "e404.title": "Motion Not Found",
    "e404.text": "The page you are looking for does not exist or has moved.",
    "e500.title": "We'll Be Right Back",
    "e500.text": "Something went wrong on our side. Please try again in a moment.",
    "search.count": "{n} results for “{q}”",
    "search.count_one": "1 result for “{q}”",

    /* ── Nav & Header ───────────────────────── */
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.events': 'Events',
    'nav.academy': 'Academy',
    "nav.results": "Results",
    'nav.resources': 'Resources',
    'nav.contact': 'Contact',
    'nav.join': 'Join PDF',
    'nav.explore_programs': 'Explore Programs',
    'nav.search_title': 'Search site',

    /* ── Footer ─────────────────────────────── */
    'footer.tagline': 'Train your voice. Sharpen your mind. Compete with purpose.',
    'footer.explore': 'Explore',
    'footer.learn': 'Learn',
    'footer.connect': 'Connect',
    'footer.about': 'About PDF',
    'footer.events': 'Events',
    'footer.results': 'Results',
    'footer.academy': 'Academy',
    'footer.programs': 'Programs',
    'footer.coaches': 'Coaches',
    'footer.resources': 'Resources',
    'footer.contact': 'Contact Us',
    'footer.feedback': 'Feedback',
    'footer.register': 'Register',
    'footer.admin': 'Admin',
    'footer.copyright': 'Pak Debate Forum. All rights reserved.',

    /* ── Common UI / Buttons / Badges / Status / Filters ── */
    'btn.learn_more': 'Learn More',
    'btn.explore_academy': 'Explore Academy',
    'btn.view_all_events': 'View All Events',
    'btn.view_programs': 'View All Programs',
    'btn.view_program': 'View Program →',
    'btn.view_details': 'View Details →',
    'btn.submit': 'Submit Application',
    'btn.send_message': 'Send Message',
    'btn.get_in_touch': 'Get in Touch',
    'btn.register_now': 'Register Now',
    'btn.contact_us': 'Contact Us',
    'btn.apply_academy': 'Apply to the Academy',
    'btn.download_pdf': 'Download Resource',
    'btn.filter_all': 'All',
    'btn.filter_upcoming': 'Upcoming',
    'btn.filter_open': 'Open',
    'btn.filter_completed': 'Completed',
    'btn.back_home': 'Return to Homepage',

    'status.upcoming': 'Upcoming',
    'status.open': 'Open for Registration',
    'status.completed': 'Completed',
    'status.cancelled': 'Cancelled',
    'status.active': 'Active',
    'status.archived': 'Archived',

    'category.debate': 'Debate',
    'category.public_speaking': 'Public Speaking',
    'category.writing': 'Writing & Research',
    'category.workshop': 'Workshop',
    'category.workshops': 'Workshops',
    'category.formats': 'Format Guides',
    'category.motions': 'Motion Banks',
    'category.guides': 'Handbooks',
    'category.videos': 'Video Tutorials',
    'category.results': 'Results',
    'type.tournament': 'Tournament',
    'type.workshop': 'Workshop',
    'type.seminar': 'Seminar',
    'type.webinar': 'Webinar',
    'type.camp': 'Intensive Camp',
    'mode.in_person': 'In-Person',
    'mode.online': 'Online',
    'mode.hybrid': 'Hybrid',
    'level.beginner': 'Beginner',
    'level.intermediate': 'Intermediate',
    'level.advanced': 'Advanced',
    'level.all': 'All Levels',
    'filetype.pdf': 'PDF Document',
    'filetype.video': 'Video',
    'filetype.link': 'Web Link',
    'filetype.doc': 'Document',

    /* ── Homepage (index.html) ────────────────── */
    'home.hero_title_1': 'Compete.',
    'home.hero_title_2': 'Train.',
    'home.hero_title_3': 'Connect.',
    "home.hero_subtitle": "Pak Debate Forum is an international debate organization and academy, founded in Pakistan and open to the world. We run tournaments, train speakers and adjudicators, and help debaters reach the global circuit.",
    'home.why_title': 'Making the International Circuit Accessible',
    "home.why_p1": "Pak Debate Forum was founded to increase Pakistani representation at major international tournaments, and to open debate training to people wherever they live or study.",
    "home.why_p2": "We run tournaments that bring delegations from many countries, offer training programmes, develop adjudicators to international standards, and help with costs where money is the barrier.",
    'home.quote_text_1': '"Debate is not about winning arguments. It is about sharpening minds, fostering truth, and giving voice to conviction."',
    'home.quote_author_1': 'Pak Debate Forum Founding Principle',
    'home.stat_nations': 'Nations',
    'home.stat_nations_sub': '2026 Pre-WSDC',
    'home.stat_teams': 'Teams',
    'home.stat_teams_sub': '2026 Pre-WSDC',
    'home.stat_waivers': 'Fee Waivers',
    'home.stat_waivers_sub': 'Awarded at Pre-WSDC',
    'home.sofia_title': 'WUDC Sofia — Scholarship Support',
    'home.sofia_p1': "PDF committed partial sponsorship of 20–40% of cost toward the LUMS team's trip to the World Universities Debating Championship in Sofia. Ahmad Bin Tahir and Daud Ali Kharal of LUMS received the scholarship.",
    "home.sofia_p2": "PDF raised $1,200 through the Pak Debate Forum Open to support the journey.",
    'home.results_btn': 'View All Results →',
    'home.sofia_stat_1_lbl': 'Raised through PDF Open',
    'home.sofia_stat_2_lbl': 'FLTRP Community Scholarship',
    'home.builds_title': 'Four Ways to Engage',
    "home.compete_title": "Compete",
    "home.compete_desc": "Tournaments in British Parliamentary, Asian Parliamentary and World Schools formats, at national and international level.",
    "home.train_title": "Train",
    "home.train_desc": "Academy programmes and community workshops, from your first speech to competitive level.",
    "home.learn_title": "Learn",
    "home.learn_desc": "Format guides, practice motions and adjudication materials in our resource library.",
    "home.connect_title": "Connect",
    "home.connect_desc": "Partnerships with universities, schools and debating societies.",
    "home.acad_prev_title": "Training at Every Level",
    "home.acad_prev_sub": "PDF Academy ran its first cohort in September 2024, followed by community workshops at UoL, UCP and CMH Lahore in 2026.",
    'home.upcoming_events': 'Upcoming Events',
    "home.upcoming_sub": "Tournaments, workshops and seminars open to you.",
    'home.network_title': 'Who We Work With',
    'home.join_title': 'Join the Circuit',
    "home.join_text": "First-time speaker, experienced debater or an institution looking to collaborate: there is a place for you here.",
    'network.collaboration': 'Collaboration',
    'network.partner': 'Scholarship Partner',
    'network.host': 'Workshop Host',

    /* ── About Page (about.html) ───────────── */
    "about.hero_title": "Built for Access. Proven on the World Stage.",
    "about.hero_subtitle": "Pak Debate Forum is an international debate organization and academy, founded in Pakistan to increase representation, train debaters, and fund access to the global debating circuit.",
    "about.why_title": "Why Pak Debate Forum Exists",
    "about.why_p1": "PDF was founded to increase Pakistani representation at major international tournaments, and to build the training, funding and organisation that make it possible to keep taking part.",
    "about.why_p2": "From running Pakistan's Pre-WSDC with 37 nations to sponsoring debaters at WUDC Sofia, PDF creates pathways where there were none before.",
    "about.access_title": "How PDF Creates Access",
    "about.compete_title": "Competition",
    "about.compete_desc": "Our tournaments prepare teams for international circuits, from the Pre-WSDC (37 nations, 60 teams) to the Ramadan Debates Open and the Blackstone Invitational.",
    "about.train_title": "Training",
    "about.train_desc": "The PDF Academy teaches from beginner to advanced level, and community workshops at UoL, UCP, UMT and CMH Lahore bring training to university societies.",
    "about.fund_title": "Funding",
    "about.fund_desc": "$2,200 in fee waivers at the Pre-WSDC, $1,200 raised through the PDF Open for WUDC Sofia, and a $700 FLTRP community scholarship.",
    'about.leadership_title': 'Meet the Team',
    'about.leadership_sub': 'The people behind Pak Debate Forum.',
    'about.impact_title': 'Where PDF Has Made a Difference',
    'about.impact_krabi_title': 'Krabi ABP — Funding Participation',
    "about.impact_krabi_desc": "PDF ran Pakistan Pre-ABP 2024 to help fund Pakistani teams at the Asian British Parliamentary Championship in Krabi, Thailand.",
    'about.impact_sofia_title': 'WUDC Sofia — Scholarship Support',
    'about.impact_sofia_desc': "PDF committed partial sponsorship of 20–40% of cost toward the LUMS team's trip to WUDC Sofia. Ahmad Bin Tahir and Daud Ali Kharal received the scholarship. PDF raised $1,200 through the Pak Debate Forum Open.",
    'about.impact_fltrp_title': 'FLTRP — Community Scholarship',
    'about.impact_fltrp_desc': 'FLTRP granted $700 toward the community scholarship initiative — funding fee subsidies, international slots, and training initiatives that broaden access beyond institutional debating circles.',
    "about.ecosystem_title": "Our Tournaments",
    "about.ecosystem_subtitle": "The events and series PDF runs or co-organises.",
    'about.cta_title': "Be Part of What We're Building",
    'about.cta_text': 'Whether you want to compete, train, or collaborate — PDF is open to students, institutions, and debaters worldwide.',

    'team.wassay_name': 'Abdul Wassay',
    'team.wassay_role': 'Co-Founder',
    'team.wassay_bio': 'Manages tournaments, logistics, and partnerships. Ensures every PDF event runs with precision and professionalism.',
    'team.hamza_name': 'Hamza Javed',
    'team.hamza_role': 'Co-Founder',
    'team.hamza_bio': 'Leads curriculum development and coaching programmes. National circuit veteran with deep expertise in BP and Asian formats.',
    'team.jawad_name': 'Jawad Ahmad',
    'team.jawad_role': 'Vice President',
    "team.jawad_bio": "Competitive debater and education advocate working to make debate training accessible across Pakistan.",

    'eco.wsdc_role': 'International · World Schools',
    'eco.ramadan_role': 'National · BP',
    'eco.abp_role': 'National · Asian BP',
    'eco.pdf_open_role': 'National · BP',
    'eco.prenats_role': 'Preparatory',
    'eco.urdu_role': 'Novice · Urdu',
    'eco.blackstone_role': 'Invitational',
    'eco.umt_role': 'Co-organization',

    /* ── Academy Page (academy.html) ───────── */
    'academy.hero_title': 'Structured Training for Speakers and Adjudicators',
    'academy.hero_subtitle': 'Structured training for speakers, debaters, and adjudicators — from foundations to international readiness. Founded in Pakistan, open to all.',
    'academy.hero_podium_tagline': 'Let the podium be yours.',
    "academy.why_title": "Why the Academy Exists",
    "academy.why_p1": "The PDF Academy is the training arm of Pak Debate Forum. Its programmes take speakers, debaters and adjudicators from beginner to competitive level.",
    "academy.why_p2": "The first cohort ran in September 2024. In 2026 we took the training to university debating societies through community workshops.",
    'academy.stat1_title': 'First Academy Cohort',
    'academy.stat2_title': 'Community Workshops',
    'academy.pathway_title': 'From Foundations to International Readiness',
    'academy.stage1_title': 'Foundations',
    'academy.stage1_desc': 'Argument structure, delivery basics, and format orientation.',
    'academy.stage2_title': 'Skills',
    'academy.stage2_desc': 'Refutation, case building, strategic speaking, and engagement techniques.',
    'academy.stage3_title': 'Competitive Application',
    'academy.stage3_desc': 'Tournament preparation, format mastery (BP, AP, WS), and practice rounds.',
    'academy.stage4_title': 'Advanced Development',
    'academy.stage4_desc': 'Adjudication training, coaching skills, and institutional development.',
    'academy.stage5_title': 'International Readiness',
    'academy.stage5_desc': 'Preparation for WSDC, WUDC, ABP, and other international circuit events.',
    "academy.workshop_title": "Community Workshops",
    "academy.workshop_sub": "In 2026 PDF ran workshops at university debating societies, covering judging, competitive training and feedback.",
    'academy.programs_title': 'Academy Programs',
    'academy.cta_title': 'Start Your Journey',
    'academy.cta_text': 'Explore current programmes, or get in touch to discuss training for your institution or society.',

    /* ── Resources Page (resources.html) ───── */
    "resources.hero_title": "Resources",
    "resources.hero_subtitle": "Format guides, motion banks, handbooks and training videos.",
    'resources.cta_title': 'Looking for Specific Material?',
    'resources.cta_text': 'Get in touch to request custom motion banks, workshop slide decks, or format orientation guides.',
    'resources.empty': 'No resources found.',

    /* ── Contact Page (contact.html) ───────── */
    "contact.hero_title": "Contact Us",
    "contact.details_title": "Contact Details",
    'contact.hero_subtitle': 'Have questions about programs, tournament partnerships, or institutional coaching? Reach out to our team.',
    'contact.info_email': 'Email',
    'contact.info_location': 'Location',
    'contact.info_hours': 'Hours',
    'contact.info_hours_val': 'Mon–Fri, 10:00am – 6:00pm PKT',
    'contact.name_label': 'Full Name',
    'contact.name_placeholder': 'Your full name',
    'contact.email_label': 'Email Address',
    'contact.email_placeholder': 'your.name@example.com',
    'contact.category_label': 'Inquiry Category',
    'contact.message_label': 'Your Message',
    'contact.message_placeholder': 'How can we help you?',
    'contact.subj_general': 'General Enquiry',
    'contact.subj_program': 'Programme Question',
    'contact.subj_event': 'Event Question',
    'contact.subj_coach': 'Coaching Enquiry',
    'contact.subj_website': 'Partnership / Other',

    /* ── Register Page (register.html) ─────── */
    'register.hero_title': 'Join a PDF Program or Event',
    'register.hero_subtitle': 'Fill out the application below to secure your spot in our upcoming academy programs or competitive tournaments.',
    'register.phone_label': 'Phone Number',
    'register.age_label': 'Age',
    'register.age_placeholder': 'Your age',
    'register.inst_placeholder': 'Name of your institution',
    'register.exp_choose': '— Select —',
    'contact.form_title': 'Send a Message',
    'register.exp_label': 'Debate Experience Level',
    'register.exp_beginner': 'Beginner (0-1 years)',
    'register.exp_intermediate': 'Intermediate (1-3 years)',
    'register.exp_advanced': 'Advanced (3+ years)',
    'register.notes_label': 'Additional Notes / Equity Request',
    'register.notes_placeholder': 'Any specific requirements or comments...',

    /* ── Feedback Page (feedback.html) ─────── */

    /* ── Search Page (search.html) ─────────── */
    'search.hero_title': 'Search Pak Debate Forum',
    'search.input_placeholder': 'Search programs, events, resources...',
    "search.lead": "Find programs, events, resources and coaches.",
    'search.clear': 'Clear search',
    'search.tab_all': 'All Results',
    'search.tab_programs': 'Programs',
    'search.tab_events': 'Events',
    'search.tab_resources': 'Resources',
    'search.tab_coaches': 'Coaches',
    "search.loading": "Searching...",
    'search.empty_title': 'No Results Found',
    'search.empty_desc': "We couldn't find any matches for your query. Try broadening your keywords.",
    "search.initial_desc": "Type at least two letters to search the site.",

    /* ── Coaches Page (coaches.html) ───────── */
    'coaches.hero_title': 'Meet the Coaches',
    'coaches.hero_subtitle': 'Our coaches bring national and international competitive experience. Every programme is designed and delivered by practitioners, not theorists.',
    'coaches.empty': 'No coaches listed yet.',

    /* ── Event / Program Details Page ──────── */
    'event.details': 'Event Details',
    'event.back_all': '← All Events',
    'event.related_program': 'Related Programme',
    'event.not_open': 'Not Open Yet',
    'event.closed': 'Registration Closed',
    'event.deadline': 'Deadline',
    'event.fee': 'Fee',
    'event.free': 'Free Entry',
    'event.no_desc': 'No detailed description available.',
    'program.details': 'Programme Details',
    'program.back_all': '← All Programmes',
    'program.about_title': 'About This Programme',
    'program.curriculum_title': 'Curriculum Highlights',
    'program.coach_title': 'Lead Instructor',
    'program.age_range': 'Target Audience',
    'program.duration': 'Duration',
    'program.schedule': 'Schedule',
    'program.delivery': 'Delivery Mode',
    'program.level': 'Skill Level',
    'program.fee': 'Tuition Fee',
    'program.apply_btn': 'Apply For This Programme →',
    'program.ask_btn': 'Ask a Question',
    'events.cta_title': 'Want to Host an Event?',
    'events.cta_text': 'Partner with Pak Debate Forum for your next tournament, workshop, or training event.',
    'programs.cta_title': "Don't See What You Need?",
    'programs.cta_text': "Reach out and we'll help you find the right path.",
    'programs.empty': 'No programs found in this category.',

    /* ── Misc & Toast ───────────────────────── */

    /* ── Database Slug Translations (EN) ────── */
    'db.intro-to-debate.title': 'Introduction to Debate',
    'db.intro-to-debate.description': 'Build your foundation. Learn argument structure, refutation techniques, and confident delivery from the ground up.',
    'db.advanced-competitive-track.title': 'Advanced Competitive Track',
    'db.advanced-competitive-track.description': 'An intensive programme for experienced debaters targeting regional, national, and international competition. Covers BP format.',
    'db.beginner-debate-training.title': 'Beginner Debate Training',
    'db.beginner-debate-training.description': 'An entry-level programme designed to introduce competitive debate to students with little or no prior experience.',
    'db.world-schools-intermediate.title': 'World Schools Intermediate',
    'db.world-schools-intermediate.description': 'Focuses on World Schools format with emphasis on style, matter, and manner — the three pillars of WS adjudication.',
    'db.confidence-and-public-speaking.title': 'Confidence & Public Speaking',
    'db.confidence-and-public-speaking.description': 'A confidence-building programme focused on public speaking, presentation skills, and executive communication for MUNs and debate.',
    'db.summer-debate-intensive.title': 'Summer Debate Intensive',
    'db.summer-debate-intensive.description': 'A five-day residential-style summer camp covering debate, public speaking, and critical thinking with mock tournaments.',
    'db.academic-essay-writing.title': 'Academic Essay & Writing Programme',
    'db.academic-essay-writing.description': 'A research and writing programme designed to help students produce high-quality policy essays and position papers.',
    'db.adjudication-development.title': 'Adjudication Development',
    'db.adjudication-development.description': "Develop judging skills to international standards. PDF's adjudicator pathway has produced judges who broke at WSDC and Oxford.",
    'db.intro-workshop-free.title': 'Introduction to Debate — Free Workshop',
    'db.intro-workshop-free.description': 'A free 2-hour introductory session covering core debate principles, argument structure, and refutation basics.',
    'db.summer-intensive-aug.title': 'Summer Debate Intensive — August Cohort',
    'db.summer-intensive-aug.description': 'An intensive 5-day debate camp covering advanced motion analysis, reply speeches, and strategic case building.',
    'db.adjudication-workshop-cert.title': 'Certified Adjudication Training Workshop',
    'db.adjudication-workshop-cert.description': 'A comprehensive workshop for aspiring and active debate judges covering scoring criteria, note-taking, and constructive feedback delivery.',
    'db.national-schools-2026.title': 'National Schools Debate Championship 2026',
    'db.national-schools-2026.description': "Pakistan's premier high school debate championship featuring World Schools format, top international adjudicators, and national team selection pathways.",
    'db.wsdc-guide.title': 'World Schools Debate Format Guide',
    'db.wsdc-guide.description': 'Complete guide to the World Schools (WSDC) debate format — roles, timing, scoring, and rules.',
    'db.bp-handbook.title': 'British Parliamentary Format Handbook',
    'db.bp-handbook.description': 'A detailed handbook explaining the British Parliamentary debate format used in university and open competitions.',
    'db.peel-worksheet.title': 'Argument Construction Worksheet',
    'db.peel-worksheet.description': 'A structured worksheet template for building PEEL-format arguments with evidence and impact.',
    'db.rebuttal-guide.title': 'How to Write a Rebuttal — Step by Step',
    'db.rebuttal-guide.description': 'A beginner-friendly guide breaking down the rebuttal process into clear, repeatable steps.',
    'db.100-practice-motions.title': '100 Practice Motions — All Levels',
    'db.100-practice-motions.description': 'A curated list of 100 practice motions organised by topic and difficulty. Great for self-study and practice rounds.',
    'db.national-schools-2025-results.title': 'National Schools Championship 2025 — Results & Ballots',
    'db.national-schools-2025-results.description': 'Official results, team rankings, and selected speaker ballots from the 2025 National Schools Championship.',
    'db.poi-technique-masterclass.title': 'POI Technique Masterclass — Video',
    'db.poi-technique-masterclass.description': 'A 45-minute video session on Points of Information technique, timing, and strategy from Coach Hassan Malik.',
    'db.intro-to-adjudication-videos.title': 'Introduction to Adjudication — Video Series',
    'db.intro-to-adjudication-videos.description': 'A four-part video series introducing debate adjudication philosophy and practical ballot writing.',
    'events.empty_title': 'No Events Found',
    'events.empty_text': 'There are no events matching this filter right now. Check back soon.',
    'resources.empty_text': 'No resources in this category yet. Check back soon.',
    'program.contact_price': 'Contact us for pricing',
    'results.wsdc_meta': 'WSDC · Adjudication · Nairobi, Kenya',
    'results.oxford_meta': 'Oxford WSDC · Adjudication · Oxford, UK',
    'results.prewsdc_meta': 'Tournament · World Schools Format · International',
    'results.sofia_meta': 'WUDC · Scholarship · Sofia, Bulgaria',
    'type.program': 'Program',
    'type.event': 'Event',
    'type.resource': 'Resource',
    'type.coach': 'Coach',
    'feedback.select_cat': '— Select a category —',

    /* ── Results Page ───────────────────────── */
    'results.hero_title': 'Results',
    "results.hero_subtitle": "Where PDF teams, judges and tournaments have made their mark.",
    'results.intl_title': 'On the World Stage',
    'results.wsdc_title': 'WSDC 2026 — Nairobi',
    'results.wsdc_desc': 'PDF sent a subsidised judging contingent to the World Schools Debating Championship 2026 in Nairobi. Syed Hamza Javaid and Abdul Wassay broke as judges at the tournament.',
    'results.oxford_title': 'Oxford WSDC 2026',
    'results.oxford_desc': 'Jawad Ahmad judged the Open Grand Final at the Oxford World Schools Debating Championship 2026.',
    'results.prewsdc_title': 'Pakistan Pre-WSDC 2026',
    'results.prewsdc_desc': '37 nations, 60 teams, and 28 official National Debate Teams participated. PDF awarded $2,200 in fee waivers to support broader international access.',
    'results.sofia_desc': "PDF committed partial sponsorship of 20–40% of cost toward the LUMS team's trip to the World Universities Debating Championship in Sofia. PDF raised $1,200 through the Pak Debate Forum Open to support the journey. Ahmad Bin Tahir and Daud Ali Kharal of LUMS received the scholarship.",
    'results.nat_teams': 'National Teams',
    'results.nat_teams_sub': 'Official delegations',
    'results.ballots_title': 'Official Ballots & Result Sheets',
    'results.ballots_desc': 'Downloadable results, speaker scorecards, and team rankings for past tournaments.',
    'btn.browse_results': 'Browse Results Docs →',

    /* ── Events Page ────────────────────────── */
    'events.hero_title': 'Events',
    "events.hero_subtitle": "International tournaments, national opens, preparatory events and community workshops.",

    /* ── Programs Page ──────────────────────── */
    'programs.hero_title': 'All Programs',
    "programs.hero_subtitle": "Training from beginner to international level, in person, online and hybrid.",

    /* ── Registration & Feedback Pages ──────── */
    'register.institution_label': 'School / University / Institution',
    'register.success_title': 'Registration Submitted!',
    'register.success_msg': 'Your registration has been received. We will be in touch shortly.',
    'feedback.title': 'Share Your Feedback',
    'feedback.subtitle': 'Your feedback helps us improve our programmes, events, and coaching. All submissions are read by the team.',
    'feedback.success_title': 'Thank You!',
    'feedback.success_msg': 'Your feedback has been received. We appreciate you taking the time.',
    'btn.submit_feedback': 'Submit Feedback →',
    'nav.back': '← Back',

    /* ── Page Titles (EN) ───────────────────── */
    "title.home": "Pak Debate Forum — Debate Tournaments and Training",
    "title.academy": "PDF Academy — Debate Training by Pak Debate Forum",
    "title.programs": "Debate Training Programs — Pak Debate Forum",
    'title.events': 'Debate Events & Tournaments — Pak Debate Forum',
    'title.resources': 'Debate Resources & Handbooks — Pak Debate Forum',
    "title.coaches": "Coaches — Pak Debate Forum",
    "title.about": "About Pak Debate Forum",
    'title.contact': 'Contact Us — Pak Debate Forum',
    'title.results': 'Results & Competitive Record — Pak Debate Forum',
    "title.search": "Search — Pak Debate Forum",
    'title.register': 'Online Registration — Pak Debate Forum',
    'title.feedback': 'Feedback — Pak Debate Forum',
    'title.404': '404 Page Not Found — Pak Debate Forum',
    'title.error': 'System Error — Pak Debate Forum'
  },

  /* ══════════════════════════════════════════════════════════
   * CHINESE (SIMPLIFIED zh-CN) DICTIONARY
   * ══════════════════════════════════════════════════════════ */
  zh: {
    /* ── Shared states, forms and errors ────── */
    "btn.try_again": "重试",
    "btn.watch": "观看视频",
    "status.closed": "报名已截止",
    "program.years": "岁",
    "program.coach": "导师",
    "event.ended": "该赛事已结束",
    "event.new_tab": "（在新标签页打开）",
    "db.rdo.title": "2027 斋月辩论公开赛",
    "db.rdo.description": "斋月开斋后的线上辩论，一起来吧！Pak Debate Forum 诚邀您参加第五届斋月辩论公开赛：为期三晚的英国议会制（BP）线上赛事，设公开组、新手组与中学组淘汰赛。",
    "db.rdo.fee_note": "每队 PKR 2,500–3,500（国际队伍 USD 20–30）",
    "events.none_title": "暂无即将举行的赛事",
    "events.none_text": "新的赛事与工作坊将首先在此公布。欢迎联系我们，获取最新消息。",
    "state.error_title": "出现问题",
    "state.error_text": "暂时无法加载内容，请检查网络后重试。",
    "resources.soon": "即将上线",
    "form.required": "请填写此项。",
    "form.email": "请输入有效的邮箱地址，例如 name@example.com。",
    "form.age": "请输入 8 至 99 之间的年龄。",
    "form.sending": "提交中…",
    "form.offline": "无法连接服务器，请检查网络后重试。",
    "form.number": "请输入整数。",
    "team.title": "报名",
    "team.name": "代表姓名",
    "team.email": "代表邮箱",
    "team.institution": "所属院校",
    "team.institution_hint": "独立参赛请填写 N/A。",
    "team.contact": "其他联系方式",
    "team.contact_hint": "WhatsApp 号码（含国家代码）、Discord 用户名等。",
    "team.teams": "队伍名额数量",
    "team.judges": "评委名额数量",
    "team.judges_hint": "N–1：评委人数比队伍数少一名。",
    "team.notes": "还有其他想告诉我们的吗？",
    "team.submit": "提交报名",
    "contact.sent": "消息已发送！我们将在 1–2 个工作日内回复您。",
    "register.target_label": "课程或赛事",
    "register.choose": "— 请选择课程或赛事 —",
    "register.choose_failed": "无法加载列表，请刷新页面。",
    "register.group_programs": "学院课程",
    "register.group_events": "开放报名的赛事",
    "register.event_title": "赛事在线报名",
    "register.event_subtitle": "请填写表格报名参加此赛事。我们的团队将与您联系确认名额。",
    "register.program_title": "课程在线申请",
    "register.program_subtitle": "请填写表格申请此课程。我们的团队将在 2 个工作日内与您联系。",
    "register.received": "我们已收到您的报名（编号 {id}），并将尽快通过 {email} 与您联系。",
    "nav.search": "搜索",
    "nav.dark": "深色模式",
    "nav.light": "浅色模式",
    "nav.switch_lang": "切换语言",
    "nav.switch_theme": "切换深色或浅色模式",
    "e404.title": "页面未找到",
    "e404.text": "您访问的页面不存在或已移动。",
    "e500.title": "我们很快回来",
    "e500.text": "服务器出现问题，请稍后重试。",
    "search.count": "“{q}” 共有 {n} 条结果",
    "search.count_one": "“{q}” 共有 1 条结果",

    /* ── Nav & Header ───────────────────────── */
    'nav.home': '首页',
    'nav.about': '关于我们',
    'nav.events': '赛事活动',
    'nav.academy': '辩论学院',
    "nav.results": "赛事成绩",
    'nav.resources': '学术资源',
    'nav.contact': '联系我们',
    'nav.join': '加入 PDF',
    'nav.explore_programs': '浏览课程',
    'nav.search_title': '搜索网站',

    /* ── Footer ─────────────────────────────── */
    'footer.tagline': '锤炼发声，砺智笃行，以思辨立足世界。',
    'footer.explore': '探索平台',
    'footer.learn': '学术与学院',
    'footer.connect': '联系与合作',
    'footer.about': '关于 Pak Debate Forum',
    'footer.events': '赛事与活动',
    'footer.results': '赛场战绩',
    'footer.academy': '辩论学院',
    'footer.programs': '训练项目',
    'footer.coaches': '导师阵容',
    'footer.resources': '资料库',
    'footer.contact': '联系我们',
    'footer.feedback': '反馈与建议',
    'footer.register': '在线报名',
    'footer.admin': '管理后台 Portal',
    'footer.copyright': 'Pak Debate Forum. 保留所有权利。',

    /* ── Shared Buttons & Actions ─────────── */
    'btn.learn_more': '了解更多',
    'btn.explore_academy': '探索辩论学院',
    'btn.view_all_events': '查看所有赛事',
    'btn.view_programs': '浏览训练课程',
    'btn.view_program': '查看课程详情 →',
    'btn.view_details': '查看详情 →',
    'btn.submit': '提交申请 →',
    'btn.send_message': '发送留言 →',
    'btn.get_in_touch': '联系我们',
    'btn.register_now': '立即报名',
    'btn.contact_us': '联系我们',
    'btn.apply_academy': '申请加入学院',
    'btn.download_pdf': '获取学术资源',
    'btn.back_home': '返回首页',
    'btn.filter_all': '全部',
    'btn.filter_upcoming': '即将举办',
    'btn.filter_open': '开放报名',
    'btn.filter_completed': '已结束',

    /* ── Status & Badges ────────────────────── */
    'status.open': '开放报名',
    'status.upcoming': '即将举办',
    'status.completed': '比赛结束',
    'status.cancelled': '已取消',
    'status.active': '进行中',
    'status.archived': '已归档',

    'category.debate': '辩论训练',
    'category.public_speaking': '公众演讲',
    'category.writing': '学术写作',
    'category.workshop': '工作坊',
    'category.workshops': '学术工作坊',
    'category.formats': '赛制规则',
    'category.motions': '辩题集',
    'category.guides': '指南手册',
    'category.videos': '视频教程',
    'category.results': '赛事记录',
    'type.tournament': '锦标赛',
    'type.workshop': '工作坊',
    'type.seminar': '研讨会',
    'type.webinar': '线上讲座',
    'type.camp': '集训营',
    'mode.in_person': '线下授课',
    'mode.online': '线上授课',
    'mode.hybrid': '混合模式',
    'level.beginner': '初级基础',
    'level.intermediate': '中级进阶',
    'level.advanced': '高阶竞技',
    'level.all': '全阶段',
    'filetype.pdf': 'PDF 文档',
    'filetype.video': '视频教程',
    'filetype.link': '在线链接',
    'filetype.doc': '电子文档',

    /* ── Home Page (index.html) ────────────── */
    'home.hero_title_1': '竞技争锋。',
    'home.hero_title_2': '系统训育。',
    'home.hero_title_3': '链接全球。',
    "home.hero_subtitle": "Pak Debate Forum 是一家国际辩论组织与学院，源于巴基斯坦，面向全球开放。我们举办锦标赛，培训辩手与裁判，并帮助辩手走向国际赛场。",
    'home.why_title': '让国际辩论赛场不再触不可及',
    "home.why_p1": "Pak Debate Forum 的成立宗旨是提升巴基斯坦辩手在国际重大赛事中的代表性，并让各地、各校的学生都能接受辩论训练。",
    "home.why_p2": "我们举办多国代表队参加的锦标赛，开设培训课程，按国际标准培养裁判，并为有经济困难的辩手提供资助。",
    'home.quote_text_1': '“辩论并非为了赢得争论，而是为了锤炼思维、寻求真理，并为坚定信念发声。”',
    'home.quote_author_1': 'Pak Debate Forum 创立宗旨',
    'home.stat_nations': '参赛国家',
    'home.stat_nations_sub': '2026 Pre-WSDC',
    'home.stat_teams': '参赛队伍',
    'home.stat_teams_sub': '2026 Pre-WSDC',
    'home.stat_waivers': '资助奖学金',
    'home.stat_waivers_sub': 'Pre-WSDC 颁发总额',
    'home.sofia_title': '索非亚 WUDC — 参赛奖学金资助',
    'home.sofia_p1': 'PDF 为 LUMS 辩论队前往保加利亚索非亚参加世界大学辩论锦标赛（WUDC）提供了 20–40% 的行程资助。Ahmad Bin Tahir 与 Daud Ali Kharal 成功获得该项奖学金。',
    "home.sofia_p2": "PDF 通过举办 Pak Debate Forum Open 筹集了 1,200 美元，用于支持此次参赛。",
    'home.results_btn': '查看平台战绩记录 →',
    'home.sofia_stat_1_lbl': '通过 PDF Open 筹集',
    'home.sofia_stat_2_lbl': '外研社（FLTRP）社区奖学金',
    'home.builds_title': '参与 PDF 的四种方式',
    "home.compete_title": "参加比赛",
    "home.compete_desc": "涵盖 BP（议会制）、AP（亚洲制）与 World Schools（WSDC）赛制的全国及国际锦标赛。",
    "home.train_title": "接受培训",
    "home.train_desc": "学院课程与社区工作坊，从第一次发言到竞技水平。",
    "home.learn_title": "自主学习",
    "home.learn_desc": "资源库收录赛制指南、练习辩题与裁判资料。",
    "home.connect_title": "开展合作",
    "home.connect_desc": "与大学、中小学及辩论社团合作。",
    "home.acad_prev_title": "面向各个水平的培训",
    "home.acad_prev_sub": "PDF 辩论学院于 2024 年 9 月开办首期班，并于 2026 年在 UoL、UCP 与 CMH Lahore 举办社区工作坊。",
    'home.upcoming_events': '最新赛事活动',
    "home.upcoming_sub": "欢迎参加我们的锦标赛、工作坊与研讨会。",
    'home.network_title': '我们的合作方',
    'home.join_title': '加入巡回赛网络',
    "home.join_text": "无论您是初次发言、经验丰富的辩手，还是寻求合作的机构，这里都欢迎您。",
    'network.collaboration': '学术联合',
    'network.partner': '奖学金合作方',
    'network.host': '工作坊承办方',

    /* ── About Page (about.html) ───────────── */
    "about.hero_title": "打破壁垒。立足世界舞台。",
    "about.hero_subtitle": "Pak Debate Forum 是一家源于巴基斯坦的国际辩论组织与学院，致力于提升国际赛场代表性、培训辩手，并资助他们走向世界舞台。",
    "about.why_title": "我们为何创立",
    "about.why_p1": "PDF 的成立宗旨是提升巴基斯坦在国际重大赛事中的代表性，并建立支持辩手长期参赛所需的培训、资金与组织体系。",
    "about.why_p2": "从举办有 37 个国家参加的巴基斯坦 Pre-WSDC，到资助辩手参加索非亚 WUDC，PDF 开辟了此前不存在的道路。",
    "about.access_title": "PDF 如何创造机会",
    "about.compete_title": "赛事",
    "about.compete_desc": "我们的赛事帮助队伍备战国际赛场，包括 Pre-WSDC（37 个国家、60 支队伍）、Ramadan Debates Open 与 Blackstone Invitational。",
    "about.train_title": "培训",
    "about.train_desc": "PDF 辩论学院提供从初级到高级的课程，并在 UoL、UCP、UMT 与 CMH Lahore 举办工作坊，将培训带入高校社团。",
    "about.fund_title": "资助",
    "about.fund_desc": "Pre-WSDC 减免报名费 2,200 美元，通过 PDF Open 为索非亚 WUDC 筹集 1,200 美元，以及外研社（FLTRP）700 美元社区奖学金。",
    'about.leadership_title': '核心领导团队',
    'about.leadership_sub': 'Pak Debate Forum 的创始人与核心推动者。',
    'about.impact_title': 'PDF 创造的改变与学术资助',
    'about.impact_krabi_title': '甲米 ABP — 参赛资助计划',
    "about.impact_krabi_desc": "PDF 举办 2024 年巴基斯坦 Pre-ABP，为巴基斯坦队伍参加在泰国甲米举行的亚洲英式议会制辩论锦标赛（ABP）筹集资金。",
    'about.impact_sofia_title': '索非亚 WUDC — 奖学金支持',
    'about.impact_sofia_desc': 'PDF 为 LUMS 参赛队伍前往索非亚世界大学辩论锦标赛提供 20–40% 的费用资助，并通过 PDF Open 筹集 $1,200 美金。',
    'about.impact_fltrp_title': '外研社（FLTRP）— 社区奖学金',
    'about.impact_fltrp_desc': '外研社资助 $700 美金用于社区奖学金计划，支持赛事报名补贴与学术培训推广。',
    "about.ecosystem_title": "我们的赛事",
    "about.ecosystem_subtitle": "由 PDF 主办或联合主办的赛事与系列活动。",
    'about.cta_title': '共同构建辩论生态',
    'about.cta_text': '无论您希望参赛、接受培训还是开展合作 —— PDF 向全球辩手与学术机构开放。',

    'team.wassay_name': 'Abdul Wassay',
    'team.wassay_role': '联合创始人',
    'team.wassay_bio': '负责赛事运营、物流与外部合作，确保 PDF 的每一场赛事均以专业与精准高质呈现。',
    'team.hamza_name': 'Hamza Javed',
    'team.hamza_role': '联合创始人',
    'team.hamza_bio': '主导课程体系开发与导师培训计划，全国赛事资深辩手，精通 BP 及亚洲议会制辩论。',
    'team.jawad_name': 'Jawad Ahmad',
    'team.jawad_role': '副主席',
    "team.jawad_bio": "竞技辩手与教育倡导者，致力于让巴基斯坦各地的学生都能接受辩论训练。",

    'eco.wsdc_role': '国际赛 · WSDC 赛制',
    'eco.ramadan_role': '全国赛 · BP 赛制',
    'eco.abp_role': '全国赛 · 亚洲 BP 赛制',
    'eco.pdf_open_role': '全国赛 · BP 赛制',
    'eco.prenats_role': '选拔备战赛',
    'eco.urdu_role': '新手赛 · 乌尔都语',
    'eco.blackstone_role': '名校邀请赛',
    'eco.umt_role': '高校联合办赛',

    /* ── Academy Page (academy.html) ───────── */
    'academy.hero_title': '系统化辩论与领导力训练',
    'academy.hero_subtitle': '系统化辩论、演讲与裁判训练 —— 从基础夯实到具备国际赛场竞争力。源于巴基斯坦，面向全球。',
    'academy.hero_podium_tagline': '愿这方讲坛，见证你的声音。',
    "academy.why_title": "为什么设立辩论学院",
    "academy.why_p1": "PDF 辩论学院是 Pak Debate Forum 的培训部门，课程帮助演讲者、辩手与裁判从初级成长到竞技水平。",
    "academy.why_p2": "首期班于 2024 年 9 月开办。2026 年，我们通过社区工作坊将培训带入高校辩论社团。",
    'academy.stat1_title': '首期学院培训班',
    'academy.stat2_title': '高校学术工作坊',
    'academy.pathway_title': '从基础夯实到具备国际赛场竞争力',
    'academy.stage1_title': '01 基础夯实',
    'academy.stage1_desc': '论证逻辑结构、公众表达基础与主流赛制解析。',
    'academy.stage2_title': '02 技能进阶',
    'academy.stage2_desc': '反驳策略、立论建构、战略发言与攻防交锋表达。',
    'academy.stage3_title': '03 竞技实战',
    'academy.stage3_desc': '锦标赛备战、多赛制精通（BP、AP、WSDC）与高强度模拟赛。',
    'academy.stage4_title': '04 深度修养',
    'academy.stage4_desc': '裁判裁决训练、教练指导能力与学术机构培育。',
    'academy.stage5_title': '05 国际远征',
    'academy.stage5_desc': '备战 WSDC、WUDC、ABP 等国际顶尖巡回赛事。',
    "academy.workshop_title": "社区工作坊",
    "academy.workshop_sub": "2026 年，PDF 在高校辩论社团举办工作坊，内容包括裁判、竞技训练与反馈。",
    'academy.programs_title': '学院课程列表',
    'academy.cta_title': '开启您的辩论之旅',
    'academy.cta_text': '探索最新训练项目，或与我们取得联系，为您的学校或社团定制专属培训。',

    /* ── Resources Page (resources.html) ───── */
    "resources.hero_title": "学术资源",
    "resources.hero_subtitle": "赛制指南、辩题库、手册与培训视频。",
    'resources.cta_title': '寻找特定学术资源？',
    'resources.cta_text': '随时联系我们，提出关于特定辩论赛制、辩题集或培训资料的需求。',
    'resources.empty': '暂无相关学术资源。',

    /* ── Contact Page (contact.html) ───────── */
    "contact.hero_title": "联系我们",
    "contact.details_title": "联系方式",
    'contact.hero_subtitle': '对课程训练、赛事联合办赛或教练入驻有疑问？欢迎随时与我们沟通。',
    'contact.info_email': '官方邮箱',
    'contact.info_location': '总部地点',
    'contact.info_hours': '工作时间',
    'contact.info_hours_val': '周一至周五, 10:00 - 18:00 (PKT)',
    'contact.name_label': '姓名',
    'contact.name_placeholder': '输入您的全名',
    'contact.email_label': '电子邮箱',
    'contact.email_placeholder': 'your.name@example.com',
    'contact.category_label': '咨询类别',
    'contact.message_label': '留言内容',
    'contact.message_placeholder': '请详细描述您的需求...',
    'contact.subj_general': '常规咨询',
    'contact.subj_program': '课程与培训',
    'contact.subj_event': '赛事合作',
    'contact.subj_coach': '导师与教练咨询',
    'contact.subj_website': '战略合作 / 其他',

    /* ── Register Page (register.html) ─────── */
    'register.hero_title': '申请 PDF 课程或赛事',
    'register.hero_subtitle': '填写下方申请表以锁定您的课程席位或参赛名额。',
    'register.phone_label': '联系电话',
    'register.age_label': '年龄',
    'register.age_placeholder': '输入您的年龄',
    'register.inst_placeholder': '输入学校或机构名称',
    'register.exp_choose': '— 请选择 —',
    'contact.form_title': '发送消息',
    'register.exp_label': '辩论经验水平',
    'register.exp_beginner': '初学者 (0-1 年)',
    'register.exp_intermediate': '中级 (1-3 年)',
    'register.exp_advanced': '高阶 (3 年以上)',
    'register.notes_label': '备注 / 奖学金资助申请',
    'register.notes_placeholder': '请说明特殊需求或补充事项...',

    /* ── Feedback Page (feedback.html) ─────── */

    /* ── Search Page (search.html) ─────────── */
    'search.hero_title': '检索 Pak Debate Forum',
    'search.input_placeholder': '搜索课程、赛事、学术资源...',
    "search.lead": "查找课程、赛事、资源与教练。",
    'search.clear': '清除搜索',
    'search.tab_all': '全部结果',
    'search.tab_programs': '课程',
    'search.tab_events': '赛事',
    'search.tab_resources': '资源',
    'search.tab_coaches': '导师',
    "search.loading": "搜索中...",
    'search.empty_title': '未找到相关结果',
    'search.empty_desc': '未能找到匹配的结果，请尝试更换或简化关键词。',
    "search.initial_desc": "请输入至少两个字符进行搜索。",

    /* ── Coaches Page (coaches.html) ───────── */
    'coaches.hero_title': '导师团队',
    'coaches.hero_subtitle': '我们的教练具备丰富的全国与国际大赛实战经验。所有课程均由一线辩手与裁判亲授。',
    'coaches.empty': '暂无教练列表。',

    /* ── Event / Program Details Page ──────── */
    'event.details': '赛事详情',
    'event.back_all': '← 返回赛事列表',
    'event.related_program': '关联培训课程',
    'event.not_open': '暂未开放报名',
    'event.closed': '报名已截止',
    'event.deadline': '报名截止',
    'event.fee': '报名费用',
    'event.free': '免费参赛',
    'event.no_desc': '暂无详细说明。',
    'program.details': '课程详情',
    'program.back_all': '← 返回课程列表',
    'program.about_title': '关于本课程',
    'program.curriculum_title': '课程大纲',
    'program.coach_title': '授课导师',
    'program.age_range': '适合年龄',
    'program.duration': '课程时长',
    'program.schedule': '上课时间',
    'program.delivery': '授课形式',
    'program.level': '课程难度',
    'program.fee': '课程学费',
    'program.apply_btn': '申请本课程 →',
    'program.ask_btn': '咨询课程细节',
    'events.cta_title': '希望联合办赛？',
    'events.cta_text': '与 Pak Debate Forum 合作举办您的下一场辩论锦标赛或学术工作坊。',
    'programs.cta_title': '没有找到合适的课程？',
    'programs.cta_text': '随时与我们联系，我们将为您推荐最匹配的培养路线。',
    'programs.empty': '该分类下暂无课程。',

    /* ── Misc & Toast ───────────────────────── */

    /* ── Database Slug Translations (ZH) ────── */
    'db.intro-to-debate.title': '辩论基础入门',
    'db.intro-to-debate.description': '建立坚实的辩论基础。从零开始学习论点结构、反驳技巧与自信表达。',
    'db.advanced-competitive-track.title': '高阶竞技争锋班',
    'db.advanced-competitive-track.description': '针对有经验辩手的强化课程，备战区域、全国及国际赛事。涵盖 BP 议会制格式。',
    'db.beginner-debate-training.title': '初学者辩论基础训练',
    'db.beginner-debate-training.description': '入门级辩论课程，专为无经验或经验较少的学员设计。学习论证逻辑与演讲技巧。',
    'db.world-schools-intermediate.title': 'World Schools 中级实战班',
    'db.world-schools-intermediate.description': '专注于 World Schools 赛制的风格、内容与表达 —— 世界中学生辩论裁判的三大支柱。',
    'db.confidence-and-public-speaking.title': '自信演讲与公众表达',
    'db.confidence-and-public-speaking.description': '提升表达自信的强化课程，涵盖公众演讲、演示技巧与模拟联合国/辩论的沟通策略。',
    'db.summer-debate-intensive.title': '暑期辩论集中集训营',
    'db.summer-debate-intensive.description': '为期五天的住宿式暑期集训营，涵盖辩论、演讲、批判性思维与实战模拟赛。',
    'db.academic-essay-writing.title': '学术论文与写作项目',
    'db.academic-essay-writing.description': '研究与写作训练课程，旨在指导学员撰写高质量的政策论文与立场文件。',
    'db.adjudication-development.title': '裁判培养与晋级项目',
    'db.adjudication-development.description': '按国际标准培养裁判技能。PDF 裁判培育体系已成功输送多位在 WSDC 和牛津破项的顶尖裁判。',
    'db.intro-workshop-free.title': '辩论基础入门 — 免费体验工作坊',
    'db.intro-workshop-free.description': '2小时免费体验课程，讲解辩论核心原则、论点构建与反驳基础。',
    'db.summer-intensive-aug.title': '暑期辩论强化营 — 8月期',
    'db.summer-intensive-aug.description': '为期5天的辩论强化训练营，涵盖高阶辩题拆解、总结发言与战略立论。',
    'db.adjudication-workshop-cert.title': '认证裁判培训工作坊',
    'db.adjudication-workshop-cert.description': '面向现任与新晋裁判的综合工作坊，涵盖评分标准、裁判笔记与建设性评语撰写。',
    'db.national-schools-2026.title': '2026 全国中学生辩论锦标赛',
    'db.national-schools-2026.description': '巴基斯坦旗舰级中学生辩论锦标赛，采用 World Schools 赛制，邀请国际顶尖裁判组并设立国家队选拔通道。',
    'db.wsdc-guide.title': 'WSDC 世界中学生辩论赛制指南',
    'db.wsdc-guide.description': '涵盖 WSDC 世界中学生辩论赛制角色分工、发言限时、裁判打分与规则详解。',
    'db.bp-handbook.title': 'BP 英国议会制辩论手册',
    'db.bp-handbook.description': '详细讲解大学及公开赛中广泛使用的 BP 英国议会制辩论规则与策略。',
    'db.peel-worksheet.title': '论点构建工作表',
    'db.peel-worksheet.description': '结构化工作表模板，帮助使用 PEEL 结构构建具说服力与论据支撑的论点。',
    'db.rebuttal-guide.title': '分步反驳撰写指南',
    'db.rebuttal-guide.description': '适合初学者的反驳指南，将拆解反驳逻辑转化为清晰可操作的步骤。',
    'db.100-practice-motions.title': '100 个精选练习辩题（全阶段）',
    'db.100-practice-motions.description': '按主题与难度分类的 100 个精选练习辩题，非常适合自学与模拟辩论。',
    'db.national-schools-2025-results.title': '2025 全国中学生锦标赛 — 战绩与裁判表',
    'db.national-schools-2025-results.description': '2025 全国中学生锦标赛官方比赛结果、队伍排名及精选最佳辩手裁判表。',
    'db.poi-technique-masterclass.title': 'POI 质询技巧大师课 — 视频教程',
    'db.poi-technique-masterclass.description': 'Hassan Malik 导师 45 分钟视频讲解 Points of Information (POI) 质询时机与策略。',
    'db.intro-to-adjudication-videos.title': '裁判入门系列视频教程',
    'db.intro-to-adjudication-videos.description': '四集系列视频，系统介绍辩论裁判裁决理念与实际评语打分表撰述。',
    'events.empty_title': '未找到赛事',
    'events.empty_text': '目前没有符合此筛选条件的赛事。请稍后再来查看。',
    'resources.empty_text': '该分类下暂无资源。请稍后再来查看。',
    'program.contact_price': '咨询学费',
    'results.wsdc_meta': 'WSDC · 裁判工作 · 肯尼亚内罗毕',
    'results.oxford_meta': '牛津 WSDC · 裁判工作 · 英国牛津',
    'results.prewsdc_meta': '锦标赛 · 世界学校辩论赛制 · 国际',
    'results.sofia_meta': 'WUDC · 奖学金 · 保加利亚索非亚',
    'type.program': '课程',
    'type.event': '赛事',
    'type.resource': '学术资源',
    'type.coach': '导师',
    'feedback.select_cat': '— 选择分类 —',

    /* ── Results Page ───────────────────────── */
    'results.hero_title': '赛事战报',
    "results.hero_subtitle": "PDF 队伍、裁判与赛事的成绩记录。",
    'results.intl_title': '登上世界舞台',
    'results.wsdc_title': 'WSDC 2026 — 内罗毕',
    'results.wsdc_desc': 'PDF向2026年内罗毕世界学校辩论锦标赛派出了资助裁判团。Syed Hamza Javaid和Abdul Wassay在此次大赛中成功晋级裁判组。',
    'results.oxford_title': '牛津 WSDC 2026',
    'results.oxford_desc': 'Jawad Ahmad在2026年牛津世界学校辩论锦标赛中担任公开组总决赛裁判。',
    'results.prewsdc_title': '巴基斯坦 Pre-WSDC 2026',
    'results.prewsdc_desc': '来自37个国家、60支队伍和28支官方国家代表队参会。PDF发放了$2,200的费用减免，以支持更广泛的国际交流。',
    'results.sofia_desc': 'PDF承诺为LUMS辩论队参加索菲亚世界大学生辩论锦标赛(WUDC)提供20%–40%的资助支持。PDF通过Pak Debate Forum Open筹集了$1,200协助出行。LUMS的Ahmad Bin Tahir与Daud Ali Kharal获得了此项奖学金。',
    'results.nat_teams': '国家代表队',
    'results.nat_teams_sub': '官方代表团',
    'results.ballots_title': '官方裁判单与比赛战报',
    'results.ballots_desc': '历届比赛的可下载战报、辩手成绩单与队伍排名。',
    'btn.browse_results': '浏览战报文档 →',

    /* ── Events Page ────────────────────────── */
    'events.hero_title': '赛事活动',
    "events.hero_subtitle": "国际锦标赛、全国公开赛、备赛活动与社区工作坊。",

    /* ── Programs Page ──────────────────────── */
    'programs.hero_title': '全部培训课程',
    "programs.hero_subtitle": "从初级到国际水平的培训，提供线下、线上与混合形式。",

    /* ── Registration & Feedback Pages ──────── */
    'register.institution_label': '学校 / 大学 / 机构名称',
    'register.success_title': '报名申请已提交！',
    'register.success_msg': '感谢您的报名。我们的团队将尽快审核您的申请并与您联系。',
    'feedback.title': '意见与反馈中心',
    'feedback.subtitle': '您的建议有助于我们完善课程设计、赛事组织与教练服务，每一条反馈都将由团队认真审阅。',
    'feedback.success_title': '反馈已收到！',
    'feedback.success_msg': '感谢您抽空向我们提出宝贵建议。',
    'btn.submit_feedback': '提交反馈 →',
    'nav.back': '← 返回',

    /* ── Page Titles (ZH) ───────────────────── */
    "title.home": "Pak Debate Forum (巴基斯坦辩论论坛) — 国际辩论赛事与培训",
    "title.academy": "PDF 辩论学院 — 辩论培训与裁判培养",
    "title.programs": "PDF 辩论培训课程 — Pak Debate Forum",
    'title.events': 'PDF 辩论赛事日程 — 国际辩论锦标赛与公开赛 (Debate Events)',
    'title.resources': 'PDF 辩论学术资源库 — WSDC与BP赛制指南、辩题集与裁判教程',
    "title.coaches": "辩论教练 — Pak Debate Forum",
    "title.about": "关于 Pak Debate Forum 巴基斯坦辩论论坛",
    'title.contact': '联系 PDF 巴基斯坦辩论论坛 — 课程咨询与赛事合作',
    'title.results': 'PDF 辩论战报与国际代表记录 — WSDC、牛津与WUDC赛事成绩',
    "title.search": "搜索 — Pak Debate Forum",
    'title.register': 'PDF 在线报名系统 — 辩论课程与赛事 (Online Registration)',
    'title.feedback': 'PDF 意见与反馈中心 — 反馈表单 (Feedback & Suggestions)',
    'title.404': '404 页面未找到 — Pak Debate Forum',
    'title.error': '系统错误 — Pak Debate Forum'
  },

  /* ══════════════════════════════════════════════════════════
   * HELPER METHODS
   * ══════════════════════════════════════════════════════════ */
  t(key) {
    if (!key) return '';
    const dict = this[this.lang] || this.en;
    return dict[key] || this.en[key] || key;
  },

  db(slug, field, defaultVal) {
    /* English always comes from the database, so edits made in the admin panel show up. */
    if (!slug || this.lang !== 'zh') return defaultVal || '';
    const key = `db.${slug}.${field}`;
    const translated = this.t(key);
    if (translated && translated !== key) return translated;
    return defaultVal || '';
  },

  setLang(lang) {
    if (lang !== 'en' && lang !== 'zh') lang = 'en';
    this.lang = lang;
    localStorage.setItem('pdf_lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    this.translateDOM();
    if (window.renderNav) window.renderNav();
    if (window.renderDrawer) window.renderDrawer();
    if (window.renderFooter) window.renderFooter();
    if (typeof window.onLangChange === 'function') {
      window.onLangChange(lang);
    }
  },

  translateDOM(container = document) {
    const scope = container || document;

    /* Translate document title */
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
      const key = titleEl.getAttribute('data-i18n');
      if (key) {
        const val = this.t(key);
        if (val && val !== key) {
          document.title = val;
        }
      }
    }

    /* Translate elements with data-i18n */
    scope.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && el.tagName.toLowerCase() !== 'title') {
        const val = this.t(key);
        if (val !== key || !el.textContent.trim()) {
          /* Keep the required-field marker that sits inside form labels. */
          const marker = el.querySelector(':scope > .req');
          el.textContent = val;
          if (marker) el.append(' ', marker);
        }
      }
    });

    /* Translate elements with data-i18n-placeholder */
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', this.t(key));
      }
    });

    /* Translate elements with data-i18n-aria */
    scope.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', this.t(key));
      }
    });
  },

  detectChinaLocale() {
    try {
      /* 1. URL parameter override: ?lang=zh or ?lang=en */
      if (typeof window !== 'undefined' && window.location) {
        const params = new URLSearchParams(window.location.search);
        if (params.get('lang') === 'zh') return 'zh';
        if (params.get('lang') === 'en') return 'en';
      }

      /* 2. Browser language preferences (zh, zh-CN, zh-TW, zh-HK, zh-SG) */
      const navLangs = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language || navigator.userLanguage])) || [];
      const hasZh = navLangs.some(l => String(l || '').toLowerCase().startsWith('zh'));
      if (hasZh) return 'zh';

      /* 3. Client timezone check */
      const tz = typeof Intl !== 'undefined' && Intl.DateTimeFormat
        ? Intl.DateTimeFormat().resolvedOptions().timeZone || ''
        : '';
      const chinaTz = ['Asia/Shanghai', 'Asia/Chongqing', 'Asia/Urumqi', 'Asia/Harbin', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Taipei'];
      if (chinaTz.includes(tz)) return 'zh';
    } catch (e) {
      /* Fail silently */
    }
    return 'en';
  },

  async autoDetectGeo() {
    if (localStorage.getItem('pdf_lang') || new URLSearchParams(location.search).has('lang')) return;
    try {
      const res = await fetch('/api/geo');
      if (res.ok) {
        const data = await res.json();
        if (data && data.isChina && !localStorage.getItem('pdf_lang')) {
          this.setLang('zh');
        }
      }
    } catch (e) {
      /* Fail silently */
    }
  },

  init() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    const saved = fromUrl || localStorage.getItem('pdf_lang') || this.detectChinaLocale();
    this.lang = saved === 'zh' ? 'zh' : 'en';
    document.documentElement.setAttribute('lang', this.lang === 'zh' ? 'zh-CN' : 'en');
    this.translateDOM();
    this.autoDetectGeo();
  }
};

if (typeof window !== 'undefined') {
  window.I18N = I18N;
  /* The inline script in <head> has already picked the language. */
  I18N.lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
}
if (typeof module !== 'undefined') module.exports = I18N;
