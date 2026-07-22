const RESOURCE_DATA = [
  {
    id: "housing",
    title: "Housing",
    icon: "⌂",
    short: "Rent, eviction, affordable housing, and emergency shelter.",
    intro: "Find help paying rent, responding to an eviction notice, locating affordable housing, or getting to a safer place.",
    emergency: "If you have nowhere safe to sleep or may lose housing within three days, call the Homeless Connection Line at 804-972-0813.",
    topics: [
      {
        title: "Rent help",
        intro: "Start with these organizations if you are behind on rent or need help finding a housing-stability program.",
        resources: [
          {
            name: "Southside Community Development & Housing Corporation",
            bestFor: "Rent assistance and eviction diversion",
            description: "Administers Richmond’s Eviction Diversion Program and provides housing-stability services.",
            services: ["Past-due rent assistance when funding and eligibility allow", "Eviction diversion", "Housing counseling"],
            phone: "804-231-4449",
            url: "https://www.scdhc.com/"
          },
          {
            name: "RVA Stay",
            bestFor: "City housing-relief programs",
            description: "The City of Richmond’s central page for housing relief, assistance programs, and related updates.",
            services: ["Current housing-relief programs", "Application information", "City referrals"],
            phone: "804-646-7000",
            url: "https://www.rva.gov/rvastay"
          },
          {
            name: "Housing Resource Line",
            bestFor: "Finding the right local program",
            description: "A free referral line for people who are more than three days away from losing housing.",
            services: ["Rental-assistance referrals", "Affordable-housing referrals", "Housing counseling connections"],
            phone: "804-422-5061",
            url: "https://www.homewardva.org/get-help"
          }
        ]
      },
      {
        title: "I received an eviction notice",
        intro: "An eviction notice does not necessarily mean you must leave immediately. Contact a legal provider as soon as possible and keep every notice, lease, receipt, and message from your landlord.",
        resources: [
          {
            name: "Virginia Eviction Legal Helpline",
            bestFor: "Fast statewide eviction guidance",
            description: "A statewide legal helpline for Virginia tenants facing eviction.",
            services: ["Information about the eviction process", "Tenant-rights guidance", "Legal-service referrals"],
            phone: "1-833-663-8428",
            url: "https://guides.valawhelp2go.org/evictions"
          },
          {
            name: "Central Virginia Legal Aid Society",
            bestFor: "Free civil legal help for eligible residents",
            description: "Provides legal assistance in housing and other civil matters for qualifying residents.",
            services: ["Eviction defense", "Landlord-tenant disputes", "Legal advice and possible representation"],
            phone: "804-648-1012",
            url: "https://cvlas.org/get-help/"
          },
          {
            name: "Legal Aid Justice Center — Richmond",
            bestFor: "Tenant advocacy and legal intake",
            description: "Works on housing and consumer justice and accepts phone intakes through its Richmond office.",
            services: ["Tenant-rights assistance", "Housing advocacy", "Legal intake and referrals"],
            phone: "804-643-1086",
            url: "https://www.justice4all.org/get-help/"
          }
        ]
      },
      {
        title: "Affordable housing options",
        intro: "Waiting lists open and close. Contact the housing authority directly and check its website for the current status of each program.",
        resources: [
          {
            name: "Richmond Redevelopment & Housing Authority",
            bestFor: "Public housing and housing vouchers",
            description: "Richmond’s public housing authority manages public housing communities and subsidized housing programs.",
            services: ["Public housing", "Housing Choice Vouchers", "Project-Based Vouchers", "Current waitlist information"],
            phone: "804-780-4200",
            url: "https://www.rrha.com/housing/"
          },
          {
            name: "RRHA Housing Choice Voucher Program",
            bestFor: "Section 8 and voucher questions",
            description: "Official information about Richmond’s Housing Choice Voucher program.",
            services: ["Voucher program details", "Reasonable accommodation support", "Waitlist and participant information"],
            phone: "804-780-4361",
            url: "https://www.rrha.com/housing/vouchers/hcvp/"
          },
          {
            name: "City of Richmond Housing & Community Development",
            bestFor: "City housing programs",
            description: "Provides information about affordable housing, housing counseling, development programs, and homeownership resources.",
            services: ["Affordable housing initiatives", "Homebuyer resources", "Housing counseling", "Community development programs"],
            phone: "804-646-1766",
            url: "https://www.rva.gov/housing-and-community-development"
          }
        ]
      },
      {
        title: "Emergency and safety housing",
        intro: "Use the crisis line that best matches your situation. An advocate can help you think through safety, shelter, transportation, children, pets, and next steps.",
        resources: [
          {
            name: "Homeless Connection Line",
            bestFor: "Emergency shelter and imminent homelessness",
            description: "Connects people who are homeless or within three days of losing housing with shelter and housing resources.",
            services: ["Coordinated shelter access", "Housing-resource navigation", "Crisis referrals"],
            phone: "804-972-0813",
            url: "https://www.homewardva.org/get-help"
          },
          {
            name: "YWCA Richmond",
            bestFor: "Domestic or sexual violence support",
            description: "Provides free crisis services, including safety planning, shelter, counseling, legal advocacy, and housing support.",
            services: ["Emergency shelter", "Safety planning", "Counseling", "Case management and legal advocacy"],
            phone: "804-612-6126",
            url: "https://ywcarichmond.org/get-help/"
          },
          {
            name: "Safe Harbor",
            bestFor: "Domestic violence, sexual violence, or trafficking",
            description: "Offers confidential crisis support, emergency shelter, counseling, advocacy, and housing assistance.",
            services: ["24-hour confidential helpline", "Emergency shelter", "Counseling", "Court and housing advocacy"],
            phone: "804-500-2755",
            secondaryPhone: "Business: 804-249-9470",
            url: "https://safeharborshelter.com/contact/"
          }
        ]
      }
    ]
  },
  {
    id: "food",
    title: "Grocery or Food Help",
    icon: "◉",
    short: "SNAP, WIC, hot meals, pantries, fridges, and grocery savings.",
    intro: "Find benefits, free groceries, community meals, and practical ways to make a grocery budget go further.",
    topics: [
      {
        title: "EBT, SNAP, and WIC assistance",
        intro: "These programs can help eligible households buy groceries and support nutrition for pregnant people, new parents, infants, and young children.",
        resources: [
          {
            name: "Feed More SNAP Assistance",
            bestFor: "Help applying for SNAP",
            description: "Community Navigators can screen for possible eligibility and help with the SNAP application process.",
            services: ["Eligibility screening", "Application help", "Food-pantry and meal referrals"],
            phone: "804-237-8617",
            url: "https://feedmore.org/learn-more-about-snap/"
          },
          {
            name: "Virginia CommonHelp",
            bestFor: "Applying for Virginia benefits online",
            description: "Virginia’s benefits portal can be used to apply for SNAP and other assistance programs.",
            services: ["Online benefit applications", "Application status", "Benefit renewals"],
            url: "https://commonhelp.virginia.gov/"
          },
          {
            name: "Southside Plaza WIC Office",
            bestFor: "WIC services in South Richmond",
            description: "Provides nutrition education, breastfeeding support, healthy-food benefits, and health referrals.",
            services: ["WIC enrollment", "Nutrition counseling", "Breastfeeding support"],
            phone: "804-205-9816",
            url: "https://www.vdh.virginia.gov/richmond-city/wic/"
          },
          {
            name: "Richmond Community Hospital WIC Office",
            bestFor: "WIC services in Richmond’s East End",
            description: "A Richmond WIC office serving eligible families with children under age five.",
            services: ["WIC enrollment", "Food benefits", "Nutrition and breastfeeding support"],
            phone: "804-786-3201",
            url: "https://www.vdh.virginia.gov/richmond-city/wic/"
          }
        ]
      },
      {
        title: "Community meals",
        intro: "Meal schedules can change around holidays, weather, and staffing. Check the organization’s current schedule before traveling.",
        resources: [
          {
            name: "Red Door Ministry",
            bestFor: "Weekly hot lunch and support",
            description: "Grace & Holy Trinity Episcopal Church hosts a weekly Friday lunch and additional support for people experiencing hunger or homelessness.",
            services: ["Friday community lunch", "Hospitality and basic-needs support", "Resource connections"],
            url: "https://ghtc.org/reddoor/"
          },
          {
            name: "Feed More Agency Locator",
            bestFor: "Finding meals near your address",
            description: "Search Feed More’s current network of meal sites and food pantries by location.",
            services: ["Location search", "Hours and contact details", "Food-resource navigator"],
            phone: "804-521-2500",
            url: "https://feedmore.org/agency-locator/"
          },
          {
            name: "211 Virginia",
            bestFor: "Current meal schedules and referrals",
            description: "A statewide referral service that can identify nearby meal programs and other basic-needs resources.",
            services: ["Local referrals", "Multilingual assistance", "Phone and online search"],
            phone: "211",
            url: "https://211virginia.org/"
          }
        ]
      },
      {
        title: "Food banks and food pantries",
        intro: "Start with a locator or call ahead. Some pantries require an appointment, identification, or proof of address; others do not.",
        resources: [
          {
            name: "Feed More",
            bestFor: "Finding a nearby pantry",
            description: "Central Virginia’s regional food bank connects residents to hundreds of partner pantries and hunger-relief programs.",
            services: ["Pantry locator", "Food Resource Help Line", "SNAP application assistance"],
            phone: "804-521-2500",
            url: "https://feedmore.org/get-help/"
          },
          {
            name: "CAPUP Food Pantry",
            bestFor: "Groceries and basic-needs support",
            description: "CAPUP operates an on-site food pantry and connects households with other stability resources.",
            services: ["Household groceries", "Support for people without housing", "Utility and rent-assistance referrals"],
            phone: "804-788-0050",
            url: "https://capup.org/get-help/"
          },
          {
            name: "City of Richmond Food Resource List",
            bestFor: "A larger list of Richmond pantries",
            description: "The City’s resource list includes locations, phone numbers, typical schedules, language information, and eligibility notes.",
            services: ["Richmond pantry directory", "Distribution schedules", "Eligibility information"],
            url: "https://www.rva.gov/sites/default/files/2025-02/Food%20Resource%20List%20%28Feed%20More%20and%20Related%20Resources%29.pdf"
          }
        ]
      },
      {
        title: "Community fridges",
        intro: "RVA Community Fridges are intended to offer free food without appointments, paperwork, or income verification. Availability changes throughout the day.",
        resources: [
          {
            name: "RVA Community Fridges",
            bestFor: "Free food available around the clock",
            description: "The official project website lists active fridge locations and use guidelines.",
            services: ["Current fridge locations", "24/7 access at active sites", "No income verification"],
            url: "https://rvacommunityfridges.com/"
          }
        ]
      },
      {
        title: "Grocery-saving tips",
        intro: "Use the strategies that fit your household. A food pantry can supplement—not replace—your regular grocery shopping.",
        tips: [
          "Apply for SNAP or WIC when eligible.",
          "Use grocery-store apps for digital coupons and weekly specials.",
          "Compare unit prices, not only package prices.",
          "Choose store brands when the quality meets your needs.",
          "Plan meals around food already at home and current sales.",
          "Use frozen fruits and vegetables to reduce spoilage.",
          "Make a list before shopping and pause before impulse purchases.",
          "Visit a pantry before shopping to identify what you still need.",
          "Look for farmers markets participating in Virginia Fresh Match.",
          "Confirm whether your preferred online grocery service accepts EBT."
        ]
      }
    ]
  },
  {
    id: "safety",
    title: "Domestic & Family Safety",
    icon: "♥",
    short: "Crisis lines, shelter, advocacy, counseling, and employment support.",
    intro: "Confidential help is available for domestic violence, sexual violence, stalking, trafficking, and unsafe relationships.",
    emergency: "If you are in immediate danger, call 911. Consider using a safer device if someone may be monitoring your phone or browser.",
    topics: [
      {
        title: "24/7 crisis help and safety planning",
        intro: "You do not have to be ready to leave or report abuse to call a hotline. Advocates can listen, help you plan, and connect you with local services.",
        resources: [
          {
            name: "Greater Richmond Regional Hotline",
            bestFor: "Local crisis support",
            description: "Connects callers and texters with Greater Richmond domestic and sexual violence services.",
            services: ["Crisis counseling", "Safety planning", "Shelter and local referrals"],
            phone: "804-612-6126",
            url: "https://ywcarichmond.org/get-help/"
          },
          {
            name: "Virginia Statewide Sexual & Domestic Violence Hotline",
            bestFor: "Free statewide support, 24/7",
            description: "Confidential advocates provide support by call, text, and online chat.",
            services: ["Crisis support", "Safety planning", "Local program referrals", "Multilingual support"],
            phone: "1-800-838-8238",
            secondaryPhone: "Text: 804-793-9999",
            url: "https://vsdvalliance.org/hotlines/"
          },
          {
            name: "Safe Harbor",
            bestFor: "Domestic violence, sexual violence, and trafficking",
            description: "Provides crisis intervention and longer-term services for survivors and their children.",
            services: ["24-hour confidential helpline", "Emergency shelter", "Counseling", "Court and housing advocacy"],
            phone: "804-500-2755",
            url: "https://safeharborshelter.com/contact/"
          }
        ]
      },
      {
        title: "Shelter, counseling, and advocacy",
        intro: "These organizations can help with shelter, counseling, court accompaniment, case management, and longer-term stability.",
        resources: [
          {
            name: "YWCA Richmond",
            bestFor: "Comprehensive survivor support",
            description: "Provides free services regardless of when the violence occurred.",
            services: ["Emergency shelter", "Counseling", "Legal advocacy", "Workforce and housing navigation"],
            phone: "804-612-6126",
            url: "https://ywcarichmond.org/survivorsupport/"
          },
          {
            name: "Safe Harbor",
            bestFor: "Shelter and ongoing support",
            description: "Supports survivors of domestic and sexual violence and human trafficking.",
            services: ["Emergency shelter", "Individual counseling", "Children’s and teen services", "Case management"],
            phone: "804-500-2755",
            url: "https://safeharborshelter.com/"
          },
          {
            name: "Virginia Sexual & Domestic Violence Action Alliance",
            bestFor: "Finding a local program",
            description: "Virginia’s statewide coalition provides a directory of local shelters, hotlines, and advocacy services.",
            services: ["Local agency directory", "Survivor resources", "Education and prevention information"],
            phone: "1-800-838-8238",
            url: "https://vsdvalliance.org/"
          }
        ]
      },
      {
        title: "Employment and family support",
        intro: "Rebuilding safety may also involve employment, childcare, transportation, health, and financial stability.",
        resources: [
          {
            name: "Dress for Success Central Virginia",
            bestFor: "Employment support for women",
            description: "Provides no-fee career-development services and professional attire, generally by appointment.",
            services: ["Interview clothing", "Career coaching", "Resume help", "Job-readiness and financial-literacy programs"],
            phone: "804-234-3034",
            url: "https://centralvirginia.dressforsuccess.org/"
          },
          {
            name: "YMCA of Greater Richmond",
            bestFor: "Family, youth, and community programs",
            description: "Local branches offer childcare, youth development, health programs, and community connections. Services vary by location.",
            services: ["Childcare and youth programs", "Health and wellness", "Community referrals", "Financial assistance for eligible programs"],
            phone: "804-649-9622",
            url: "https://www.ymcarichmond.org/"
          }
        ]
      }
    ]
  },
  {
    id: "counseling",
    title: "Grief & Counseling",
    icon: "☼",
    short: "Mental-health crisis help, affordable counseling, and grief support.",
    intro: "Find emotional support, affordable counseling, public behavioral-health services, and grief programs for children, adults, and families.",
    emergency: "If someone may harm themselves or another person, call 911. For immediate emotional support or a mental-health crisis, call or text 988.",
    topics: [
      {
        title: "Immediate mental-health support",
        intro: "You can contact 988 for suicidal thoughts, emotional distress, substance-use concerns, or support for someone you care about.",
        resources: [
          {
            name: "Virginia 988 Suicide & Crisis Lifeline",
            bestFor: "Immediate emotional and crisis support",
            description: "Free, confidential support from trained crisis workers, available 24 hours a day.",
            services: ["Call or text support", "Suicide-prevention support", "Emotional and substance-use crisis support"],
            phone: "988",
            url: "https://988va.org/"
          },
          {
            name: "Richmond Behavioral Health Authority Crisis Services",
            bestFor: "Local behavioral-health crisis response",
            description: "Richmond’s public behavioral-health authority provides 24/7 crisis intervention.",
            services: ["Crisis assessment", "Mental-health and substance-use support", "Connections to ongoing services"],
            phone: "804-819-4100",
            url: "https://www.rbha.org/"
          }
        ]
      },
      {
        title: "Low-cost counseling",
        intro: "Ask about eligibility, insurance, sliding-fee options, waitlists, telehealth, and the expected cost before scheduling.",
        resources: [
          {
            name: "Richmond Behavioral Health Authority",
            bestFor: "Public mental-health and substance-use services",
            description: "The primary public entry point for behavioral-health services for Richmond residents.",
            services: ["Adult and child mental-health services", "Substance-use treatment", "Case management", "Crisis intervention"],
            phone: "804-819-4000",
            secondaryPhone: "Crisis: 804-819-4100",
            url: "https://www.rbha.org/"
          },
          {
            name: "Commonwealth Catholic Charities",
            bestFor: "Counseling and family support",
            description: "Serves people regardless of faith and offers counseling and other human services.",
            services: ["Individual and family counseling", "Trauma-informed support", "Housing and financial counseling", "Other family services"],
            phone: "804-285-5900",
            url: "https://www.cccofva.org/services"
          },
          {
            name: "Virginia Community Services Boards",
            bestFor: "Finding public behavioral-health care",
            description: "Virginia’s Community Services Boards are the primary entry points for public mental-health, substance-use, and developmental services.",
            services: ["Local provider lookup", "Treatment referrals", "Public behavioral-health information"],
            url: "https://dbhds.virginia.gov/mental-health-services-for-individuals-and-families/"
          }
        ]
      },
      {
        title: "Grief services in Richmond",
        intro: "Grief support may include individual counseling, groups, child and teen programs, community events, and resources for specific types of loss.",
        resources: [
          {
            name: "Full Circle Grief Center",
            bestFor: "Professional grief support across ages",
            description: "A Richmond-based nonprofit providing bereavement support to children, adults, families, and communities.",
            services: ["Individual and group support", "Children and teen programs", "Adult grief services", "Suicide-bereavement support"],
            url: "https://fullcirclegc.org/"
          },
          {
            name: "Bon Secours Hospice Bereavement Services",
            bestFor: "Hospice-related grief support",
            description: "Offers bereavement and spiritual-care support connected with Bon Secours hospice and palliative care.",
            services: ["Bereavement support", "Grief groups", "Emotional and spiritual support"],
            phone: "804-627-5372",
            url: "https://www.bonsecours.com/health-care-services/hospice-palliative-care"
          },
          {
            name: "Commonwealth Catholic Charities",
            bestFor: "Counseling and whole-family support",
            description: "Offers counseling and a broad range of supportive services for individuals and families.",
            services: ["Mental-health counseling", "Family counseling", "Housing and food-support connections"],
            phone: "804-285-5900",
            url: "https://www.cccofva.org/services"
          }
        ]
      }
    ]
  },
  {
    id: "debt",
    title: "Debt & Safer Loans",
    icon: "$",
    short: "Debt counseling, repayment guidance, and alternatives to high-cost loans.",
    intro: "Get help understanding debt, improving credit, comparing loan terms, and avoiding products that can deepen a financial crisis.",
    topics: [
      {
        title: "Debt help and financial counseling",
        intro: "A nonprofit or public financial counselor can help you review the full situation before you borrow more money or pay a debt-settlement company.",
        resources: [
          {
            name: "City of Richmond Office of Financial Empowerment",
            bestFor: "Free local financial education and guidance",
            description: "The City provides financial counseling, education, and connections to community resources.",
            services: ["Debt-management guidance", "Budget planning", "Credit improvement", "Financial education"],
            phone: "804-646-6474",
            secondaryPhone: "Voicemail: 804-646-6673",
            url: "https://www.rva.gov/treasurer/financial-empowerment-program"
          },
          {
            name: "Commonwealth Catholic Charities Financial Counseling",
            bestFor: "Budget, credit, housing, and foreclosure counseling",
            description: "Certified counselors help clients build budgets, improve credit, and work toward housing-related goals.",
            services: ["Budget creation", "Credit improvement", "Foreclosure avoidance", "Homeownership counseling"],
            phone: "804-285-5986",
            url: "https://www.cccofva.org/hfc"
          },
          {
            name: "BALANCE Financial Wellness",
            bestFor: "Financial coaching and debt guidance",
            description: "A nonprofit financial-wellness organization offering coaching, education, and debt-management support.",
            services: ["Financial coaching", "Debt and credit counseling", "Budget planning", "Housing counseling"],
            phone: "1-888-456-2227",
            url: "https://www.bebalanced.org/"
          }
        ]
      },
      {
        title: "Safer borrowing options",
        intro: "No loan is automatically safe. Compare the annual percentage rate (APR), fees, payment amount, total repayment cost, collateral, and late-payment consequences. Speak with a counselor before using a payday, title, or high-cost online loan.",
        resources: [
          {
            name: "Virginia Credit Union Personal Loans",
            bestFor: "Comparing credit-union loan options",
            description: "Offers personal-loan products subject to membership, credit approval, rates, and terms. Review the current APR and total repayment cost carefully.",
            services: ["Personal loans", "Personal lines of credit", "Application support"],
            phone: "1-800-285-6609",
            url: "https://www.vacu.org/loans/personal-loan-options"
          },
          {
            name: "City Financial Counselor",
            bestFor: "Reviewing options before borrowing",
            description: "A counselor can help compare a loan with payment plans, creditor hardship programs, utility assistance, or other alternatives.",
            services: ["Loan comparison", "Budget review", "Debt and credit guidance", "Resource referrals"],
            phone: "804-646-6474",
            url: "https://www.rva.gov/treasurer/financial-empowerment-program"
          },
          {
            name: "FTC Payday and Car-Title Loan Guidance",
            bestFor: "Understanding high-cost loan risks",
            description: "Federal consumer guidance explains costs, risks, alternatives, and how to report dishonest lending practices.",
            services: ["Consumer education", "Warning signs", "Fraud-reporting information"],
            url: "https://consumer.ftc.gov/articles/what-know-about-payday-and-car-title-loans"
          }
        ]
      },
      {
        title: "Warning signs of a risky lender",
        intro: "Pause and get independent advice when you see one or more of these warning signs.",
        tips: [
          "The lender focuses on the payment but will not clearly state the APR and total cost.",
          "The loan requires your vehicle title or direct access to your bank account.",
          "The lender promises guaranteed approval or no credit check without explaining the cost.",
          "Large fees are required before you receive the loan.",
          "You are pressured to sign immediately or discouraged from comparing options.",
          "The payment only works if you borrow again next month.",
          "The lender will not provide the full agreement before you sign.",
          "A debt-relief company promises to erase debt quickly or tells you to stop communicating with creditors."
        ]
      }
    ]
  },
  {
    id: "money",
    title: "Financial Literacy",
    icon: "✓",
    short: "Money management, budgeting, smart spending, and wants versus needs.",
    intro: "Build a simple plan for monthly expenses, savings, debt, credit, and everyday spending decisions.",
    topics: [
      {
        title: "Money-management courses and coaching",
        intro: "Free or low-cost education can help you make a plan and get support without buying a financial product.",
        resources: [
          {
            name: "City of Richmond Office of Financial Empowerment",
            bestFor: "Free local financial education",
            description: "Offers counseling, education, and community financial-empowerment programs.",
            services: ["Money management", "Credit building", "Saving and debt reduction", "Financial planning"],
            phone: "804-646-6474",
            url: "https://www.rva.gov/treasurer/empowerment"
          },
          {
            name: "City of Richmond Office of Community Wealth Building",
            bestFor: "Career and economic-stability support",
            description: "Connects Richmond residents with workforce, coaching, and wealth-building resources.",
            services: ["Career coaching", "Economic-stability programs", "Community referrals"],
            phone: "804-646-3108",
            url: "https://www.rva.gov/community-wealth-building"
          },
          {
            name: "Commonwealth Catholic Charities Financial Counseling",
            bestFor: "One-on-one budget and credit help",
            description: "Housing and financial counselors help clients make workable budgets and improve credit.",
            services: ["Budget coaching", "Credit improvement", "Homeownership education"],
            phone: "804-285-5986",
            url: "https://www.cccofva.org/hfc"
          }
        ]
      },
      {
        title: "Build a monthly budget",
        intro: "A useful budget is realistic, specific, and updated when income or expenses change.",
        tips: [
          "Write down monthly take-home income from every source.",
          "List fixed bills such as rent, utilities, insurance, and minimum debt payments.",
          "Estimate flexible needs such as groceries, transportation, medicine, and childcare.",
          "Review the previous month’s bank and card statements for expenses you forgot.",
          "Give irregular expenses—car repairs, school costs, holidays—their own monthly amount.",
          "Choose a small emergency-savings goal that can be repeated.",
          "Check the plan weekly instead of waiting until the end of the month.",
          "When the budget does not balance, contact providers early to ask about assistance or payment plans."
        ]
      },
      {
        title: "Smart spending",
        intro: "The goal is intentional spending—not avoiding every enjoyable purchase.",
        tips: [
          "Wait 24 hours before a nonessential purchase.",
          "Shop with a list and a maximum amount.",
          "Compare unit prices and the total cost after fees.",
          "Cancel or pause subscriptions you do not use.",
          "Use coupons only for products you already planned to buy.",
          "Set a weekly amount for flexible spending.",
          "Avoid buy-now-pay-later plans unless the full repayment fits your budget.",
          "Keep some room for enjoyment so the plan is sustainable."
        ]
      },
      {
        title: "Wants versus needs",
        intro: "Some expenses can move between categories depending on health, work, disability, family responsibilities, and access. Use the distinction as a decision tool, not a judgment.",
        tips: [
          "Needs usually protect housing, food, utilities, transportation, health, safety, and required caregiving.",
          "Wants often improve comfort, convenience, entertainment, or status.",
          "Ask: What happens if I wait one week?",
          "Ask: Is there a lower-cost way to meet the same need?",
          "Ask: Will this purchase create another monthly bill?",
          "Ask: Does this support one of my current priorities?",
          "Plan a set amount for wants instead of pretending they will never happen."
        ]
      }
    ]
  }
];

