const users = [
  {
    fullName: "Elena Rodriguez",
    email: "elena.r@editorial-clutter.ai",
    password: "Curator@123",
    jobTitle: "Senior Design Architect",
    bio: "Passionate about organizing digital ecosystems and creating minimalist workflows.",
    avatarUrl: "https://example.com/avatar/elena.jpg",
    clutterScore: 94,
    subscription: {
      plan: "Pro Plan",
      renewsOn: new Date("2026-10-12T00:00:00.000Z"),
    },
    security: {
      twoFactorEnabled: true,
      activeSessions: 3,
    },
    preferences: {
      theme: "light",
      aiPersonalizationAccepted: true,
      emailNotifications: true,
    },
    integrations: [
      { name: "Google Drive", status: "connected", lastSyncedAt: new Date() },
      { name: "Slack AI", status: "connected", lastSyncedAt: new Date() },
      { name: "Notion", status: "needs_reauth", lastSyncedAt: new Date() },
    ],
  },
];

const files = [
  {
    name: "Annual_Report_2023_v2.pdf",
    fileType: "PDF Document",
    extension: "pdf",
    folder: "Legal Documentation",
    sizeBytes: 2.4 * 1024 * 1024,
    tags: ["#tax-records", "#finance_2024"],
    summary: "Cleaned by AI and re-tagged for annual reporting.",
    aiStatus: "cleaned",
    isFavorite: false,
    isDuplicate: false,
  },
  {
    name: "Product_Concept_Mockup.png",
    fileType: "Image",
    extension: "png",
    folder: "Design Assets",
    sizeBytes: 14.8 * 1024 * 1024,
    tags: ["#ProductDesign", "#Roadmap"],
    summary: "High resolution design asset used in the current roadmap deck.",
    aiStatus: "organized",
    isFavorite: true,
    isDuplicate: false,
  },
  {
    name: "Budget_Forecast_Q1.xlsx",
    fileType: "Spreadsheet",
    extension: "xlsx",
    folder: "Invoice Archive",
    sizeBytes: 842 * 1024,
    tags: ["#Finance", "#Q4Revenue"],
    summary: "AI detected multiple versions of this financial sheet.",
    aiStatus: "duplicates_found",
    isFavorite: false,
    isDuplicate: true,
  },
  {
    name: "Strategy_Keynote_vfinal.pptx",
    fileType: "Presentation",
    extension: "pptx",
    folder: "Client Presentation",
    sizeBytes: 32.1 * 1024 * 1024,
    tags: ["#Strategy", "#Leadership"],
    summary: "Optimized for size and indexed for keynote search.",
    aiStatus: "optimized",
    isFavorite: false,
    isDuplicate: false,
  },
  {
    name: "Invoice_Archive_2023.pdf",
    fileType: "PDF Document",
    extension: "pdf",
    folder: "Invoice Archive",
    sizeBytes: 7.5 * 1024 * 1024,
    tags: ["#Invoices", "#Finance"],
    summary: "Processing invoice archive for duplicate detection.",
    aiStatus: "processing",
    uploadStatus: "processing",
    isFavorite: false,
    isDuplicate: false,
  },
];

const notifications = [
  {
    type: "action",
    title: "Digital De-cluttering Complete",
    message: 'Lumina AI archived temporary files from your "Work" directory and saved 1.2 GB.',
    ctaLabel: "View Log",
  },
  {
    type: "warning",
    title: "Storage Capacity Warning",
    message: "Your main cloud integration is nearing capacity. Clean old project folders to free space.",
    ctaLabel: "Review Storage",
  },
  {
    type: "system",
    title: "Index Updated",
    message: "System re-indexed your cloud storage successfully.",
    ctaLabel: "Open Activity",
  },
];

module.exports = {
  users,
  files,
  notifications,
};
