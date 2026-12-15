import { PRODUCT_NAME } from "@/i18n/brand";

export const dictionary = {
  meta: {
    title: `Thai Bank Statement PDF to Excel & CSV | ${PRODUCT_NAME}`,
    description:
      "Convert SCB, KBank, and Krungthai (KTB) PDF bank statements to Excel or CSV. Free, no login, and your PDF is processed in your browser.",
  },
  nav: {
    language: "Language",
    logoAlt: "Thai Statement logo",
  },
  footer: {
    processed:
      "PDFs are processed in your browser.",
    privacy: "Privacy",
    terms: "Terms",
    feedback: "Feedback",
  },
  home: {
    title: "Convert Thai bank statement PDFs to Excel or CSV",
    subtitle:
      "Upload a digital PDF statement and download clean CSV or Excel files. No account required.",
    supportedBanks: "Supported banks",
    bankLogoAlt: "{bank} logo",
    convertTitle: "Convert your statement",
    convertDescription:
      "Supports text-based PDFs up to 10 MB, including password-protected files. Scanned/image PDFs are not supported yet.",
    featurePrivateTitle: "Private by default",
    featurePrivateBody:
      "Your PDF is processed in your browser and is never stored.",
    featureColumnsTitle: "Standard columns",
    featureColumnsBody:
      "Date, description, withdrawal, deposit, balance, and reference.",
    featureBanksTitle: "Thai banks",
    featureBanksBody: "Auto-detects SCB, KBank, and KTB with manual override.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "How do I convert a Thai bank statement PDF to Excel?",
        answer:
          "Add your PDF above, choose Excel (XLSX) as the download format, and select Download. You can preview the transactions first.",
      },
      {
        question: "Which banks are supported?",
        answer:
          "Siam Commercial Bank (SCB), Kasikornbank (KBank), and Krungthai Bank (KTB). The bank is detected automatically, or you can choose it yourself.",
      },
      {
        question: "Is my bank statement uploaded to a server?",
        answer:
          "No. Your PDF is read and converted in your browser, and the file is never stored.",
      },
      {
        question: "Can I convert a password-protected statement?",
        answer:
          "Yes. Enter the PDF password when asked. It is used only to open the file and is not stored.",
      },
      {
        question: "Can I convert a scanned statement or a photo?",
        answer:
          "Not yet. The PDF must contain selectable text, like the digital statements issued by your bank.",
      },
      {
        question: "What will the Excel or CSV file contain?",
        answer:
          "Date, description, withdrawal, deposit, balance, and reference. You can also combine withdrawals and deposits into a single +/− amount column. Always check the result against your original statement.",
      },
      {
        question: "Is there a file size or page limit?",
        answer:
          "Each PDF can be up to 10 MB and 20 pages. The converter is free and needs no account.",
      },
    ],
  },
  upload: {
    dropzone: "Drop your bank statement PDF here",
    dropzoneHint: "Digital PDFs from SCB, KBank, or KTB · Max 10 MB",
    bank: "Bank",
    autoDetect: "Auto-detect",
    downloadFormat: "Download format",
    formatCsv: "CSV",
    formatXlsx: "Excel (XLSX)",
    columnPreset: "Column layout",
    presetWithdrawalDeposit: "Withdrawal & deposit columns",
    presetSignedAmount: "Single amount (+/−)",
    preview: "Preview transactions",
    processing: "Processing…",
    download: "Download",
    errorPdf: "Please upload a PDF file.",
    errorChooseFile: "Choose a PDF file first.",
    errorConversion: "Conversion failed.",
    errorNetwork: "Network error. Please try again.",
    errorPasswordRequired: "Enter the PDF password to unlock this statement.",
    errorPasswordInvalid: "Incorrect password. Please try again.",
    pdfPassword: "PDF password",
    pdfPasswordHint: "Required for password-protected statements. Not stored.",
    bankLabel: "Bank",
    detectionConfidence: "detection confidence",
    account: "Account",
    period: "Period",
    transactions: "transactions",
  },
  preview: {
    date: "Date",
    description: "Description",
    withdrawal: "Withdrawal",
    deposit: "Deposit",
    amount: "Amount",
    balance: "Balance",
    reference: "Reference",
    showingRows: "Showing first {limit} of {total} rows. Download the full file to see all transactions.",
  },
  privacy: {
    title: "Privacy Policy",
    metaDescription:
      "How Thai Statement handles your PDFs: processed in your browser, never stored, with no account required.",
    updated: "Last updated: May 2026",
    collectTitle: "What we collect",
    collectBody:
      "We process your PDF in your browser to extract transactions. We do not store the PDF file or require an account.",
    notTitle: "What we do not do",
    notSell: "We do not sell your data.",
    notAds: "We do not use your statements for advertising.",
    notScanned: "We do not support scanned PDFs in the current version.",
    limitsTitle: "Rate limits",
    limitsBody: "Conversions are rate-limited per IP to prevent abuse.",
    contactTitle: "Contact",
    contactBody:
      "For privacy questions, contact the site operator through your deployment channel (e.g. GitHub issues on this project).",
  },
  terms: {
    title: "Terms of Use",
    metaDescription:
      "Terms of use for Thai Statement, the free Thai bank PDF to CSV and Excel converter.",
    updated: "Last updated: May 2026",
    serviceTitle: "Service",
    serviceBody:
      "This tool converts digital PDF bank statements from supported Thai banks into CSV or Excel format. Results depend on PDF layout; always verify exported data against your original statement.",
    warrantyTitle: "No warranty",
    warrantyBody:
      "The service is provided as-is. We are not responsible for accounting, tax, or financial decisions based on converted files.",
    useTitle: "Acceptable use",
    useBody:
      "Do not upload statements you are not authorized to process. Do not attempt to overload or abuse the service.",
  },
} as const;