const categoryGrid = document.querySelector("#category-grid");
const homeView = document.querySelector("#home-view");
const categoriesSection = document.querySelector("#categories-section");
const categoryView = document.querySelector("#category-view");
const categoryContent = document.querySelector("#category-content");
const breadcrumbCurrent = document.querySelector("#breadcrumb-current");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#resource-search");
const searchResults = document.querySelector("#search-results");
const searchResultsTitle = document.querySelector("#search-results-title");
const searchResultsList = document.querySelector("#search-results-list");
const clearSearchButton = document.querySelector("#clear-search");
const videoDialog = document.querySelector("#video-dialog");
const videoButton = document.querySelector("#video-button");
const closeVideoButton = document.querySelector("#close-video");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function phoneHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function renderCategories() {
  categoryGrid.innerHTML = RESOURCE_DATA.map(category => `
    <a class="category-card" href="#${escapeHtml(category.id)}">
      <span class="category-icon" aria-hidden="true">${escapeHtml(category.icon)}</span>
      <div>
        <h3>${escapeHtml(category.title)}</h3>
        <p>${escapeHtml(category.short)}</p>
        <span class="card-link">Find help →</span>
      </div>
    </a>
  `).join("");
}

function renderResourceCard(resource) {
  const services = resource.services?.length
    ? `<ul>${resource.services.map(service => `<li>${escapeHtml(service)}</li>`).join("")}</ul>`
    : "";

  const phone = resource.phone
    ? `<a class="phone-action" href="${phoneHref(resource.phone)}">Call ${escapeHtml(resource.phone)}</a>`
    : "";

  const secondaryPhone = resource.secondaryPhone
    ? `<p><strong>${escapeHtml(resource.secondaryPhone)}</strong></p>`
    : "";

  const website = resource.url
    ? `<a href="${escapeHtml(resource.url)}" target="_blank" rel="noopener">Official website ↗</a>`
    : "";

  return `
    <article class="resource-card">
      <h3>${escapeHtml(resource.name)}</h3>
      ${resource.bestFor ? `<p class="best-for">${escapeHtml(resource.bestFor)}</p>` : ""}
      <p>${escapeHtml(resource.description || "")}</p>
      ${secondaryPhone}
      ${services}
      <div class="resource-actions">${phone}${website}</div>
    </article>
  `;
}

