/**
 * Legal pages, from the live site. Template placeholders ("[Website Name]",
 * "[Your Jurisdiction]" …) have been filled in.
 * TODO(client): have these reviewed — see CONTENT-ISSUES.md §3.
 */

export type LegalBlock =
  | { type: "h"; text: string }
  | { type: "sub"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type LegalPage = { title: string; description: string; blocks: LegalBlock[] };

export const privacyPolicy: LegalPage = {
  title: "Privacy Policy",
  description: "How EazyWed collects, uses and protects your personal information.",
  blocks: [
    {
      type: "p",
      text: "Welcome to EazyWed, a matrimonial website dedicated to helping individuals find their life partners. We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our website or use our services. Please read this policy carefully to understand our practices regarding your personal data.",
    },
    { type: "h", text: "1. Information We Collect" },
    { type: "p", text: "We collect various types of information to provide and improve our services to you, including:" },
    { type: "sub", text: "1.1 Personal Information:" },
    {
      type: "ul",
      items: [
        "Name",
        "Gender",
        "Date of Birth",
        "Email Address",
        "Phone Number",
        "Physical Address",
        "Profile Information (including photos, bio, and preferences)",
        "Occupation and Education Details",
        "Family Details",
        "Religious Information (if provided)",
        "Other information you voluntarily provide during registration or profile creation.",
      ],
    },
    { type: "sub", text: "1.2 Usage Data:" },
    {
      type: "ul",
      items: [
        "IP Address",
        "Browser type and version",
        "Device information",
        "Pages visited and time spent on the site",
        "Referring URL",
        "Cookies and tracking technologies",
      ],
    },
    { type: "h", text: "2. How We Use Your Information" },
    { type: "p", text: "We may use the information we collect for various purposes, including:" },
    {
      type: "ul",
      items: [
        "Profile Creation: To allow you to create and maintain a profile on our website.",
        "Matchmaking: To suggest potential matches based on the information you provide.",
        "Communication: To send you emails, notifications, and other communications related to our services.",
        "Personalization: To tailor content, recommendations, and advertisements to your preferences.",
        "Improvement: To improve our website, services, and user experience.",
        "Security: To protect against fraudulent activities and ensure the safety of our users.",
        "Legal Compliance: To comply with applicable laws, regulations, and legal processes.",
      ],
    },
    { type: "h", text: "3. Sharing Your Information" },
    {
      type: "p",
      text: "We do not sell or rent your personal information to third parties. However, we may share your information with:",
    },
    {
      type: "ul",
      items: [
        "Other Users: Information that is part of your public profile may be visible to other users of the website.",
        "Service Providers: Third-party vendors who help us provide and improve our services (e.g., payment processors, hosting providers).",
        "Legal Authorities: When required by law or to protect our rights and the rights of our users.",
      ],
    },
    { type: "h", text: "4. Data Security" },
    {
      type: "p",
      text: "We take the security of your data seriously and implement appropriate technical and organizational measures to protect it. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
    },
    { type: "h", text: "5. Your Rights" },
    { type: "p", text: "You have the right to:" },
    {
      type: "ul",
      items: [
        "Access your personal data.",
        "Correct or update your personal data.",
        "Delete your account and personal data.",
        "Object to or restrict certain processing activities.",
        "Withdraw your consent at any time.",
      ],
    },
    { type: "p", text: "To exercise these rights, please contact us at info@eazywed.com." },
    { type: "h", text: "6. Cookies and Tracking Technologies" },
    {
      type: "p",
      text: "We use cookies and similar tracking technologies to enhance your experience on our website. You can control the use of cookies through your browser settings.",
    },
    { type: "h", text: "7. Changes to This Privacy Policy" },
    {
      type: "p",
      text: "We may update this Privacy Policy from time to time. Any changes will be posted on this page, and the \"Last Updated\" date will be revised. We encourage you to review this policy periodically to stay informed about how we are protecting your data.",
    },
  ],
};

export const refundPolicy: LegalPage = {
  title: "Refund Policy",
  description: "EazyWed refund eligibility, conditions and process.",
  blocks: [
    { type: "h", text: "Refund Policy" },
    {
      type: "p",
      text: "At EazyWed Matrimonial Haven, we are committed to providing quality matrimonial services to help you find the right match. However, we understand that expectations may vary from person to person.",
    },
    { type: "h", text: "Eligibility for Refund" },
    {
      type: "ul",
      items: [
        "Refund requests are considered only after a minimum of 3 months from the date of registration.",
        "A 30% refund of the registration fee will be processed only if the member is not satisfied with our services.",
        "The request must be made in writing via WhatsApp to our official number.",
      ],
    },
    { type: "h", text: "Conditions" },
    {
      type: "ul",
      items: [
        "The refund is applicable only on one-time registration fees, not on any premium add-ons or promotional offers.",
        "The member must have actively used the services during the 3-month period (e.g., updated profile, communicated with matches, attended consultations).",
      ],
    },
    { type: "p", text: "Refunds will not be applicable if:" },
    {
      type: "ul",
      items: [
        "The user profile was found to be false or misleading.",
        "The account was suspended due to a violation of our Terms of Use.",
        "The user failed to respond or participate in the matchmaking process.",
      ],
    },
    { type: "h", text: "Refund Process" },
    {
      type: "ul",
      items: [
        "Once approved, refunds will be processed within 10–15 working days through the same payment method used at the time of registration.",
        "Transaction or processing charges (if any) are non-refundable.",
      ],
    },
    { type: "h", text: "Company Rights" },
    {
      type: "ul",
      items: [
        "EazyWed Matrimonial Haven reserves the right to modify or discontinue the refund policy at any time.",
        "Any disputes will be subject to the jurisdiction of local courts in Mumbai, India.",
      ],
    },
  ],
};

export const termsAndConditions: LegalPage = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using EazyWed's matrimonial services.",
  blocks: [
    {
      type: "p",
      text: "Welcome to EazyWed. These Terms & Conditions (\"Terms\") govern your use of our matrimonial website and services. By registering or using our website, you agree to these Terms. Please read them carefully before proceeding.",
    },
    { type: "h", text: "1. Acceptance of Terms" },
    {
      type: "p",
      text: "By accessing or using EazyWed, you agree to be bound by these Terms, our Privacy Policy, and any additional terms applicable to specific services. If you do not agree, please do not use our website.",
    },
    { type: "h", text: "2. Eligibility" },
    { type: "sub", text: "2.1 Age Requirement:" },
    {
      type: "p",
      text: "You must be at least 18 years old to use our services. By registering, you confirm that you meet this age requirement.",
    },
    { type: "sub", text: "2.2 Marital Status:" },
    {
      type: "p",
      text: "You must be unmarried, legally divorced, or widowed to register on EazyWed. Individuals in a marital relationship or under any legal obligations preventing them from remarrying are not eligible to use our services.",
    },
    { type: "h", text: "3. User Registration" },
    { type: "sub", text: "3.1 Account Creation:" },
    {
      type: "p",
      text: "To use our services, you must create an account by providing accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
    },
    { type: "sub", text: "3.2 Profile Information:" },
    {
      type: "p",
      text: "You agree to provide truthful and accurate information in your profile. Misleading, false, or offensive content is strictly prohibited and may result in the termination of your account.",
    },
    { type: "sub", text: "3.3 Profile Verification:" },
    {
      type: "p",
      text: "EazyWed reserves the right to verify the information provided during registration and profile creation. However, we do not guarantee the accuracy, completeness, or reliability of any profile information.",
    },
    { type: "h", text: "4. Service Usage" },
    { type: "sub", text: "4.1 Personal Use Only:" },
    {
      type: "p",
      text: "Our services are intended for personal use only. Commercial use of the website or its content is prohibited.",
    },
    { type: "sub", text: "4.2 Prohibited Conduct:" },
    { type: "p", text: "You agree not to:" },
    {
      type: "ul",
      items: [
        "Use the website for any unlawful or harmful activities.",
        "Impersonate any person or entity or falsely represent your affiliation with any person or entity.",
        "Harass, abuse, or harm other users.",
        "Post or transmit content that is defamatory, obscene, or offensive.",
        "Attempt to gain unauthorized access to our website or servers.",
      ],
    },
    { type: "sub", text: "4.3 Communication:" },
    {
      type: "p",
      text: "You are solely responsible for your interactions with other users. EazyWed does not conduct background checks on users and is not responsible for the conduct of any user.",
    },
    { type: "h", text: "5. Payment and Fees" },
    { type: "sub", text: "5.1 Registration Fee:" },
    {
      type: "p",
      text: "A one-time, non-refundable registration fee is required to access our services. Please refer to our Refund Policy for more details.",
    },
    { type: "sub", text: "5.2 Payment Terms:" },
    {
      type: "p",
      text: "All payments must be made through the methods provided on our website. We reserve the right to change our fees at any time, and any changes will be posted on the website.",
    },
    { type: "h", text: "6. Content Ownership and License" },
    { type: "sub", text: "6.1 User Content:" },
    {
      type: "p",
      text: "You retain ownership of the content you post on your profile, but by doing so, you grant EazyWed a worldwide, non-exclusive, royalty-free license to use, reproduce, distribute, and display the content in connection with our services.",
    },
    { type: "sub", text: "6.2 Website Content:" },
    {
      type: "p",
      text: "All content on EazyWed, including text, graphics, logos, and software, is the property of EazyWed or its licensors and is protected by intellectual property laws. You may not use any content without our prior written permission.",
    },
    { type: "h", text: "7. Termination" },
    { type: "sub", text: "7.1 Termination by You:" },
    {
      type: "p",
      text: "You may terminate your account at any time by following the instructions on our website. No refunds will be provided upon termination.",
    },
    { type: "sub", text: "7.2 Termination by EazyWed:" },
    {
      type: "p",
      text: "We reserve the right to suspend or terminate your account without notice if you violate these Terms or engage in any behavior that we deem inappropriate or harmful.",
    },
    { type: "h", text: "8. Limitation of Liability" },
    {
      type: "p",
      text: "EazyWed is not liable for any damages arising from your use of our website or services. This includes, but is not limited to, direct, indirect, incidental, punitive, or consequential damages.",
    },
    { type: "h", text: "9. Disclaimers" },
    { type: "sub", text: "9.1 No Guarantee of Success:" },
    {
      type: "p",
      text: "While we strive to provide a platform for individuals to find suitable matches, we do not guarantee that you will find a match or that your interactions with other users will meet your expectations.",
    },
    { type: "sub", text: "9.2 Third-Party Content:" },
    {
      type: "p",
      text: "EazyWed may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of those websites.",
    },
    { type: "h", text: "10. Indemnification" },
    {
      type: "p",
      text: "You agree to indemnify and hold harmless EazyWed, its affiliates, officers, and employees from any claims, liabilities, damages, or expenses arising from your use of our services or violation of these Terms.",
    },
    { type: "h", text: "11. Governing Law" },
    {
      type: "p",
      text: "These Terms shall be governed by and construed in accordance with the laws of India and the State of Maharashtra, without regard to its conflict of law principles.",
    },
    { type: "h", text: "12. Dispute Resolution" },
    {
      type: "p",
      text: "Any disputes arising from these Terms or your use of EazyWed shall be resolved through binding arbitration in Mumbai, India, except where prohibited by law.",
    },
    { type: "h", text: "13. Changes to Terms" },
    {
      type: "p",
      text: "We may update these Terms from time to time. Any changes will be posted on this page, and your continued use of our website after such changes constitutes your acceptance of the new Terms.",
    },
  ],
};
