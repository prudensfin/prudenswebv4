import type { SiteCopy } from './types';

const en: SiteCopy = {
  lang: 'en',
  locale: 'en-GB',
  languageName: 'English',
  meta: {
    siteName: 'Prudens',
    description:
      'Prudens: accountancy and tax advice that goes beyond the tax return. Bookkeeping, annual accounts, tax returns and payroll for businesses in the Netherlands, with advice that looks ahead.',
  },
  segments: {
    services: 'services',
    sectors: 'sectors',
    knowledge: 'knowledge',
    tools: 'tools',
    about: 'about',
    digital: 'digital',
    contact: 'contact',
    privacy: 'privacy',
    terms: 'terms',
    disclaimer: 'disclaimer',
  },
  nav: {
    services: 'Services',
    sectors: 'Sectors',
    knowledge: 'Knowledge base',
    tools: 'Tools',
    about: 'About Prudens',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    mainMenu: 'Main menu',
    language: 'Language',
    home: 'Prudens, to the homepage',
  },
  cta: {
    contact: 'Get in touch',
    toKnowledge: 'Visit the knowledge base',
    allArticles: 'All articles',
    readMore: 'Read more',
    backToKnowledge: 'Back to the knowledge base',
    allServices: 'All services',
    allSectors: 'All sectors',
  },
  home: {
    eyebrow: 'Accountancy & Tax',
    intro: 'Prudens is Latin for wise, thoughtful and far-sighted.',
    insightsTitle: 'Insights',
    insightsLead: 'Current knowledge on tax, annual accounts and doing business, clearly explained.',
    expertiseTitle: 'Expertise',
    expertiseLead: 'Accountancy, tax and payroll, national and international.',
    title: 'Sound figures. Far-sighted advice.',
    lead: 'Accountancy and tax advice that goes beyond the tax return.',
    servicesEyebrow: 'Our expertise',
    servicesTitle: 'Financial and tax expertise for worry-free business.',
    servicesLead:
      'Sound financial records, reliable reporting and a well-considered tax structure are the foundation of sustainable business. We support national and international companies with their financial and tax obligations and advise on the questions that arise from their operations and further development.',
    sectorsTitle: 'Expertise in your sector',
    sectorsLead:
      'Sector-specific knowledge is essential for careful financial and tax advice. We combine that knowledge with a clear understanding of your business.',
    slides: [
      { image: 'hero', title: 'Sound figures. Far-sighted advice.', text: 'Accountancy and tax advice that goes beyond the tax return.', link: 'Our expertise', target: 'services' },
      { image: 'digitalHero', title: 'Digital in execution. Personal in advice.', text: 'Connected systems, secure online collaboration and up-to-date insight.', link: 'About working digitally', target: 'digital' },
      { image: 'sectorShip', title: 'Doing business across borders.', text: 'Trading with the world from the Netherlands, or bringing your business to the Netherlands.', link: 'International business', target: 'internationaal' },
      { image: 'canal', title: 'Setting up a B.V. starts with the right choices.', text: 'Structure, holding company and tax position, thought through in advance.', link: 'Setting up a B.V.', target: 'oprichten' },
      { image: 'airport', title: 'International employees and highly skilled migrants.', text: 'Payroll and immigration through our sister company Dutch Expert Payroll.', link: 'About this partnership', target: 'partner' },
      { image: 'book', title: 'Knowledge that moves you forward.', text: 'Up-to-date articles on tax, VAT, annual accounts and doing business.', link: 'Visit the knowledge base', target: 'knowledge' },
    ],
    slider: { label: 'Featured', prev: 'Previous', next: 'Next', pause: 'Pause', play: 'Play', slideOf: 'Slide {n} of {t}' },
    topicsTitle: 'Topics',
    topicsLead: 'Choose a topic and read on in the knowledge base.',
    topics: {
      administratie: 'Bookkeeping set-up, record retention, working capital and reporting.',
      jaarrekening: 'Preparing, filing and consolidating accounts, and reading the figures.',
      fiscaliteit: 'Corporate income tax, personal income tax and director-shareholder matters.',
      btw: 'Domestic and international VAT, OSS and reverse charge.',
      structuren: 'Legal forms, holding structures and fiscal unity.',
      fusies: 'Valuation, due diligence and acquisition structures.',
      personeel: 'Employing staff, payroll taxes and employment terms.',
      internationaal: 'Doing business across borders and setting up in the Netherlands.',
      scheepvaart: 'Tonnage tax and tax issues in maritime shipping.',
    },
    whyTitle: 'Why Prudens',
    nameTitle: 'prudens',
    nameText:
      'Prudens is the Latin word for wise, thoughtful and far-sighted. Our name reflects how we see accountancy and tax: expertise in the present, well-considered decisions and an eye on the future.',
    knowledgeTitle: 'Knowledge base',
    knowledgeLead: 'Free knowledge for entrepreneurs, clearly explained.',
    contactEyebrow: 'Worldwide, from the Netherlands',
    contactTitle: 'What can Prudens do for your business?',
    contactLead:
      'Our clients do business from the Netherlands, with relations all over the world. We advise in Dutch, English and Turkish.',
  },
  values: [
    { title: 'Personal attention', text: 'A dedicated adviser who knows your business.' },
    { title: 'Quality', text: 'The standard of a large firm, without the distance.' },
    { title: 'Focus', text: 'Attention to your activities, your sector and your plans.' },
    { title: 'Foresight', text: 'We do not only look back at last year, but above all ahead.' },
  ],
  services: {
    title: 'Services',
    lead: 'Financial and tax expertise for worry-free business.',
    intro:
      'Sound financial records, reliable reporting and a well-considered tax structure are the foundation of sustainable business. We support national and international companies with their financial and tax obligations and advise on the questions that arise from their operations and further development.',
    includesTitle: 'What we do for you',
    relatedTitle: 'From the knowledge base',
    list: [
      {
        id: 'boekhouding',
        slug: 'bookkeeping',
        title: 'Financial accounting',
        short: 'Up-to-date, carefully organised accounts as the basis for insight, reporting and decision-making.',
        headline: 'Reliable accounts as the basis for well-considered business decisions.',
        intro:
          'Carefully organised financial accounts form the basis for financial reporting, tax compliance and business decision-making. We maintain your accounts and turn financial data into useful insight into the performance and financial position of your business.',
        includesTitle: 'Our services',
        includes: [
          'Setting up and maintaining the financial accounts',
          'Processing purchase and sales invoices and bank transactions',
          'Accounts receivable and accounts payable',
          'Processing and reconciling intercompany transactions',
          'Recording national and international transactions',
          'Periodic closings and financial reporting',
          'Monitoring balance sheet positions and reconciliations',
          'Setting up, digitising and optimising accounting processes',
          'Preparing the accounts for tax returns and annual financial statements',
        ],
        sections: [
          {
            title: 'Financial insight and management information',
            paragraphs: [
              'Financial accounts do not serve only to meet legal and tax obligations. They are also an important source of information for running a business.',
              'Periodic financial reports provide insight into revenue development, cost structure, profitability, liquidity and working capital. This information helps entrepreneurs and management assess business results and make well-considered decisions.',
            ],
          },
          {
            title: 'Digitisation and accounting processes',
            paragraphs: [
              'Efficient financial accounts require systems, processes and information flows that work well together.',
              'We set up accounting processes with attention to automation, data quality and internal control. Where possible, financial systems are connected to existing business processes, such as invoicing systems, web shops, payment platforms and banking environments.',
              'This reduces manual work and makes financial information more accessible.',
            ],
          },
          {
            title: 'Accounts for international businesses',
            paragraphs: [
              'Companies that operate internationally face additional accounting and tax questions, such as transactions in foreign currencies, cross-border flows of goods and services, intercompany relationships and foreign VAT obligations.',
              'When setting up and maintaining the accounts, we take these international aspects into account, together with the corporate structure and the information needs of management and any foreign group companies.',
            ],
          },
        ],
        contactTitle: 'Your financial accounts',
        contactText: 'For questions about setting up, outsourcing or optimising your financial accounts, please contact us directly.',
      },
      {
        id: 'accountancy',
        slug: 'accountancy',
        title: 'Annual accounts and reporting',
        short: 'Annual accounts, consolidated financial statements and financial reports in Dutch and English.',
        pageTitle: 'Annual accounts and financial reporting',
        headline: 'Financial reporting as a foundation for insight and decision-making.',
        intro:
          'Annual accounts show the financial position, performance and development of a business. They are not only the basis for financial and tax accountability, but also a source of information for shareholders, directors, financiers and other stakeholders. We prepare the financial reporting of Dutch and international companies, taking into account the corporate structure, the applicable reporting standards and the information needs of the parties involved.',
        includesTitle: 'Our services',
        includes: [
          'Preparation of company-only annual accounts',
          'Preparation of consolidated annual accounts',
          'Annual accounts in Dutch and English',
          'Financial reporting for holding companies and group entities',
          'Reconciliation of intercompany balances and transactions',
          'Review of balance sheet positions and valuation principles',
          'Filing of annual accounts with the Dutch Chamber of Commerce',
          'Interim financial reports',
          'Financial analyses, budgets and forecasts',
          'Financial reports in support of financing applications',
        ],
        sections: [
          {
            title: 'Annual accounts and financial accountability',
            paragraphs: [
              'Annual accounts should give a clear picture of a company’s equity, results and financial position.',
              'When preparing the annual accounts, we pay attention to the coherence between the financial administration, valuation principles, reporting requirements and tax positions, taking into account the nature, size and structure of the business.',
              'We approach the annual accounts not only from the perspective of accountability, but also in terms of their significance for future financial and business decisions.',
            ],
          },
          {
            title: 'Consolidation and group structures',
            paragraphs: [
              'Businesses made up of several companies require a coherent approach to financial reporting.',
              'We prepare both company-only and consolidated annual accounts for groups. Among other things, we deal with participating interests, intercompany current accounts, intercompany transactions, consolidation eliminations and the treatment of results.',
              'Consolidated annual accounts provide insight into the financial position and performance of the group as a whole.',
            ],
          },
          {
            title: 'International financial reporting',
            paragraphs: [
              'Internationally operating companies often face differing reporting obligations and the information needs of foreign shareholders, group companies and financiers.',
              'We prepare annual accounts and financial reports in Dutch and English, aligned with the applicable reporting requirements and the international corporate structure.',
              'Where necessary, we coordinate the financial reporting with foreign finance departments, advisers and auditors.',
            ],
          },
          {
            title: 'Financial analysis and business insight',
            paragraphs: [
              'The value of financial reporting goes beyond recording historical results. Analysing the figures reveals developments and supports management in future decision-making.',
              'Among other things, we look at:',
            ],
            list: [
              'Profitability and earnings development',
              'Solvency and capital structure',
              'Liquidity and cash flows',
              'Working capital and financing needs',
              'Cost structure and operational performance',
              'Budgets and financial forecasts',
            ],
            after: [
              'These insights form a basis for financial, tax and strategic advice.',
            ],
          },
          {
            title: 'Digital in execution. Personal in advice.',
            paragraphs: [
              'The annual accounts process is set up digitally. Documents, financial data, reports and annual accounts are exchanged online.',
              'Personal consultation focuses on substance: the financial results, relevant developments within your business and the decisions ahead of you.',
            ],
          },
        ],
        contactTitle: 'Your financial reporting',
        contactText: 'For questions about annual accounts, consolidation, financial reports or other reporting matters, please contact us directly.',
      },
      {
        id: 'belastingen',
        slug: 'tax',
        title: 'Tax',
        short: 'Tax returns, tax advice and guidance on national and international tax matters.',
        headline: 'Tax expertise for well-considered business decisions.',
        intro:
          'Tax is inextricably linked to the structure, operations and development of a business. Financial and strategic decisions have tax consequences, both in the short and the long term. We advise Dutch and international companies on a wide range of tax matters, with attention to the applicable legislation, tax opportunities and the management of tax risks.',
        includesTitle: 'Our services',
        includes: [
          'Corporate income tax returns',
          'Personal income tax returns',
          'VAT returns',
          'Dividend withholding tax returns',
          'Supplementary VAT returns',
          'EC Sales Lists (ICP returns)',
          'International VAT, OSS and IOSS',
          'Tax advice on corporate structures',
          'Fiscal unities for corporate income tax and VAT',
          'Tax matters relating to participations and holding companies',
          'Customary salary rules and tax advice for director-major shareholders',
          'International tax matters and tax treaties',
          'Tax regimes for international shipping',
          'Objection procedures and correspondence with the Dutch Tax Administration',
          'Support during tax audits and information requests',
        ],
        sections: [
          {
            title: 'Tax returns and obligations',
            paragraphs: [
              'Preparing tax returns requires insight into the financial administration, the corporate structure and the applicable tax legislation.',
              'We approach tax returns in conjunction with the financial reporting and business activities of the company, assessing relevant tax facilities, deductions, exemptions and other points of attention.',
              'This coherence contributes to careful tax accountability and the timely identification of tax risks.',
            ],
          },
          {
            title: 'Tax advice and corporate structures',
            paragraphs: [
              'The tax consequences of business decisions depend in part on the legal and financial structure within which the activities are carried out.',
              'Among other things, we advise on setting up and restructuring businesses, holding structures, participations, intra-group financing and dividend distributions.',
              'Our advice takes into account both the immediate tax consequences and the implications for the future development, financing and continuity of the business.',
            ],
          },
          {
            title: 'International tax',
            featured: true,
            image: 'airport',
            paragraphs: [
              'Cross-border business activities often give rise to tax obligations in several jurisdictions. The interplay between national tax law, European legislation and international tax treaties calls for careful assessment.',
              'Within our services, we cover matters such as:',
            ],
            list: [
              'Tax residence of companies',
              'International corporate structures',
              'Permanent establishments',
              'Avoidance of double taxation',
              'Cross-border dividend and interest payments',
              'Tax aspects of intercompany transactions',
              'Tax obligations of foreign companies in the Netherlands',
            ],
            after: [
              'Where necessary, we coordinate with foreign tax and legal advisers.',
            ],
          },
          {
            title: 'VAT and international trade',
            featured: true,
            image: 'sectorWarehouse',
            paragraphs: [
              'Applying VAT to international trade requires a sound assessment of flows of goods, services, places of establishment and the position of the parties involved.',
              'We support companies with domestic and cross-border VAT matters, including:',
            ],
            list: [
              'Intra-Community supplies and acquisitions',
              'Import and export of goods',
              'Reverse-charge mechanisms',
              'International services',
              'Foreign VAT obligations',
              'VAT registrations',
              'Article 23 import VAT deferment licences',
              'Distance sales and e-commerce',
              'OSS and IOSS schemes',
              'VAT corrections and refunds',
            ],
            after: [
              'Our advice covers both the tax qualification of transactions and their administrative processing and supporting documentation.',
            ],
          },
          {
            title: 'Tax in the shipping sector',
            featured: true,
            image: 'sectorShip',
            paragraphs: [
              'International shipping has specific tax regimes and issues related to the international nature of the sector.',
              'We support companies in the maritime sector with tax matters concerning the operation of seagoing vessels, international services and the application of sector-specific tax regimes.',
              'Among other things, we cover the tonnage tax regime, the application of the VAT zero rate to qualifying transactions and the tax treatment of international shipping activities.',
            ],
          },
          {
            title: 'Dealing with the tax authorities and objection procedures',
            paragraphs: [
              'Tax matters may require further consultation with the Dutch Tax Administration. This may concern tax returns, assessments imposed, information requests or the tax qualification of certain transactions.',
              'We guide companies through these procedures, assess tax positions and, where necessary, handle the substantive correspondence and the filing of notices of objection.',
              'A careful substantiation of facts, circumstances and tax positions is central to this.',
            ],
          },
          {
            title: 'Forward-looking tax advice',
            paragraphs: [
              'Tax advice does not begin with filing a return, but with assessing the decisions that precede it.',
              'By assessing tax developments in conjunction with the financial position and business strategy, the consequences of investments, financing, restructurings and other business decisions can be made clear in good time.',
              'Our advice is aimed at well-considered decision-making within the framework of the applicable laws and regulations.',
            ],
          },
          {
            title: 'Digital in execution. Personal in advice.',
            paragraphs: [
              'Our tax services are set up digitally. Documents, tax returns and relevant tax information are exchanged online.',
              'Personal consultation focuses on the substantive tax issues, the structure of your business and the decisions ahead of you.',
            ],
          },
        ],
        contactTitle: 'Your tax matters',
        contactText: 'For national and international tax matters, corporate structures or dealings with the Dutch Tax Administration, please contact us directly.',
      },
      {
        id: 'salarisadministratie',
        slug: 'payroll',
        title: 'Payroll',
        short: 'Payroll processing, payroll taxes and support with employer obligations.',
        pageTitle: 'Payroll and wage taxes',
        headline: 'Careful payroll processing and insight into your employer obligations.',
        intro:
          'Payroll involves more than processing salaries each period. Employers face tax, social security and administrative obligations that are constantly evolving. We handle your payroll in conjunction with your financial administration and tax position, paying attention to the applicable legislation, personnel costs and the financial and tax aspects of being an employer.',
        includesTitle: 'Our services',
        includes: [
          'Registration as an employer with the Dutch Tax Administration',
          'Setting up and running the payroll administration',
          'Periodic salary calculations and payslips',
          'Payroll tax returns',
          'Annual salary statements and payroll overviews',
          'Processing of staff changes',
          'Payroll journal entries and reconciliation with the financial administration',
          'Processing of pension contributions and social security',
          'Work-related costs scheme (WKR)',
          'Tax treatment of allowances and benefits in kind',
          'Customary salary rules for director-major shareholders',
          'Calculation and analysis of employer costs',
          'Payroll tax advice',
          'Payroll for international employees and expats',
          'Support with applying for and applying the expat scheme (30% ruling)',
          'Correspondence with the Dutch Tax Administration on payroll taxes',
        ],
        sections: [
          {
            title: 'Payroll and financial reporting',
            paragraphs: [
              'For many companies, personnel costs are a major part of the overall cost structure. A sound link between the payroll and the financial administration is therefore essential.',
              'We pay attention to the processing of salaries, employer costs, pension obligations, holiday pay and other personnel-related costs.',
              'This coherence contributes to reliable financial reporting and gives management insight into the development of personnel costs.',
            ],
          },
          {
            title: 'Payroll taxes and tax advice',
            paragraphs: [
              'The tax treatment of employee remuneration requires knowledge of the rules on wage tax, social security, allowances and benefits in kind.',
              'Among other things, we advise employers on the work-related costs scheme, tax exemptions, customary salary, expense allowances and the tax aspects of employment conditions.',
              'When operations, staff structure or tax rules change, we assess the possible consequences for the payroll and employer costs.',
            ],
          },
          {
            title: 'International employees and expats',
            featured: true,
            image: 'airport',
            paragraphs: [
              'Recruiting and deploying staff internationally brings additional tax and administrative questions.',
              'We support Dutch and international companies with the payroll of foreign employees, the tax treatment of international employment relationships and the application of relevant tax schemes.',
              'Among other things, we look at:',
            ],
            list: [
              'The expat scheme (30% ruling)',
              'Wage tax and social security for cross-border work',
              'Salary calculations for international employees',
              'Gross-to-net calculations and employer costs',
              'Tax aspects of international employment conditions',
              'Administrative obligations of foreign employers in the Netherlands',
            ],
          },
          {
            title: 'Additional services for international employers',
            paragraphs: [
              'International companies establishing themselves in the Netherlands or bringing in staff from abroad often need support with employment, international labour mobility and immigration procedures in addition to payroll.',
              'Additional specialist services are available within our group for this purpose. These include payrolling, the employment of highly skilled migrants and support with applications for work and residence permits.',
              'These services are provided by our sister company Dutch Expert Payroll B.V., a recognised sponsor with the Dutch Immigration and Naturalisation Service (IND).',
              'Financial, tax and personnel-related work is coordinated between us where needed.',
            ],
          },
          {
            title: 'Digital in execution. Personal in advice.',
            paragraphs: [
              'Our payroll services are fully digital. Staff changes, payslips, annual statements and other payroll documents are processed and made available online.',
              'Personal consultation focuses on substantive questions, tax developments and the financial aspects of being an employer.',
            ],
          },
        ],
        contactTitle: 'Your payroll and payroll tax matters',
        contactText: 'For questions about payroll, payroll taxes, international employees or the financial and tax aspects of being an employer, please contact us directly.',
      },
      {
        id: 'oprichten',
        slug: 'incorporation-mergers-acquisitions',
        title: 'B.V. Incorporation, Mergers & Acquisitions',
        short: 'Advice and guidance on incorporating companies, mergers, acquisitions and restructurings.',
        headline: 'From incorporation to acquisition: well-considered decisions at every stage of your business.',
        intro:
          'Incorporating, expanding, restructuring or acquiring a business raises important financial, tax and legal questions. The choices made determine the future development, capital structure and continuity of the business. We advise entrepreneurs, shareholders and companies on these matters and handle the entire process from preparation to completion, combining financial and tax expertise with the coordination of the necessary legal and notarial work.',
        includesTitle: 'Our services',
        includes: [
          'Advice on legal forms and corporate structures',
          'Incorporation of B.V.s, holding companies and operating companies',
          'Incorporation of subsidiaries and registration of branches',
          'Dutch and international corporate structures',
          'Mergers and acquisitions',
          'Business transfers and succession',
          'Financial and tax due diligence',
          'Business valuations',
          'Share deals and asset deals',
          'Assessment of acquisition and financing structures',
          'Legal and tax restructurings',
          'Conversion of businesses into another legal form',
          'Changes in shareholder relationships',
          'Establishment of foreign companies in the Netherlands',
          'Coordination of legal and notarial work',
          'Tax registrations and setting up the administration',
        ],
        pillarsTitle: 'Four areas',
        pillars: [
          { title: 'Incorporation', text: 'From choosing a legal form to incorporation and set-up.', target: 'oprichting' },
          { title: 'Corporate structures', text: 'Holding companies, participations and restructurings.', target: 'structuren' },
          { title: 'Mergers & Acquisitions', text: 'Valuation, due diligence and transaction structuring.', target: 'fusies-overnames' },
          { title: 'International establishment', text: 'Establishing and setting up companies in the Netherlands.', target: 'vestiging' },
        ],
        sections: [
          {
            title: 'Legal form and corporate structure',
            paragraphs: [
              'Choosing a legal form calls for a broader assessment than the tax consequences alone. Liability, asset protection, financing, ownership, profit appropriation and future growth also play an important role.',
              'We assess which corporate structure fits the activities, financial position and objectives of the business, taking into account future developments such as new shareholders, international expansion, investments and a possible sale of the business.',
              'A carefully chosen corporate structure is the foundation for further development.',
            ],
          },
          {
            title: 'Incorporating a business',
            anchor: 'oprichting',
            featured: true,
            image: 'meetingRoom',
            paragraphs: [
              'Incorporating a business involves more than registering with the Chamber of Commerce or executing a notarial deed.',
              'We handle the entire incorporation process, from choosing the legal form and corporate structure to the necessary registrations and setting up the financial and tax administration.',
              'Our work includes:',
            ],
            list: [
              'Assessment of the desired corporate structure',
              'Structuring shareholder relationships',
              'Drafting the objects clause of the articles of association',
              'Collecting and preparing the required documentation',
              'Coordinating the notarial incorporation',
              'Tax notifications and registrations',
              'Setting up the financial administration',
              'Advice on financial and tax obligations after incorporation',
            ],
            after: [
              'The notarial work is carried out by a civil-law notary. Prudens handles the preparation, coordination and alignment of the entire process.',
              'The entrepreneur therefore has a single point of contact from the very beginning.',
            ],
          },
          {
            title: 'Holding companies and group structures',
            anchor: 'structuren',
            featured: true,
            image: 'towers',
            paragraphs: [
              'The design of a group structure affects the allocation of business risks, financing, asset protection and the tax position.',
              'We advise on setting up and optimising holding companies, operating companies, participations and Dutch and international group structures.',
              'Among other things, we look at:',
            ],
            list: [
              'Allocation of business activities and risks',
              'Asset protection',
              'Participation exemption',
              'Fiscal unities',
              'Intra-group financing and current-account relationships',
              'Management fees',
              'Dividend distributions',
              'Future business transfers and acquisitions',
            ],
            after: [
              'For existing group structures, we assess whether the set-up still fits the activities, size and future objectives of the business.',
            ],
          },
          {
            title: 'Mergers & Acquisitions',
            anchor: 'fusies-overnames',
            featured: true,
            image: 'boardroom',
            paragraphs: [
              'Buying, selling or combining businesses is among the most far-reaching business decisions. A transaction requires not only insight into a company’s financial position, but also a careful assessment of its earning capacity, liabilities, risks and tax position.',
              'We advise both buyers and sellers on the preparation, assessment and completion of mergers, acquisitions and business transfers.',
              'Our services can cover the entire transaction process, from the initial financial and tax assessment to the completion and administrative processing of the transaction.',
            ],
          },
          {
            title: 'Financial analysis and business valuation',
            paragraphs: [
              'The value of a business is not determined solely by historical results or the size of its equity.',
              'When assessing a business, we look at matters such as:',
            ],
            list: [
              'Historical and future earnings development',
              'Normalised operating results',
              'EBITDA and operational performance',
              'Cash flows and earning capacity',
              'Working capital and financing needs',
              'Capital structure and debt position',
              'Continuity and dependencies',
              'Financial risks and future investments',
            ],
            after: [
              'This information forms an important basis for valuing the business and assessing the proposed transaction.',
            ],
          },
          {
            title: 'Financial and tax due diligence',
            paragraphs: [
              'A careful due diligence review brings relevant financial and tax risks to light before a transaction.',
              'We assess the available financial and tax information, paying attention to the reliability of the figures, the quality of earnings, balance sheet positions, liabilities and potential tax risks.',
              'The review supports the parties involved in making a well-considered decision and in further structuring the transaction.',
            ],
          },
          {
            title: 'Transaction structure and tax consequences',
            paragraphs: [
              'The way an acquisition is structured can have significant financial and tax consequences for both buyer and seller.',
              'Among other things, we advise on:',
            ],
            list: [
              'Share deals',
              'Asset deals',
              'Acquisition through a holding structure',
              'Acquisition financing',
              'Phased business transfers',
              'Share mergers and business mergers',
              'Tax consequences of goodwill',
              'Deferred purchase prices and earn-out arrangements',
              'Transfer of participations',
              'Tax aspects of the sale proceeds',
            ],
            after: [
              'Where necessary, we coordinate with civil-law notaries, legal advisers, financiers and other specialists involved.',
            ],
          },
          {
            title: 'Completion',
            paragraphs: [
              'Our involvement is not limited to the financial and tax assessment of a transaction.',
              'We also coordinate the parties involved, prepare the relevant financial and tax documentation and ensure that the agreements made are reflected in the final transaction structure.',
              'After completion, we take care of the financial and tax processing of the transaction and its integration into the new corporate structure.',
            ],
          },
          {
            title: 'Restructuring and conversion',
            paragraphs: [
              'Businesses evolve continuously. A structure that suited the business at incorporation may no longer do so later on.',
              'Growth, changed activities, new shareholders, international expansion or changes in legislation can give reason to restructure.',
              'We assess the financial and tax consequences of the proposed changes and handle the preparation and coordination of the entire restructuring process.',
              'This may involve, among other things:',
            ],
            list: [
              'Conversion of a sole proprietorship or general partnership (V.O.F.) into a B.V.',
              'Taxable and tax-neutral contribution of a business',
              'Setting up and changing holding structures',
              'Legal mergers and demergers',
              'Business mergers and share mergers',
              'Transfer of business activities',
              'Changes in ownership and shareholder relationships',
              'Restructuring of intra-group financing',
              'Dutch and international reorganisations',
            ],
            after: [
              'The financial, tax and legal aspects are assessed in conjunction with one another.',
            ],
          },
          {
            title: 'Business transfer and succession',
            paragraphs: [
              'Transferring a business to a family member, co-owner, employee or external party requires timely and careful preparation.',
              'Besides the valuation and financing of the business, the tax consequences, transfer of assets and continuity of the business activities play an important role.',
              'We advise on the preparation and structuring of business transfers and assess the applicability of tax facilities and business succession schemes.',
              'In doing so, we take into account the interests of both the transferring and the continuing party.',
            ],
          },
          {
            title: 'Establishing international companies in the Netherlands',
            anchor: 'vestiging',
            featured: true,
            image: 'rotterdam',
            paragraphs: [
              'For foreign companies wishing to establish themselves in the Netherlands, the choice of corporate structure is an important part of the process.',
              'We handle the entire process, from assessing the legal and tax structure to incorporating a Dutch company or registering a branch, including the necessary tax registrations and setting up the administration.',
              'Among other things, we look at:',
            ],
            list: [
              'The choice between a Dutch subsidiary and a branch',
              'International holding and participation structures',
              'Dutch tax obligations',
              'International tax treaties',
              'Intercompany relationships and financing',
              'VAT and employer registrations',
              'Financial reporting to foreign group companies',
            ],
            after: [
              'When companies wish to bring staff from abroad to the Netherlands, we also coordinate the additional services in the areas of international employment, payroll and work and residence procedures. These services are provided through our sister company Dutch Expert Payroll B.V.',
              'International companies can thus organise their Dutch establishment and further operations through a single point of contact.',
            ],
          },
          {
            title: 'From corporate structure to day-to-day operations',
            paragraphs: [
              'Our services do not end with the incorporation, restructuring or completion of an acquisition.',
              'The chosen corporate structure must also be applied correctly in day-to-day financial and tax operations.',
              'We ensure alignment between the corporate structure, financial administration, tax obligations and financial reporting, safeguarding continuity between the original advice, its implementation and further operations.',
            ],
          },
          {
            title: 'Digital in execution. Personal in advice.',
            paragraphs: [
              'The preparation, documentation and coordination of incorporations, restructurings and transactions take place digitally wherever possible. This also makes our services accessible to entrepreneurs and shareholders based outside the Netherlands.',
              'Personal consultation focuses on the substantive choices, financial and tax questions and the decisions that will shape the future of the business.',
            ],
          },
        ],
        contactTitle: 'Your business in development',
        contactText: 'For questions about incorporation, corporate structures, mergers, acquisitions, business transfers or establishing in the Netherlands, please contact us directly.',
      },
      {
        id: 'internationaal',
        slug: 'international-business',
        title: 'International business',
        short: 'Financial and tax guidance for international business activities and establishing in the Netherlands.',
        headline: 'The Netherlands as a foundation for your international business activities.',
        intro:
          'International business requires knowledge of differing financial, tax and legal systems. The choice of country of establishment, corporate structure and the way international activities are organised all influence the further development of a business. From the Netherlands, we support international companies with their establishment, expansion and ongoing operations. Our services cover the entire process, from financial and tax structuring to incorporating and setting up your Dutch company, organising business processes and coordinating international employment. Our knowledge and practical experience with cross-border business activities allow us to approach these matters in conjunction with one another.',
        includesTitle: 'Our services',
        includes: [
          'Establishment of foreign companies in the Netherlands',
          'Relocation and expansion of business activities to the Netherlands',
          'Incorporation of Dutch companies, subsidiaries and branches',
          'Dutch and international corporate structures',
          'International tax advice',
          'Tax treaties and avoidance of double taxation',
          'Cross-border VAT matters',
          'Financial administration and international reporting',
          'International staffing and employer matters',
          'Expat Services and immigration procedures',
          'Residence procedures for partners and children',
          'Ongoing financial and tax support',
          'Services in Dutch, English and Turkish',
        ],
        pillarsTitle: 'Six areas',
        pillars: [
          { title: 'Establishing in the Netherlands', text: 'Incorporation, relocation and set-up of foreign companies.', target: 'vestiging' },
          { title: 'International corporate structures', text: 'Financial, tax and corporate structuring.', target: 'structuren' },
          { title: 'International tax', text: 'Cross-border activities, tax treaties and tax obligations.', target: 'fiscaliteit' },
          { title: 'Financial administration and reporting', text: 'Financial accountability and international group reporting.', target: 'verslaggeving' },
          { title: 'International employment & Expat Services', text: 'Employment, immigration procedures and family members.', target: 'dutch-expert-payroll' },
          { title: 'Continuity and advice', text: 'Ongoing support for further operations in the Netherlands.', target: 'continuiteit' },
        ],
        sections: [
          {
            title: 'Establishing in the Netherlands',
            anchor: 'vestiging',
            paragraphs: [
              'Establishing a foreign company in the Netherlands requires careful preparation. Besides the choice of legal form, the corporate structure, tax position, financing and future business activities play an important role.',
              'We handle the preparation and coordination of the corporate, financial and tax set-up of your Dutch company, taking into account the existing international corporate structure and the role the Dutch company will play within it.',
              'Our services include:',
            ],
            list: [
              'Assessment of the desired establishment structure',
              'Choice between a Dutch company, subsidiary or branch',
              'Incorporation of Dutch companies in cooperation with the civil-law notary',
              'Relocation of existing business activities to the Netherlands',
              'Chamber of Commerce registration and tax notifications',
              'VAT registrations',
              'Setting up financial and administrative processes',
              'Coordination of the parties involved throughout the establishment process',
            ],
            after: [
              'We do not limit ourselves to advice, but also coordinate the necessary work, within the applicable legal and professional frameworks.',
            ],
          },
          {
            title: 'International corporate structures',
            anchor: 'structuren',
            paragraphs: [
              'Designing an international corporate structure requires insight into the relationship between business activities, ownership, financing and tax.',
              'We advise on setting up and restructuring international businesses, in which the Netherlands can serve as an operating base, trading hub or part of an international group structure.',
              'Among other things, we look at:',
            ],
            list: [
              'International holding and participation structures',
              'Dutch subsidiaries and operating companies',
              'Allocation of activities and responsibilities within the group',
              'Intercompany relationships and intra-group financing',
              'Management fees and dividend flows',
              'Tax and financial aspects of international restructurings',
              'International mergers, acquisitions and business transfers',
              'Economic presence and substance requirements',
            ],
            after: [
              'The corporate structure is assessed on the basis of the actual business activities, commercial objectives and applicable laws and regulations.',
            ],
          },
          {
            title: 'International tax',
            anchor: 'fiscaliteit',
            paragraphs: [
              'Companies active in several countries deal with different national tax systems, international tax treaties and European legislation.',
              'Careful tax planning starts with understanding the business activities, where they are carried out and the relationships between the companies involved.',
              'Within our international tax services, we cover matters such as:',
            ],
            list: [
              'Tax residence of companies',
              'International tax treaties',
              'Avoidance of double taxation',
              'Permanent establishments',
              'Cross-border flows of goods and services',
              'International VAT',
              'Import and export transactions',
              'Intra-Community supplies and acquisitions',
              'OSS and IOSS schemes',
              'Participations and dividend distributions',
              'Cross-border financing',
              'Tax aspects of intercompany transactions',
              'Dutch tax obligations of foreign companies',
            ],
            after: [
              'Where matters concern foreign legislation, we coordinate with the local advisers involved.',
            ],
          },
          {
            title: 'Financial administration and international reporting',
            anchor: 'verslaggeving',
            paragraphs: [
              'International companies need reliable financial information that meets both Dutch requirements and the information needs of foreign shareholders and group companies.',
              'We handle the financial administration, tax returns and financial reporting of Dutch establishments and internationally operating companies.',
              'Our work includes:',
            ],
            list: [
              'Fully digital financial administration',
              'Processing of international transactions',
              'Processing of foreign-currency transactions',
              'Reconciliation of intercompany balances',
              'Annual accounts in Dutch and English',
              'Company-only and consolidated annual accounts',
              'Periodic financial reports',
              'Management reports for foreign group companies',
              'Financial analyses and forecasts',
              'Coordination with foreign finance departments and auditors',
            ],
            after: [
              'Our digital way of working makes it possible to organise the Dutch financial administration and reporting regardless of where management is located.',
            ],
          },
          {
            title: 'International employment & Expat Services',
            anchor: 'dutch-expert-payroll',
            featured: true,
            image: 'airport',
            paragraphs: [
              'The international expansion of a business often involves transferring or deploying employees from abroad.',
              'In addition to financial and tax matters, companies then face Dutch employer obligations, labour mobility and immigration procedures.',
              'We coordinate these processes in conjunction with one another, so that an international company does not need to find a separate provider for each procedure.',
            ],
            subsections: [{"title": "International employment", "paragraphs": ["We support companies that wish to employ staff from abroad in the Netherlands. In advance, we assess which employment and residence options fit the position, qualifications, employment relationship and circumstances of the employee.", "Our services include:"], "list": ["Employment of international staff", "Highly skilled migrant procedures", "Assessment of applicable employment and residence schemes", "Preparation of work and residence permit applications", "Coordination of immigration procedures", "Preparation and review of relevant documentation", "Support with administrative procedures after arrival in the Netherlands"]}, {"title": "Residence procedures for partners and children", "paragraphs": ["International labour mobility concerns not only the employee, but often their family as well.", "Our services therefore also include coordinating residence procedures for accompanying partners and minor children, insofar as they meet the applicable admission requirements.", "We pay attention to the required documentation, application procedures and the alignment of the residence applications of the employee and their family members."]}, {"title": "Payroll and international employment", "paragraphs": ["For foreign companies wishing to employ staff in the Netherlands, organising the employment can be an important part of the establishment process.", "Specialist services are available within our group for payroll, international employment, salary administration and the employment of highly skilled migrants.", "This allows the financial, tax and personnel aspects of the Dutch business activities to be organised in conjunction with one another."]}, {"title": "Tax and administrative services for expats", "paragraphs": ["International employees often face specific tax and administrative obligations.", "We support companies and their employees with matters such as:"], "list": ["Payroll for international employees", "Applying for and applying the expat scheme (30% ruling)", "Gross-to-net calculations", "Calculation of employer costs", "Dutch personal income tax", "Wage tax and social security", "Tax consequences of cross-border work", "Administrative obligations of international employers"], "after": ["The specialist payroll, employer and immigration services are provided by our sister company Dutch Expert Payroll B.V., a recognised sponsor with the Dutch Immigration and Naturalisation Service (IND). Admission and residence depend on the applicable statutory requirements and the decisions of the competent authorities."]}],
          },
          {
            title: 'Continuity and advice',
            anchor: 'continuiteit',
            paragraphs: [
              'Our involvement does not end with the incorporation of a Dutch company or the completion of the establishment process.',
              'During further operations, too, we support international companies with their financial administration, tax obligations, financial reporting and business decisions.',
              'We assess developments within the business in conjunction with changes in legislation, international business activities and the further development of the group structure.',
              'The company thus has an ongoing financial and tax point of contact in the Netherlands.',
            ],
          },
          {
            title: 'One central point of contact in the Netherlands',
            paragraphs: [
              'Establishing and running an international business often requires the involvement of several disciplines.',
              'Prudens provides the financial and tax services and, where needed, coordinates the additional work with civil-law notaries, legal advisers, foreign advisers and specialised companies within our group.',
              'The entrepreneur does not need to organise these disciplines separately. The necessary work is aligned through one central point of contact, while each party involved retains its own professional responsibility.',
            ],
          },
          {
            title: 'Digital in execution. Personal in advice.',
            paragraphs: [
              'Our services are set up digitally and are therefore accessible to companies, directors and shareholders based outside the Netherlands.',
              'Documentation, financial data, reports and tax information are exchanged online. Meetings and advice can take place online or at our office in the Netherlands.',
              'Personal contact focuses on the substantive questions, the development of your business and the decisions ahead of you.',
            ],
          },
          {
            title: 'International services, without language barriers',
            paragraphs: [
              'Our services are available in Dutch, English and Turkish.',
              'We provide financial and tax communication, reports and advice in the language that suits the information needs of the entrepreneur, management and the group companies involved.',
            ],
          },
        ],
        band: {"kicker": "International labour mobility", "title": "Your business, your employees and their families.", "intro": "From establishing your business in the Netherlands to the international deployment of your employees and the residence procedures for their family members.", "items": [{"title": "Business", "text": "Establishment, structuring and tax set-up."}, {"title": "Employees", "text": "International employment and highly skilled migrant procedures."}, {"title": "Family members", "text": "Residence procedures for partners and children."}, {"title": "Operations", "text": "Payroll, financial administration and tax advice."}], "note": "Specialist employer and immigration services through Dutch Expert Payroll B.V.", "before": "dutch-expert-payroll"},
        steps: {"title": "The complete process", "items": [{"title": "Establishment decision", "text": "Financial, tax and strategic assessment."}, {"title": "Corporate structure", "text": "Setting up the Dutch company."}, {"title": "Implementation", "text": "Incorporation, tax registrations and administrative set-up."}, {"title": "International employees", "text": "Work and residence procedures."}, {"title": "Family members", "text": "Residence procedures for partners and children."}, {"title": "Day-to-day operations", "text": "Accountancy, tax and payroll."}, {"title": "Further development", "text": "Ongoing financial and tax advice."}]},
        approach: {"title": "From international ambition to Dutch operations", "steps": [{"title": "Analysis and structuring", "text": "Assessment of your international activities, establishment options and tax position."}, {"title": "Establishment and implementation", "text": "Coordination of the notarial incorporation, Chamber of Commerce registration, tax registrations and set-up of the financial administration of your Dutch company."}, {"title": "International labour mobility", "text": "Coordination of international employment and residence procedures for employees and their family members."}, {"title": "Continuity", "text": "Ongoing financial and tax services from the Netherlands."}]},
        contactTitle: 'Your business in the Netherlands',
        contactText: 'For questions about international establishment, corporate structures, international tax or employing staff from abroad, please contact us directly.',
      },
    ],
  },
  approach: {
    title: 'How we work',
    steps: [
      {
        title: 'Introduction and assessment',
        text: 'Together with you, we explore your business, its structure, your objectives and your financial and tax questions.',
      },
      {
        title: 'Set-up',
        text: 'Together we set up your accounting and processes to suit the nature and size of your business.',
      },
      {
        title: 'Delivery',
        text: 'Based on the information you provide, we process your accounts, tax returns, annual accounts and payroll in line with current rules.',
      },
      {
        title: 'Analysis and advice',
        text: 'Together we discuss the results, identify relevant developments and advise on financial, tax and strategic matters.',
      },
    ],
  },
  sectors: {
    title: 'Sectors',
    headline: 'Expertise in your industry.',
    intro:
      'Sector-specific knowledge is essential for careful financial and tax advice. We combine that knowledge with a clear understanding of your business.',
    notListed: 'Is your sector not listed? You are just as welcome.',
    challengesTitle: 'Familiar questions',
    whatWeDoTitle: 'What Prudens does',
    relatedTitle: 'Related articles',
    list: [
      {
        id: 'b2b',
        slug: 'b2b-companies',
        name: 'B2B companies',
        tile: 'Growing with business clients, in the Netherlands and beyond.',
        headline: 'Your business clients deserve your full attention. Your figures deserve ours.',
        intro: [
          'Business-to-business is our core expertise. We know the questions that companies serving business clients face, in the Netherlands and internationally: how do I structure my growth, how does VAT work with foreign clients, and what does my bank or investor expect from my annual accounts?',
        ],
        challenges: [
          'VAT on goods and services supplied to clients in other countries.',
          'A holding structure to separate risks and build up capital.',
          'Annual accounts in English for international partners.',
          'Growing with staff and a correct payroll.',
        ],
        whatWeDo:
          'Bookkeeping, annual accounts, tax returns and payroll in one package, with advice that looks ahead.',
      },
      {
        id: 'ecommerce',
        slug: 'e-commerce',
        name: 'E-commerce',
        tile: 'Selling online across Europe, with VAT properly arranged.',
        headline: 'You sell online across Europe. We make sure your VAT keeps up.',
        intro: [
          'An online shop quickly grows across borders, and so do the rules. Above €10,000 in sales to consumers in other EU countries you charge foreign VAT, stock in a fulfilment centre may require a local registration, and marketplaces have rules of their own.',
        ],
        challenges: [
          "VAT of the customer's country, through the One Stop Shop (OSS).",
          'Imports from outside the EU and the Import One Stop Shop (IOSS).',
          'Stock in other EU countries and local VAT registrations.',
          'Accounts that connect to your shop, payment providers and marketplaces.',
        ],
        whatWeDo:
          'We arrange your VAT registrations, file your OSS and IOSS returns and connect your shop to clear, well-organised accounts.',
      },
      {
        id: 'scheepvaart',
        slug: 'shipping',
        name: 'Shipping',
        tile: 'Specialist knowledge of the tonnage tax regime and international shipping.',
        headline: 'Specialist knowledge for shipowners and shipping groups.',
        intro: [
          'Shipping has its own tax rules, with the tonnage tax regime as the most important. We know the conditions, the decision points and the reporting involved, also for groups with ships and companies in several countries.',
        ],
        challenges: [
          'Opting for the tonnage tax regime and its ten-year period.',
          'A clean allocation between ship operations and other activities.',
          'Payroll tax reduction for seafarers.',
          'Consolidated annual accounts for shipping groups.',
        ],
        whatWeDo:
          'We advise on the tonnage tax regime, file the tax returns and prepare (consolidated) annual accounts, in Dutch or English.',
      },
      {
        id: 'online',
        slug: 'online-services',
        name: 'Online services',
        tile: 'Digital services for clients worldwide.',
        headline: 'Digital services, worldwide clients, clear figures.',
        intro: [
          'If you provide online services, you soon have clients in dozens of countries. Whether it is subscriptions, platforms or remote advice: VAT rules differ by type of client and by country.',
        ],
        challenges: [
          'VAT on services to business clients abroad (reverse charge).',
          'Digital services to consumers and the One Stop Shop (OSS).',
          'Recording subscription income and prepayments correctly.',
          'Income in foreign currencies and through payment platforms.',
        ],
        whatWeDo:
          'We make sure your invoicing, VAT returns and annual accounts match, in every country where you have clients.',
      },
      {
        id: 'software',
        slug: 'software-and-technology',
        name: 'Software and technology',
        tile: 'From start-up to scale-up, with an eye for innovation and investors.',
        headline: 'From first client to funding round.',
        intro: [
          'Software companies often grow fast and internationally, with investors who expect clear figures. A good structure and reliable reporting from the start make all the difference.',
        ],
        challenges: [
          'A structure that suits investors and co-shareholders.',
          'Tax incentives for innovation and development.',
          'Subscription income (SaaS) and VAT with international clients.',
          'Reports and forecasts for the bank or investors.',
        ],
        whatWeDo:
          'We take care of your accounts, tax returns and annual accounts, and think along about structure, growth and the figures investors want to see.',
      },
      {
        id: 'import-export',
        slug: 'import-and-export',
        name: 'Import and export',
        tile: 'Goods across borders, with customs and VAT under control.',
        headline: 'Goods across borders, figures under control.',
        intro: [
          'Cross-border trade requires accounts that take customs, VAT on imports and exports, and intra-community supplies into account. Small mistakes can lead to large additional assessments.',
        ],
        challenges: [
          'VAT on imports, exports and intra-community supplies.',
          'The EC Sales List (ICP return).',
          'Currency differences and international payments.',
          'Stock valuation and margins per product or market.',
        ],
        whatWeDo:
          'We record your international flows of goods correctly and file your VAT returns and EC Sales Lists.',
      },
      {
        id: 'logistiek',
        slug: 'logistics-and-transport',
        name: 'Logistics',
        tile: 'Transport, storage and fulfilment: complex rules, clear figures.',
        headline: 'Complex flows, clear figures.',
        intro: [
          'Transport, storage and fulfilment run on small margins and many staff. Insight into your costs per trip, client or location and a correct payroll are essential.',
        ],
        challenges: [
          'VAT on cross-border transport and storage.',
          'Payroll with changing rosters and allowances.',
          'Investments in vehicles or equipment.',
          'Insight into margins per client, trip or location.',
        ],
        whatWeDo:
          'We take care of bookkeeping, payroll and tax returns, and deliver the figures you need to protect your margins.',
      },
      {
        id: 'holdings',
        slug: 'holdings-and-real-estate',
        name: 'Holdings and real estate',
        tile: 'Structuring and managing capital, wisely and with foresight.',
        headline: 'Structuring and managing capital wisely.',
        intro: [
          'A holding or real estate company needs a structure that works today and still holds up on a sale, succession or new investment.',
        ],
        challenges: [
          'The participation exemption and dividend flows within the group.',
          'A fiscal unity: yes or no?',
          'Real estate in the company or privately.',
          'Consolidated accounts and reporting to co-shareholders.',
        ],
        whatWeDo:
          'We take care of accounts, annual accounts and tax returns for every company in your structure, and advise you on every important decision.',
      },
      {
        id: 'media',
        slug: 'advertising-and-media',
        name: 'Advertising and media',
        tile: 'Creative business with financial peace of mind.',
        headline: 'Creative business, with financial peace of mind.',
        intro: [
          'Agencies and media companies work with projects, freelancers and clients at home and abroad. That requires a clear view of project margins and clear agreements on who is an employee and who is not.',
        ],
        challenges: [
          'Project accounting and margins per assignment.',
          'Working with freelancers: the line with employment.',
          'VAT on services to foreign clients.',
          'Rights, licences and royalty income.',
        ],
        whatWeDo:
          'We take care of accounts, payroll and tax returns, so you can focus on the creative work.',
      },
    ],
  },
  about: {
    "title": "About Prudens",
    "headline": "Expertise, independent judgement and a vision for the future.",
    "intro": [
      "Since 2009, Prudens Financials has supported businesses with financial, tax and business-economic questions. Our services are based on professional knowledge, practical experience and a genuine interest in the business behind the figures.",
      "We believe in a personal and focused approach, centred on expertise, care and the quality of advice."
    ],
    "since": "Since 2009",
    "history": {
      "title": "Our history",
      "before": [
        "The origins of Prudens lie in the academic and professional background of its founder, Mr Kayhan.",
        "At Erasmus University Rotterdam he completed two separate master’s programmes. At the Erasmus School of Economics & Business he obtained his master’s degree in Accountancy, Audit and Assurance, earning the title Master of Science (MSc). In addition, he obtained his master’s degree in Financial Law at the Faculty of Law, earning the title Master of Laws (LLM)."
      ],
      "degreesLabel": "Academic background",
      "degrees": [
        {
          "degree": "Master of Science",
          "abbr": "MSc",
          "field": "Accountancy, Audit and Assurance",
          "faculty": "Erasmus School of Economics & Business",
          "university": "Erasmus University Rotterdam"
        },
        {
          "degree": "Master of Laws",
          "abbr": "LLM",
          "field": "Financial Law",
          "faculty": "Faculty of Law",
          "university": "Erasmus University Rotterdam"
        }
      ],
      "after": [
        "After his studies, he began his professional career at PricewaterhouseCoopers (PwC). He then gained further experience at several companies, including Unilever.",
        "The combination of economics and law, together with practical experience at internationally operating organisations, formed the basis for founding Prudens in 2009.",
        "What began as an independent financial and tax advisory practice has developed over the years into a specialised advisory firm for Dutch and international businesses.",
        "Our services have deepened further in the areas of financial reporting, tax, corporate structures, mergers and acquisitions and international business.",
        "Despite this development, the original professional conviction has remained unchanged: professional knowledge, independent judgement, personal involvement and care form the basis of our services."
      ]
    },
    "vision": {
      "title": "Our vision",
      "paragraphs": [
        "Financial services begin with understanding a business. Figures gain meaning when they are seen in relation to the activities, structure, objectives and developments of that business.",
        "We therefore approach financial and tax questions not as separate administrative obligations, but as parts of a larger business-economic whole.",
        "Our role is not only to record and account for what has happened. At least as important is making clear the consequences of future business decisions.",
        "The relationship between economic, tax and legal aspects is an important starting point in our advice. A decision that seems desirable from one perspective may be less obvious from another.",
        "We therefore value independent judgement, depth of content and a careful weighing of interests, opportunities and risks."
      ]
    },
    "name": {
      "title": "The meaning of Prudens",
      "paragraphs": [
        "Prudens is the Latin word for sensible, thoughtful and far-sighted.",
        "Our name reflects our view of accountancy and tax: expertise in the present, well-considered decision-making and an eye for the future.",
        "This meaning is a lasting principle for the way we carry out our work and advise our clients."
      ]
    },
    "personal": {
      "title": "Specialised and personal",
      "paragraphs": [
        "We have deliberately chosen a firm in which professional quality, direct communication and personal involvement are central.",
        "Our services focus on substance. We pay attention to the questions that truly matter to a business and give advice that fits its specific circumstances.",
        "A good understanding of the business and short lines of communication allow us to act purposefully, without unnecessary complexity.",
        "We value lasting professional relationships built on mutual trust, transparency and substantive cooperation.",
        "We do not see quality as a separate promise, but as a natural part of our professional responsibility."
      ]
    },
    "international": {
      "title": "Internationally oriented, based in the Netherlands",
      "paragraphs": [
        "From the Netherlands, we advise and support businesses with domestic and cross-border activities.",
        "Our many years of practical experience with international businesses have deepened our knowledge of international tax, financial reporting, group structures and the establishment of foreign companies in the Netherlands.",
        "We understand the questions international entrepreneurs face when they expand their activities to the Netherlands or operate internationally from the Netherlands.",
        "For these businesses, we provide not only financial and tax services, but also the preparation and coordination of their Dutch establishment and the further financial and tax set-up of their operations.",
        "Where additional expertise is required, we work with specialised professionals and companies within our group. This allows matters relating to international employment, labour mobility and immigration procedures to be organised in conjunction as well.",
        "Our services are available in Dutch, English and Turkish."
      ]
    },
    "digital": {
      "title": "Digital in execution. Personal in advice.",
      "paragraphs": [
        "Technological developments have fundamentally changed the way financial and tax services are delivered.",
        "Our administrative processes are fully digital. Documents, financial data, reports and tax information are processed and exchanged online. Our clients have access to their digital financial administration regardless of time and place.",
        "We use technology to make processes more efficient and to create room for substantive work.",
        "Personal contact remains essential. Not for handing in administrative documents, but for discussing your business, assessing questions and making well-considered decisions.",
        "A visit to our office is about advice, substantive consultation and, of course, a good cup of coffee."
      ]
    },
    "values": {
      "title": "What we stand for",
      "items": [
        {
          "title": "Expertise",
          "text": "Professional knowledge, practical experience and continuous professional development form the basis of our services."
        },
        {
          "title": "Care",
          "text": "We pay attention to the substance, substantiation and consequences of our work and advice."
        },
        {
          "title": "Independent judgement",
          "text": "We assess financial and tax questions on the basis of professional knowledge and an objective weighing of the relevant facts and circumstances."
        },
        {
          "title": "Focus",
          "text": "Our services concentrate on what truly matters to the business. Clear communication, short lines and efficient execution are central."
        },
        {
          "title": "Foresight",
          "text": "We consider the current financial and tax position in relation to the future development of the business."
        }
      ]
    },
    "closing": {
      "title": "Prudens Financials",
      "lines": [
        "Expert in our field.",
        "Careful in our conduct.",
        "Focused in our services."
      ],
      "since": "Since 2009."
    }
  },
  contact: {
    title: 'Contact',
    headline: 'We would be glad to hear from you.',
    lead: 'Do you have a question, or would you like to know what Prudens can do for your business? Fill in the form or contact us directly. We respond within one working day.',
    detailsTitle: 'Contact details',
    languages: 'Services in Dutch, English and Turkish.',
    remote: 'Meetings can take place online or at our office in Schiedam; administrative matters are handled entirely digitally.',
    form: {
      name: 'Name',
      company: 'Company name',
      email: 'Email address',
      phone: 'Phone number',
      optional: 'optional',
      sector: 'Sector',
      sectorPlaceholder: 'Choose your sector',
      sectorOther: 'Other sector',
      message: 'Your question',
      privacy: 'We only use your details to answer your question. Read our',
      submit: 'Send',
      sending: 'Sending…',
      success: 'Thank you. We have received your message and will respond within one working day.',
      error: 'Your message could not be sent. Please try again later, or email us directly.',
    },
  },
  knowledge: {
    title: 'Knowledge base',
    lead: 'Knowledge, insights and developments.',
    intro:
      'In-depth articles on financial reporting, tax, corporate structures and international business. We highlight relevant developments and examine questions from a financial, tax and business-economic perspective.',
    filterLabel: 'Filter by topic',
    filterAll: 'All topics',
    categories: {
      administratie: 'Financial administration',
      jaarrekening: 'Annual accounts & reporting',
      fiscaliteit: 'Tax',
      btw: 'VAT & international trade',
      structuren: 'Corporate structures',
      fusies: 'Mergers & acquisitions',
      personeel: 'Staff & payroll taxes',
      internationaal: 'International business',
      scheepvaart: 'Shipping',
    },
    published: 'Published',
    updated: 'Updated',
    author: 'Author',
    inShort: 'In short',
    categoryLabel: 'Category',
    contentUpdated: 'Last substantively updated',
    sources: 'Official sources consulted',
    toc: 'Contents',
    relatedCategories: 'Related categories',
    copyright:
      '© {jaar} Prudens Financials. All rights reserved. The content of this article may be used provided that Prudens Financials is clearly credited as the source. Reproduction without attribution is not permitted.',
    topics: 'Topics',
    checklist: 'Checklist',
    printChecklist: 'Print checklist',
    disclaimer:
      'The information in this article has been compiled with care and is valid on the date stated. It is general information and not personal advice. Please contact us about your own situation.',
    otherLanguage: 'In Dutch',
    otherLanguageNote: 'This article is in Dutch.',
    empty: 'There are no articles on this topic yet.',
    readingTime: 'min read',
  },
  footer: {
    tagline: 'Sound figures. Far-sighted advice.',
    servicesTitle: 'Services',
    knowledgeTitle: 'Knowledge base',
    contactTitle: 'Contact',
    sectorsTitle: 'Sectors',
    kvk: 'Chamber of Commerce',
    privacy: 'Privacy statement',
    terms: 'Terms and conditions',
    disclaimer: 'Disclaimer',
  },
  legal: {
    privacy: {
      title: 'Privacy statement',
      lead: 'How Prudens Financials handles your personal data.',
      body: `*Draft, to be reviewed by Prudens Financials.*

## Who we are

Prudens Financials is responsible for the processing of personal data through this website. You can find our contact details on the [contact page](/en/contact).

## What data we process

When you fill in the contact form or email us, we process the details you provide: your name, company name, email address, phone number (if provided), your sector and your question.

## What we use your data for

We use this data only to answer your question and, if you become a client, to provide our services. We do not sell your data and do not share it with third parties for marketing.

## How long we keep your data

We do not keep data from the contact form longer than needed to handle your question. Client data is subject to statutory retention periods, such as the seven-year tax retention obligation.

## Cookies and statistics

This website does not place tracking or advertising cookies. If we keep visitor statistics, we do so anonymously and without cookies. Some photos on this website are loaded from Unsplash; as with any website, Unsplash can see your IP address when doing so.

## Your rights

You have the right to access, correct or delete your data. Please contact us to do so. If you disagree with how we handle your data, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).`,
    },
    terms: {
      title: 'Terms and conditions',
      lead: 'The general terms and conditions of Prudens Financials apply to our services.',
      body: `You will receive our terms and conditions with the engagement letter. If you would like to see them in advance, please [contact us](/en/contact).`,
    },
    disclaimer: {
      title: 'Disclaimer',
      lead: 'About the information on this website.',
      body: `The information on this website, including the articles in the knowledge base, has been compiled with care by Prudens Financials and is valid on the date stated. It is general information and not personal advice. Laws, rates and rules change regularly.

Prudens Financials is not liable for any damage resulting from acting on information on this website without personal advice. Please [contact us](/en/contact) about your own situation.

All texts and the logo on this website are the property of Prudens Financials and may not be reproduced without permission.`,
    },
  },
  digital: {
    navLabel: 'Digital',
    title: 'Working digitally',
    headline: 'Digital in execution. Personal in advice.',
    intro:
      'Our services are organised digitally, without diminishing the importance of personal contact. Administrative work takes place online; personal meetings focus on your business, your questions and your future.',
    blocksTitle: 'How we work',
    blocks: [
      {
        title: 'Connected systems',
        text: 'Where possible, invoicing systems, web shops, payment platforms and bank accounts are connected directly to the financial accounts. Transactions come in automatically and are processed continuously.',
      },
      {
        title: 'Secure online collaboration',
        text: 'Documents, questions and approvals go through secure online environments. You share documents as soon as they arise, from any location.',
      },
      {
        title: 'Up-to-date insight',
        text: 'Because the accounts are updated continuously, results, liquidity and outstanding items are available at any time, not only after the quarter has ended.',
      },
      {
        title: 'Automation with control',
        text: 'Recognising and processing invoices and bank transactions is largely automated. Our attention goes to review, reconciliations and interpreting the figures.',
      },
      {
        title: 'Online or at our office',
        text: 'Administrative matters are handled online. At our office in Schiedam we discuss what calls for a personal conversation: your questions, your plans and your future. The coffee is ready.',
      },
      {
        title: 'Reachable internationally',
        text: 'Digital collaboration makes location less decisive. Entrepreneurs who are active in the Netherlands from abroad work with us in exactly the same way.',
      },
    ],
    videoTitle: 'On film',
    videoText: 'A short film about the way we work will follow soon.',
    videoPending: 'Video coming soon',
  },
  partner: {
    emphasis: true,
    eyebrow: 'In partnership with Dutch Expert Payroll',
    title: 'Integrated services for international businesses',
    text: 'International business brings not only financial and tax questions, but also employment, administrative and immigration matters. Together with our sister company Dutch Expert Payroll, we offer integrated services in payroll, international labour mobility and the employment of highly skilled migrants in the Netherlands. Each discipline is handled by its own specialists, with coordination where needed.\n\nFrom incorporating and setting up your company in the Netherlands to employing staff from abroad, the different processes are carried out in close coordination. This gives you a single point of contact for coordinating everything your activities in the Netherlands require.',
    points: [
      'Recruiting qualified staff from abroad',
      'Work and residence permit applications',
      'Family reunification for employees',
      'Payroll and employer obligations',
      'Coordinating relocation to the Netherlands',
    ],
    boxTitle: 'International recruitment and immigration',
    // Vermelding erkend referent IND wacht op bevestiging van Prudens.
    separate: 'Recruitment and immigration services are provided by our sister company Dutch Expert Payroll B.V., a recognised sponsor with the Dutch Immigration and Naturalisation Service (IND).',
    linkLabel: 'Visit Dutch Expert Payroll',
    pending: 'The Dutch Expert Payroll website is coming soon.',
    homeText: 'For payroll, international labour mobility and highly skilled migrants, we work together with our sister company Dutch Expert Payroll.',
    homeLink: 'More about international business',
    navLabel: 'Expats',
    serviceShort: 'Expat payroll and highly skilled migrants, through our sister company Dutch Expert Payroll.',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist (anymore). You may find what you need via the homepage or the knowledge base.',
    home: 'To the homepage',
  },
};

export default en;
