/**
 * The whole edition is edited here.
 *
 * Before this goes to a recruiter, replace:
 * - stats "Production releases" value ("X") with your count
 * - theBRIDGE role, Mail Scanner copy, and the RAG story if the draft is wider than your part
 * - the CV at public/Sayuru-J-Silva-CV.pdf
 *
 * Role lines for theBRIDGE, Mail Scanner, and the RAG project are drafted from
 * the scope described for this page. Tighten them to the work you personally did.
 */

export type StoryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Story = {
  id: string;
  name: string;
  kicker: string;
  headline: string;
  deck: string;
  image?: StoryImage;
  story: string[];
  role: string[];
  tags: string[];
  href?: string;
  embed?: string;
  internalLabel?: string;
};

export type Stat = {
  value: string;
  unit?: string;
  label: string;
};

export type SkillColumn = {
  title: string;
  items: string[];
};

export type ArchBox = {
  numeral: string;
  title: string;
  detail?: string;
};

export type Caption = {
  numeral: string;
  text: string;
};

export const ui = {
  skip: "Skip to the lead story",
  navLabel: "Edition",
  themeLight: "Light",
  themeDark: "Dark",
  themeToDark: "Light theme on. Switch to dark.",
  themeToLight: "Dark theme on. Switch to light.",
  roleLabel: "My role",
  readMore: "Read more",
  newTab: "(opens in a new tab)",
  certificationsHeading: "Certifications",
  tickerLabel: "Front page ticker",
  diagramLabel: "How the multi-tenant Microsoft 365 SaaS is wired",
  storyTabs: "Projects",
  splitLabel: "How OneGovern is split across its services",
  footerNote: "Set in Caslon, Playfair & Oswald",
  copyrightName: "Sayuru J. Silva",
} as const;

export const edition = {
  name: "The Sayuru Silva Times",
  person: "Sayuru J. Silva",
  role: "Senior Software Engineer · Team Lead",
  capabilities: [".NET", "React", "TypeScript", "Azure", "Microsoft 365", "Applied AI"],
  pitch:
    "He builds and leads multi-tenant Microsoft 365 SaaS on C# and .NET, React and Azure. The work covers governance, libraries past a million items, and AI that keeps the caller's permissions.",
  volume: 1,
  issue: 1,
  metaLeft: "Vol. 1 · No. 1",
  metaRight: "Colombo",
  kicker: "The lead",
  headline:
    "Intern to Team Lead in 2.5 Years: The Engineer Building Enterprise Microsoft 365 SaaS",
  byline: "By Sayuru J. Silva — Team Lead, FlexiMal (Sydney, remote)",
  lead: [
    "Sayuru J. Silva builds Microsoft 365 software for tenants that have outgrown a plain document library. At FlexiMal, working remotely for the Sydney office, he leads SaaS that lives inside Outlook, Teams and SharePoint. The stack is C# and .NET on Azure, React and TypeScript in the browser, and Azure DevOps on the release path.",
    "He joined as an intern and was leading a team two and a half years later. Eight engineers took OneGovern to MVP under that lead. He has also been applying retrieval-augmented generation, vector databases, large language models and the Model Context Protocol where the signed-in user's SharePoint permissions have to travel with the question. BSc (Hons) IT, SLIIT.",
  ],
  portrait: {
    src: "/images/sayuru-j-silva.png",
    alt: "Sayuru J. Silva",
    caption: "Sayuru J. Silva. Team lead, FlexiMal. Colombo.",
    width: 911,
    height: 911,
  },
} as const;

export const links = {
  email: "sayurujithsara@gmail.com",
  github: "https://github.com/sayuru-j",
  githubLabel: "github.com/sayuru-j",
  linkedin: "https://www.linkedin.com/in/sayuru-jithsara",
  linkedinLabel: "linkedin.com/in/sayuru-jithsara",
  cv: "/Sayuru-J-Silva-CV.pdf",
  cvLabel: "PDF",
} as const;

