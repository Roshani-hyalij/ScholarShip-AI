export interface Article {
  id: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  content: string;
}

export const ARTICLES: Article[] = [
  {
    id: "a1",
    title: "How to Apply for Scholarships Step by Step",
    description: "A comprehensive guide on navigating scholarship portals, organizing documents, and submitting successful applications.",
    category: "Application Guide",
    readTime: "5 min read",
    content: `Applying for scholarships can feel overwhelming, but breaking it down into steps makes it manageable. 

First, research and shortlist scholarships that match your profile. Check eligibility criteria carefully before investing time. 
Second, gather all required documents well in advance. Keep scanned copies of your Aadhaar card, income certificate, caste certificate (if applicable), previous marksheets, and bank passbook ready in PDF format, usually under 200KB.
Third, register on the scholarship portal. For national schemes, this is usually the National Scholarship Portal (NSP). Ensure your name matches your Aadhaar and bank account perfectly to avoid rejection.
Fourth, fill out the application form carefully. Double-check all entries, especially bank details (Account Number and IFSC code) and income details. 
Fifth, upload the documents clearly. Blurry documents lead to instant rejection.
Finally, submit the application before the deadline and keep a printed copy. Track your application status regularly through the portal's tracking feature. Following up with your institute for verification is a crucial step that many students miss.`
  },
  {
    id: "a2",
    title: "Common Scholarship Application Mistakes to Avoid",
    description: "Learn about the frequent errors that lead to application rejections and how you can prevent them.",
    category: "Tips & Tricks",
    readTime: "4 min read",
    content: `Many deserving students lose out on scholarships due to avoidable mistakes. 

The most common mistake is mismatching information. If your name is spelled differently on your Aadhaar card, bank account, and marksheets, your application is likely to be flagged. Always ensure consistency across all official documents.
Another frequent error is providing incorrect bank details. An active bank account in your name (or a joint account with a parent as specified by the scheme) is mandatory. Ensure the account is Aadhaar-seeded.
Missing the deadline or leaving the application to the last minute is also a major pitfall. Portals often crash on the last day due to high traffic. 
Ignoring the institute verification step is a silent killer. Many scholarships require your college or school to verify the application online. If they don't do it before the verification deadline, your application will not proceed to the state or central level.
Lastly, uploading expired documents, like an income certificate from three years ago, will lead to rejection. Always check the validity period of your certificates.`
  },
  {
    id: "a3",
    title: "Required Documents Checklist for Indian Students",
    description: "The ultimate checklist of documents every Indian student needs to keep handy for scholarship applications.",
    category: "Preparation",
    readTime: "3 min read",
    content: `Having your documents ready is half the battle won. Here is a definitive checklist for Indian students applying for scholarships:

1. **Aadhaar Card**: Ensure it is linked to your active mobile number and bank account.
2. **Income Certificate**: Must be issued by a competent authority (Tehsildar/Revenue Officer). Check validity as some states require a fresh one every year.
3. **Caste/Community Certificate**: For SC/ST/OBC/Minority applications, issued by the relevant state authority.
4. **Domicile/Residence Certificate**: Essential for state-specific scholarships.
5. **Bank Passbook**: First page showing Account Number, IFSC code, and your name clearly.
6. **Marksheets**: Previous year/semester marksheets and certificates.
7. **Fee Receipt**: Current year's admission fee receipt from your institution.
8. **Bonafide Certificate**: Sometimes required to prove you are currently studying in the claimed institution.
9. **Passport Size Photographs**: Recent photographs, both physical and scanned.
10. **Disability Certificate**: If applying under PwD categories, issued by a medical board.

Keep high-quality scanned copies (both PDF and JPEG formats) of all these documents in a secure cloud storage folder for easy access.`
  },
  {
    id: "a4",
    title: "Scholarship Interview Tips & Preparation Guide",
    description: "Master the scholarship interview with these proven strategies and common questions.",
    category: "Interview Prep",
    readTime: "6 min read",
    content: `While many government scholarships are purely merit or means-based, private and international scholarships often require an interview. Here is how to ace it:

**Know Your Application Inside Out:** The interviewers will base their questions on what you have submitted. Be ready to elaborate on your essays, achievements, and financial need.
**Articulate Your Goals:** Be clear about why you chose your course of study and how it aligns with your future career plans. They want to invest in students with a clear vision.
**Explain the Impact:** If asked why you need the scholarship, be honest about your financial situation without sounding dramatic. Explain how the scholarship will specifically alleviate your burden and allow you to focus on your studies.
**Common Questions to Prepare For:**
- Tell us about yourself and your background.
- Why do you deserve this scholarship over other candidates?
- What is your greatest achievement/challenge?
- Where do you see yourself in 5 years?
- How will you give back to society?

**Dress Professionally:** Treat it like a job interview. Wear formal or neat smart-casual attire.
**Ask Questions:** At the end, if given the chance, ask a thoughtful question about the scholarship program or the organization.`
  },
  {
    id: "a5",
    title: "Complete Education Loan Guide for Indian Students",
    description: "Everything you need to know about securing an education loan, interest subsidies, and repayment.",
    category: "Financial Aid",
    readTime: "7 min read",
    content: `When scholarships aren't enough, education loans bridge the gap. Here is a guide to navigating education loans in India:

**Vidyalakshmi Portal:** Start here. It's a single-window platform by the government where you can apply to multiple banks using a single form.
**Types of Loans:** Loans are available for domestic studies and studying abroad. For domestic loans up to ₹4 Lakhs, usually, no collateral is required. Loans between ₹4 Lakhs and ₹7.5 Lakhs require a third-party guarantee, and above ₹7.5 Lakhs require tangible collateral.
**Interest Subsidy Schemes:** The Central Sector Interest Subsidy (CSIS) scheme provides full interest subsidy during the moratorium period (course period + 1 year) for students with parental income below ₹4.5 Lakhs per annum pursuing technical/professional courses.
**Repayment:** The repayment usually starts one year after course completion or six months after getting a job, whichever is earlier. 
**Tips for Approval:** Ensure the institution you are applying to is recognized by authorities like UGC, AICTE, etc. Maintain a good academic record, as banks consider your employability when approving loans. Co-borrower's (usually parents) CIBIL score is also crucial.`
  },
  {
    id: "a6",
    title: "Understanding Government Education Schemes",
    description: "Decoding the complex landscape of Central and State government schemes designed to support students.",
    category: "Policy",
    readTime: "5 min read",
    content: `The Indian government runs hundreds of schemes to promote education, but awareness remains low. Here is a breakdown of the key categories:

**Pre-Matric Schemes:** Designed to reduce dropout rates in school, these support students from classes 1 to 10. They usually cover textbooks, uniforms, and a small maintenance allowance.
**Post-Matric Schemes:** These are critical for higher education (Class 11 to Ph.D.). They often cover compulsory non-refundable fees and provide a maintenance allowance. The Post-Matric Scholarship for SC/ST students is one of the largest such schemes.
**Merit-cum-Means (MCM):** These schemes consider both your academic performance and your family's financial situation. They are often targeted at minority communities or specific professional courses.
**Fellowships:** Designed for research scholars (M.Phil/Ph.D.), these provide substantial monthly stipends (e.g., JRF, SRF) to allow scholars to focus entirely on research.
**Special Schemes:** There are targeted schemes like Pragati (for girls in technical education), Saksham (for specially-abled students), and Ishan Uday (specifically for students from the North Eastern Region).

Staying updated on the National Scholarship Portal and your respective state scholarship portals is the best way to utilize these schemes.`
  }
];