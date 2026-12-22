export type LegalSection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
};

export type LegalDocument = {
  meta: {
    title: string;
    description: string;
    canonical: string;
  };
  eyebrow: string;
  heading: string;
  updated: string;
  notice: string;
  intro: string;
  sections: LegalSection[];
  contact: {
    heading: string;
    body: string;
    links: { label: string; href: string; external?: boolean }[];
  };
};

const legalLinks = [
  { label: 'Contact form', href: '/contact/', external: false },
  { label: 'WhatsApp', href: 'https://wa.me/923162821983', external: true },
  {
    label: 'Advegen on LinkedIn',
    href: 'https://www.linkedin.com/company/advegen',
    external: true,
  },
];

// Legal counsel sign-off is required before removing `noindex` or publishing a registered entity address/email.
const draftNotice = '';

export const terms: LegalDocument = {
  meta: {
    title: 'Terms of Service | Advegen',
    description:
      'Read the Terms of Service governing your use of the Advegen website, discovery calls, Branding, SEO, Content services, Brandvegen and the local Brand Analyzer pilot.',
    canonical: '/terms/',
  },
  eyebrow: 'Legal',
  heading: 'Terms of Service',
  updated: 'Last updated: December 23, 2026',
  notice: draftNotice,
  intro:
    'Please read these Terms of Service carefully. They form a binding agreement between Advegen ("Advegen", "we", "us", or "our"), a creative marketing agency doing branding based in Pakistan and working remotely, and any visitor, client or representative ("you", "your") accessing our website or engaging our services.',
  sections: [
    {
      heading: '1. Acceptance of these Terms',
      paragraphs: [
        'By browsing this website, submitting an enquiry, joining a waitlist, using the Brand Analyzer pilot or signing a written project quotation, you agree to be bound by these Terms together with our Privacy Policy.',
        'If you are acting on behalf of a company or organisation, you confirm that you have the authority to bind that entity to these Terms.',
      ],
    },
    {
      heading: '2. Scope of Services',
      paragraphs: [
        'Advegen provides Branding, SEO and Content services, alongside on-demand content creation, creative work, UI/UX, graphics and video editing. We also operate the Brandvegen education programme and a browser-based Brand Analyzer pilot.',
        'Every client engagement begins with a discovery call to identify business challenges and deliverables. No fixed packages or binding pricing are created by visiting this website alone; written quotations define the exact scope, deliverables, timeline and fees for each engagement.',
      ],
    },
    {
      heading: '3. Acceptable Use',
      paragraphs: [
        'You agree not to use this website or its tools for any unlawful purpose, attempt to compromise security or authentication controls, submit malicious code, scrape site content in bulk, impersonate another person or organisation, or misuse Advegen trademarks and creative materials without written permission.',
        'We reserve the right to restrict access or decline enquiries that breach these Terms or applicable law.',
      ],
    },
    {
      heading: '4. Client Quotations, Fees and Payment',
      paragraphs: [
        'Written quotations issued after a discovery call become binding only once accepted in writing by both parties and, where specified, upon receipt of any agreed deposit.',
        'Third-party costs (such as fonts, stock licences, hosting, software subscriptions or paid media spend) are separate unless expressly included in the written quotation. Refund and cancellation terms are governed by the signed project agreement.',
      ],
    },
    {
      heading: '5. Intellectual Property Rights',
      paragraphs: [
        'You retain full ownership of all materials, briefs and brand assets you supply to Advegen ("Your Content"). By sharing Your Content during an enquiry or project, you grant us a limited licence to review and use it solely to respond to you or deliver the agreed scope.',
        'All website design, copy, code, frameworks, brand concepts not yet paid for, and proprietary tools (including the BrandAnalyzer scoring rubric and Brandvegen curriculum) remain the intellectual property of Advegen or its licensors. Final ownership of paid deliverables transfers only as set out in the signed project agreement once full payment is received.',
      ],
    },
    {
      heading: '6. Brand Analyzer Pilot',
      paragraphs: [
        'The Brand Analyzer pilot operates locally inside your browser for directional guidance only. It does not constitute formal legal, trademark or commercial advice, and it does not replace a full strategy or identity engagement.',
      ],
    },
    {
      heading: '7. Free Landing Page Waitlist',
      paragraphs: [
        'Joining the waitlist is free and does not guarantee selection. Eligibility, timing and scope for any complimentary landing page offer are confirmed directly when we respond.',
      ],
    },
    {
      heading: '8. Communications',
      paragraphs: [
        'When you submit a contact or waitlist form, or message us via WhatsApp or LinkedIn, you consent to receive replies relating to your enquiry, scheduling and agreed project work. You may ask us to stop non-essential communications at any time.',
      ],
    },
    {
      heading: '9. Third-Party Links and Services',
      paragraphs: [
        'Our website links to external platforms such as WhatsApp, LinkedIn, Instagram, TikTok, Pinterest and Behance. We do not control those platforms and are not responsible for their terms, content or privacy practices.',
      ],
    },
    {
      heading: '10. Disclaimers and Limitation of Liability',
      paragraphs: [
        'This website and the Brand Analyzer pilot are provided on an "as is" and "as available" basis without warranties of any kind. We do not guarantee specific search rankings, traffic, revenue, leads or conversion outcomes.',
        'To the fullest extent permitted by applicable law, Advegen shall not be liable for any indirect, incidental, special or consequential damages, loss of profits or data arising out of your use of this website. Total liability relating to a paid engagement is governed by the signed project agreement or, where none applies, limited to the fees actually paid in the preceding twelve months.',
      ],
    },
    {
      heading: '11. Indemnification',
      paragraphs: [
        'You agree to indemnify and hold Advegen and its team harmless from any third-party claim arising out of Your Content infringing another party\'s rights, your breach of these Terms, or your unlawful use of this website or our deliverables.',
      ],
    },
    {
      heading: '12. Termination and Survival',
      paragraphs: [
        'We may update, suspend or discontinue any part of this website at any time. Provisions relating to intellectual property, disclaimers, limitation of liability, indemnification and governing law survive termination of any engagement or website use.',
      ],
    },
    {
      heading: '13. Governing Law and Dispute Resolution',
      paragraphs: [
        'These Terms are governed by the laws of Pakistan. Before initiating any formal proceeding, both parties agree to make a good-faith effort to resolve any dispute informally in writing within thirty days.',
      ],
    },
    {
      heading: '14. Changes to these Terms',
      paragraphs: [
        'We may revise these Terms from time to time by updating this page and the "Last updated" date above. Continued use of the website after an update constitutes acceptance of the revised Terms.',
      ],
    },
  ],
  contact: {
    heading: 'Questions about these Terms',
    body: 'Reach Advegen directly through any of the channels below.',
    links: legalLinks,
  },
};