function renderTopic(topic, index) {
  const content = topic.resources
    ? `<div class="resource-grid">${topic.resources.map(renderResourceCard).join("")}</div>`
    : `<ul class="tip-list">${topic.tips.map(tip => `<li>${escapeHtml(tip)}</li>`).join("")}</ul>`;

  return `
    <details class="topic" ${index === 0 ? "open" : ""}>
      <summary>${escapeHtml(topic.title)}</summary>
      <div class="topic-body">
        <p class="topic-intro">${escapeHtml(topic.intro)}</p>
        ${content}
      </div>
    </details>
  `;
}

function showCategory(category) {
  homeView.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  searchResults.classList.add("hidden");
  categoryView.classList.remove("hidden");

  breadcrumbCurrent.textContent = category.title;
  categoryContent.innerHTML = `
    <header class="category-header">
      <div>
        <p class="eyebrow">Resource category</p>
        <h1>${escapeHtml(category.title)}</h1>
        <p>${escapeHtml(category.intro)}</p>
      </div>
      ${category.emergency ? `
        <aside class="category-emergency">
          <strong>Important</strong>
          ${escapeHtml(category.emergency)}
        </aside>` : ""}
    </header>
    <div class="topic-list">
      ${category.topics.map(renderTopic).join("")}
    </div>
  `;
  document.title = `${category.title} | Richmond Resource Center`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  categoryView.classList.add("hidden");
  searchResults.classList.add("hidden");
  homeView.classList.remove("hidden");
  categoriesSection.classList.remove("hidden");
  document.title = "Richmond Resource Center";
}