export const nav = [
  { id: "front", label: "Front Page" },
  { id: "work", label: "Work" },
  { id: "architecture", label: "Architecture" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const stats: Stat[] = [
  { value: "2.5", unit: "Yrs", label: "Intern to Team Lead" },
  { value: "8", label: "Engineers led to MVP" },
  { value: "X", label: "Production releases" },
  { value: "1M+", label: "SharePoint items handled" },
];

export const work = {
  kicker: "Microsoft 365",
  headline: "The Work",
  note: "Live sites for FlexiMal products are demos.",
  leadId: "onegovern",
  stories: [
    {
      id: "onegovern",
      name: "OneGovern",
      kicker: "MVP · Governance",
      headline: "A Lower-Cost Rival to SysKit for Microsoft 365 Governance",
      deck: "An executive score, then the stale access, guests, sharing links and ownerless sites underneath it.",
      story: [
        "OneGovern puts an executive governance score on the tenant. Under the score: stale access, guests who have gone quiet, sharing links left open (some of them anonymous), sites with nobody listed as owner, and a view of how files age.",
        "Microsoft Graph delta queries bring the changes in. Each customer is its own tenant, so one company's inventory stays out of another's.",
      ],
      role: [
        "Led an eight-person team to MVP.",
        "Took the architecture, the interface, code review, and the QA flow.",
      ],
      tags: ["React", "TypeScript", ".NET", "Microsoft Graph", "Cosmos DB", "Azure"],
      href: "https://onegovern.vercel.app/",
      embed: "https://onegovern.vercel.app/",
    },
    {
      id: "thebridge",
      name: "theBRIDGE",
      kicker: "SaaS · Microsoft 365",
      headline: "Outlook, Teams and SharePoint, Finally Working Together",
      deck: "Drag mail into SharePoint with its metadata, then let cloud rules keep working after Outlook is closed.",
      image: {
        src: "/images/thebridge.svg",
        alt: "Placeholder screen of theBRIDGE across Outlook, Teams and SharePoint",
        caption: "Outlook, Teams, and SharePoint on one filing path.",
        width: 1200,
        height: 750,
      },
      story: [
        "An email, several of them, or only the attachments can be dragged out of Outlook and filed to SharePoint with metadata. Rules run in the cloud, so the mailbox keeps being processed when Outlook is shut. Work items land in Teams.",
        "Every client has a Cosmos DB of its own. Tenant admins and platform admins run the customers from a Control Center.",
      ],
      role: [
        "Leading the build of the add-in, the cloud rules, and the Teams work items.",
        "Set the tenancy to one Cosmos DB per client, with the Control Center for tenant and platform admins.",
      ],
      tags: [
        ".NET",
        "React",
        "Outlook Add-in",
        "Teams",
        "Microsoft Graph",
        "Entra ID",
        "Cosmos DB",
        "Azure",
      ],
      href: "https://www.bridgeforoffice.com/",
    },
    {
      id: "oneclick",
      name: "OneClick",
      kicker: "In production · SharePoint",
      headline: "Breaking SharePoint's 5,000-Item Barrier",
      deck: "Libraries past a million items, searched without waiting for the SharePoint indexer.",
      image: {
        src: "/images/oneclick.svg",
        alt: "Placeholder screen of OneClick searching a large SharePoint library",
        caption: "A large library, searched without the list view threshold.",
        width: 1200,
        height: 750,
      },
      story: [
        "OneClick is in production on document libraries that hold millions of items, past SharePoint's 5,000-item list view threshold. New files show up in search without waiting for the indexer.",
        "Mail dropped in from Outlook has its metadata pulled out on the way in, and messages can be turned into PDFs. Audit records and permission reports sit with that, down to who can open a given site, library, folder, or file.",
      ],
      role: [
        "Leading the technical lifecycle and the architecture.",
        "The work spans the SPFx interface inside SharePoint and the .NET services for search, mail conversion, and permissions.",
      ],
      tags: ["SPFx", "React", "TypeScript", ".NET", "SharePoint", "Microsoft Graph"],
      href: "https://oneclickforoffice.com/",
    },
    {
      id: "mail-scanner",
      name: "Mail Scanner",
      kicker: "Nearing release",
      headline: "An Internal Mail Scanner, Close to Release",
      deck: "Sign-in through Azure AD, with the mail it keeps stored in Azure Blob Storage.",
      image: {
        src: "/images/mail-scanner.svg",
        alt: "Placeholder screen of the internal Mail Scanner",
        caption: "Internal. Sign-in, the queue, and the stored mail.",
        width: 1200,
        height: 750,
      },
      story: [
        "Mail Scanner is an internal product, still on the way to release. The app is .NET and React. People sign in with Azure AD, and the stored mail sits in Blob Storage.",
      ],
      role: ["Building the .NET service and the React client for the first release."],
      tags: [".NET", "React", "Azure AD", "Azure Blob Storage"],
      internalLabel: "Internal product",
    },
    {
      id: "rag",
      name: "RAG",
      kicker: "Personal project · AI",
      headline: "AI Answers That Respect Who Can See What",
      deck: "A personal project. The answer is drawn only from SharePoint files that account can already open.",
      image: {
        src: "/images/rag.svg",
        alt: "Placeholder screen of a permission-aware RAG query over SharePoint",
        caption: "A question, then only the files that account may open.",
        width: 1200,
        height: 750,
      },
      story: [
        "Someone asks a question over SharePoint. Retrieval-augmented generation answers it from a vector store, after Microsoft Graph has named the files that account can open. Only those chunks are placed in the prompt.",
        "The service is .NET on Azure. A document the caller could not open in SharePoint is not sent to the model.",
      ],
      role: [
        "Personal project, separate from the FlexiMal products.",
        "Designed the permission check into retrieval, and built the .NET service around Graph, the vector store, and the model.",
      ],
      tags: [".NET", "Azure", "Vector DB", "LLM", "Microsoft Graph"],
      href: "https://github.com/sayuru-j",
    },
  ] satisfies Story[],
} as const;

export const architecture = {
  kicker: "The Explainer",
  headline: "How a Multi-Tenant Microsoft 365 SaaS Is Built",
  sourcesNumeral: "1",
  sources: [
    { title: "Outlook" },
    { title: "Teams" },
    { title: "SharePoint" },
  ],
  flow: [
    { numeral: "2", title: "Entra ID sign-in" },
    { numeral: "3", title: "Microsoft Graph" },
    { numeral: "4", title: "Azure-hosted .NET APIs" },
  ] satisfies ArchBox[],
  side: {
    numeral: "5",
    title: "Admin Control Center",
    detail: "Tenant and platform admins",
  } satisfies ArchBox,
  store: {
    numeral: "6",
    title: "Cosmos DB",
    detail: "Dedicated database per tenant",
  } satisfies ArchBox,
  captions: [
    {
      numeral: "1",
      text: "The person works in Outlook, Teams, or SharePoint. Filing, review, and search happen on that surface, in an add-in or a web app.",
    },
    {
      numeral: "2",
      text: "Entra ID signs them in. From here the token carries the tenant on every call.",
    },
    {
      numeral: "3",
      text: "Microsoft Graph reads and writes mail, files, sites, and groups for that signed-in account.",
    },
    {
      numeral: "4",
      text: ".NET APIs on Azure apply the product rules: filing, governance checks, search, sync, and the jobs that keep running when the desktop app is closed.",
    },
    {
      numeral: "5",
      text: "The Admin Control Center is for tenant admins and platform admins. It sits beside the path an employee uses to file or search.",
    },
    {
      numeral: "6",
      text: "Each customer has a dedicated Cosmos DB. That tenant's application data stays in that database.",
    },
  ] satisfies Caption[],
};

export const onegovernSplit = {
  kicker: "OneGovern",
  headline: "How the Product Is Split",
  services: [
    {
      title: "React client",
      text: "Vite, TypeScript, and MSAL on Azure Static Web Apps. Entra signs the person in. The shell calls AccessCTRL and Data Sentinel.",
    },
    {
      title: "AccessCTRL",
      text: "The access API. The lanes are Mirror, Trail, Lens, Sweep, Outsider, and Exposure.",
    },
    {
      title: "Data Sentinel",
      text: "Audit events, file activity, inactivity, reports, and lifecycle policy previews. A preview does not move or delete files.",
    },
    {
      title: "Tenant Crawler",
      text: "The shared inventory. App-only Graph, a certificate from Key Vault, and drive-item delta. AccessCTRL and Data Sentinel read this. They do not crawl Graph themselves.",
    },
    {
      title: "Cosmos DB",
      text: "tenant-files, delta cursors, and user-effective-access. Lens reads the effective-access index.",
    },
  ],
};

export const skills = {
  kicker: "Classifieds",
  headline: "Skills",
  columns: [
    {
      title: "Backend",
      items: ["C#", ".NET 8/10", "ASP.NET Core", "EF Core", "SQL Server", "Clean Architecture"],
    },
    {
      title: "Frontend",
      items: ["React", "TypeScript", "SPFx", "Zustand", "Redux"],
    },
    {
      title: "Azure",
      items: [
        "App Services",
        "Static Web Apps",
        "Cosmos DB",
        "Blob Storage",
        "Key Vault",
        "Azure DevOps CI/CD",
      ],
    },
    {
      title: "Microsoft 365",
      items: ["Microsoft Graph", "Entra ID / MSAL", "SharePoint", "Outlook & Teams add-ins"],
    },
    {
      title: "AI",
      items: ["RAG", "Vector databases", "LLM integration", "MCP", "Python"],
    },
  ] satisfies SkillColumn[],
  certifications: [{ name: "AI-200", detail: "In progress" }],
};

export const contact = {
  kicker: "Letters to the Editor",
  headline: "From the Desk",
  note: "Team lead at FlexiMal, working remotely from Sri Lanka for the Sydney office. BSc (Hons) IT, SLIIT. Use the email, the CV, or the profiles.",
};

export const ticker = [
  "AI-200 in progress",
  "OneGovern MVP delivered",
  "OneClick in production",
  "theBRIDGE in market",
  "Mail Scanner nearing release",
  "1M+ SharePoint items handled",
];

export const statsHeading = "By the Numbers";