export const privacy: LegalDocument = {
  meta: {
    title: 'Privacy Policy | Advegen',
    description:
      'Understand how Advegen collects, uses and safeguards information across our website, contact form, waitlist, communications and local Brand Analyzer pilot.',
    canonical: '/privacy/',
  },
  eyebrow: 'Legal',
  heading: 'Privacy Policy',
  updated: 'Last updated: December 23, 2026',
  notice: draftNotice,
  intro:
    'This Privacy Policy explains how Advegen ("Advegen", "we", "us", or "our"), based in Pakistan and working remotely, collects, uses and safeguards information when you visit our website, submit a form, use the Brand Analyzer pilot or contact us directly.',
  sections: [
    {
      heading: '1. Definitions',
      paragraphs: [
        '"Service" refers to the Advegen website and its interactive tools. "Personal Data" means information that identifies or can reasonably identify an individual. "Data Controller" means Advegen, which determines how and why submitted Personal Data is processed.',
      ],
    },
    {
      heading: '2. Information We Collect',
      paragraphs: [
        'Contact and Waitlist Forms: When you submit an enquiry or join the waitlist, we collect the details you provide, such as your name, email address, business name, optional website or external brief link, pain points, deliverables needed and budget range.',
        'Direct Communications: When you contact us via phone, WhatsApp or LinkedIn, we receive the contact information and message content you choose to share.',
        'Technical and Hosting Data: Our hosting provider processes standard server logs (such as IP address, browser type, request path and timestamps) strictly to deliver the website securely and defend against abuse.',
        'Local Browser Storage: We store lightweight preferences (such as dormant theme preference and Brand Analyzer pilot progress) in your own browser storage (localStorage). This data stays on your device during this pilot.',
      ],
    },
    {
      heading: '3. Brand Analyzer Pilot Data',
      paragraphs: [
        'In the current pilot version, files you drop into Brand Analyzer are inspected locally inside your browser and are not uploaded to Advegen servers or third-party AI providers. No network request transmits your uploaded files.',
        'If cloud backup or optional Drive sync is introduced in a future release, this policy will be updated beforehand to explain what is transferred and how to opt in.',
      ],
    },
    {
      heading: '4. How We Use Information',
      paragraphs: [
        'We use collected information to reply to enquiries, arrange discovery calls, prepare project quotations, administer the free landing page waitlist, maintain website security, prevent spam (including rate limiting and honeypot checks) and comply with legal obligations.',
        'We do not sell, rent or trade your Personal Data to third parties for marketing purposes.',
      ],
    },
    {
      heading: '5. Third-Party Service Providers',
      paragraphs: [
        'We rely on trusted infrastructure providers to operate the website reliably, including Vercel for hosting and serverless delivery, GitHub for source code management, and external communication channels you choose to use (such as WhatsApp and LinkedIn). Those providers process data under their own privacy policies.',
      ],
    },
    {
      heading: '6. Data Retention and Security',
      paragraphs: [
        'We retain enquiry and project correspondence only as long as reasonably necessary to respond to your request, deliver agreed services, keep business records or meet legal requirements.',
        'We apply technical safeguards including HTTPS encryption, strict Content Security Policy headers, HSTS, form validation, anti-spam controls and rate limiting. No method of internet transmission is 100% secure, so we cannot guarantee absolute security.',
      ],
    },
    {
      heading: '7. International Transfers',
      paragraphs: [
        'Because Advegen operates remotely from Pakistan and hosts its website on global cloud infrastructure, information you submit may be processed in jurisdictions outside your country of residence where data protection laws may differ.',
      ],
    },
    {
      heading: '8. Your Privacy Rights',
      paragraphs: [
        'Depending on your jurisdiction (including under applicable principles of GDPR and international privacy standards), you may request access to, correction of, restriction of, portability of or deletion of the Personal Data we hold about you, and you may withdraw consent for future communications at any time.',
        'To exercise any of these rights, contact us via any channel listed below. We may verify your identity before fulfilling a request.',
      ],
    },
    {
      heading: '9. Children\'s Privacy',
      paragraphs: [
        'Our website and services are intended for businesses and individuals aged 18 or older. We do not knowingly collect Personal Data from children under 13. If you believe a child has submitted personal details, please contact us so we can remove it.',
      ],
    },
    {
      heading: '10. Changes to this Privacy Policy',
      paragraphs: [
        'We may update this Privacy Policy from time to time. Any updates take effect when posted on this page with a revised "Last updated" date.',
      ],
    },
  ],
  contact: {
    heading: 'Questions about privacy',
    body: 'Contact Advegen directly using the channels below to request access, updates or deletion of your information.',
    links: legalLinks,
  },
};