function searchableText(category, topic, resource) {
  return [
    category.title, category.short, category.intro,
    topic.title, topic.intro,
    resource?.name, resource?.bestFor, resource?.description,
    ...(resource?.services || []),
    ...(topic.tips || [])
  ].filter(Boolean).join(" ").toLowerCase();
}

function searchResources(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    showHome();
    return;
  }

  const matches = [];
  RESOURCE_DATA.forEach(category => {
    category.topics.forEach(topic => {
      if (topic.resources) {
        topic.resources.forEach(resource => {
          if (searchableText(category, topic, resource).includes(normalized)) {
            matches.push({ category, topic, resource });
          }
        });
      } else if (searchableText(category, topic).includes(normalized)) {
        matches.push({ category, topic, resource: null });
      }
    });
  });

  homeView.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  categoryView.classList.add("hidden");
  searchResults.classList.remove("hidden");
  searchResultsTitle.textContent = `Results for “${query.trim()}”`;

  if (!matches.length) {
    searchResultsList.innerHTML = `
      <div class="no-results">
        <h3>No exact match found</h3>
        <p>Try a shorter word such as “rent,” “shelter,” “food,” “grief,” “credit,” or “budget.” You can also dial 211 for a local referral.</p>
      </div>`;
  } else {
    searchResultsList.innerHTML = matches.map(({ category, topic, resource }) => `
      <article class="search-hit">
        <p class="eyebrow">${escapeHtml(category.title)} · ${escapeHtml(topic.title)}</p>
        <h3>${escapeHtml(resource?.name || topic.title)}</h3>
        <p>${escapeHtml(resource?.description || topic.intro)}</p>
        <a href="#${escapeHtml(category.id)}">Open ${escapeHtml(category.title)} resources →</a>
      </article>
    `).join("");
  }

  document.title = `Search | Richmond Resource Center`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleRoute() {
  const route = window.location.hash.slice(1);
  if (!route || route === "home") {
    showHome();
    return;
  }
  const category = RESOURCE_DATA.find(item => item.id === route);
  category ? showCategory(category) : showHome();
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchResources(searchInput.value);
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  history.pushState(null, "", "#home");
  showHome();
  searchInput.focus();
});

videoButton.addEventListener("click", () => {
  if (typeof videoDialog.showModal === "function") {
    videoDialog.showModal();
  } else {
    videoDialog.setAttribute("open", "");
  }
});

closeVideoButton.addEventListener("click", () => {
  const video = videoDialog.querySelector("video");
  video.pause();
  videoDialog.close();
});

videoDialog.addEventListener("click", event => {
  if (event.target === videoDialog) {
    const video = videoDialog.querySelector("video");
    video.pause();
    videoDialog.close();
  }
});

window.addEventListener("hashchange", handleRoute);

renderCategories();
handleRoute();
