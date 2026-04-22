const botResponses = {
  "pm kisan": {
    text: "PM Kisan Samman Nidhi gives ₹6,000/year in 3 instalments to small farmers. You need Aadhaar, land records, and a bank account. Register at pmkisan.gov.in or nearest CSC centre.",
    quick: ["How to apply?", "Documents needed?", "Check status"],
  },
  ayushman: {
    text: "Ayushman Bharat (PM-JAY) provides ₹5 lakh health insurance per family per year. Covers 1,500+ diseases at government and empanelled private hospitals — cashless!",
    quick: ["Am I eligible?", "Get Ayushman card", "Hospitals covered"],
  },
  mudra: {
    text: "PM Mudra Yojana offers collateral-free loans up to ₹10 lakh for small businesses. Three categories: Shishu (up to ₹50K), Kishore (₹50K–₹5L), Tarun (₹5L–₹10L).",
    quick: ["How to apply?", "Which bank?", "Documents needed?"],
  },
  housing: {
    text: "PM Awas Yojana Gramin provides ₹1.30 lakh to build a pucca house. Apply through your Gram Panchayat. BPL families with no pucca house are eligible.",
    quick: ["Documents needed?", "Apply at panchayat", "Check status"],
  },
  scholarship: {
    text: "PM Scholarship Scheme offers ₹2,500–₹3,000/month for higher education. Apply at scholarships.gov.in. Aadhaar, marksheets, and admission letter are needed.",
    quick: ["Who is eligible?", "Apply online", "Last date?"],
  },
  documents: {
    text: "Most government schemes require: ✅ Aadhaar Card ✅ Bank Passbook ✅ Income Certificate ✅ Ration Card ✅ Passport Photo. Specific schemes may need land records or caste certificates.",
    quick: ["PM Kisan docs", "Ayushman docs", "Housing docs"],
  },
  eligible: {
    text: "Eligibility varies by scheme. Most schemes for rural areas consider: income below ₹2 lakh/year, Aadhaar-linked bank account, and state residency. Use the scheme finder for personalised results!",
    quick: ["Find my schemes", "Ayushman eligibility", "Mudra eligibility"],
  },
  apply: {
    text: "You can apply for most schemes at: 1️⃣ Official government portal online 2️⃣ Nearest CSC (Common Service Centre) 3️⃣ Gram Panchayat 4️⃣ District Collectorate. All services are free — never pay anyone!",
    quick: ["Find CSC near me", "PM Kisan apply", "Ayushman apply"],
  },
  sukanya: {
    text: "Sukanya Samriddhi Yojana is a savings scheme for a girl child with 8.2% interest per year. Open an account at any post office or authorised bank. The girl must be below 10 years of age.",
    quick: ["Documents needed?", "Interest rate?", "How to open account?"],
  },
  default: {
    text: "I can help you find information about PM Kisan, Ayushman Bharat, PM Awas Yojana, Mudra Loans, Scholarships, and more. What would you like to know?",
    quick: ["PM Kisan", "Ayushman Bharat", "Mudra Loan", "PM Awas Yojana"],
  },
};

module.exports = botResponses;
