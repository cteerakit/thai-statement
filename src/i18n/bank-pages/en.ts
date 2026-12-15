import type { BankPages } from "./types";

export const bankPages: BankPages = {
  scb: {
    metaTitle: "SCB Statement PDF to Excel & CSV",
    metaDescription:
      "Convert an SCB EASY statement PDF to Excel or CSV. The single Debit/Credit column is split into withdrawals and deposits. Free, no login, in your browser.",
    linkLabel: "SCB statement to Excel",
    title: "Convert an SCB statement PDF to Excel or CSV",
    subtitle:
      "Turn the PDF that Siam Commercial Bank emails you into a spreadsheet, with withdrawals and deposits in separate columns.",
    steps: [
      "Open the SCB EASY app and choose the account you need.",
      "Open the other services menu and choose to request a statement.",
      "Select the months. SCB says you can go back up to 12 months, with no fee in the app.",
      "Open the email SCB sends to your registered address and save the attached PDF.",
      "Add the PDF to the converter above and download the Excel or CSV file.",
    ],
    officialLinkLabel: "SCB's guide to requesting a statement (Thai)",
    password:
      "Check the email from SCB for the password rule. Users have reported that it is the account holder's date of birth as DDMMYYYY with the Western year, so 12 January 1987 would be 12011987. If that does not work, follow the email.",
    layout: [
      "SCB prints withdrawals and deposits in one Debit/Credit column with no plus or minus sign. The converter compares each balance with the one before it to tell them apart, and uses the X1 and X2 codes when it cannot.",
      "The balance brought forward line is used as the starting balance. It is not exported as a transaction.",
      "The time, code and channel columns are left out, so the description holds only SCB's description text.",
    ],
    faq: [
      {
        question: "Why does my SCB PDF have only one amount column?",
        answer:
          "That is how SCB lays out the statement. The file you download has separate withdrawal and deposit columns, or one signed amount column if you choose that layout.",
      },
      {
        question: "Can I convert a screenshot from SCB EASY?",
        answer:
          "No. Use the PDF that SCB sends by email. Screenshots, photos and scans have no selectable text to read.",
      },
    ],
  },
  kbank: {
    metaTitle: "KBank Statement PDF to Excel & CSV",
    metaDescription:
      "Convert a K PLUS statement PDF from Kasikornbank to Excel or CSV. Thai descriptions are kept and withdrawals and deposits are separated. Free, no login.",
    linkLabel: "KBank statement to Excel",
    title: "Convert a KBank statement PDF to Excel or CSV",
    subtitle:
      "Turn your K PLUS statement from Kasikornbank into a spreadsheet, with the Thai transaction details kept.",
    steps: [
      "Open K PLUS, go to Transactions and choose Statement.",
      "Choose the account and the statement with details, which KBank calls the Information Statement. The Official Statement leaves the details out.",
      "Select the language and months. KBank says you can go back up to 12 months.",
      "Send the request, then save the PDF from the email you receive.",
      "Add the PDF to the converter above and download the Excel or CSV file.",
    ],
    officialLinkLabel: "KBank's guide to K PLUS statements (Thai)",
    password:
      "Check the email from KBank for the password rule, as it may not be the same for every file. Users have reported that it is the account holder's date of birth with the Western year, often typed as DDMMYYYY.",
    layout: [
      "KBank prints withdrawals and deposits together in the ถอนเงิน / ฝากเงิน column. The converter compares each balance with the one before it to tell them apart.",
      "The time, transaction type, channel and details are joined into one description, so you can filter for K PLUS or a shop name in Excel.",
      "The ยอดยกมา (brought forward) line is not exported as a transaction.",
    ],
    faq: [
      {
        question: "Will Thai text display correctly in Excel?",
        answer:
          "Choose Excel (XLSX) as the download format. It stores Thai text directly, so you do not need to pick a text encoding when you open the file.",
      },
      {
        question: "Which K PLUS statement should I request?",
        answer:
          "The one with details. It includes the transaction type, channel and description, which make the spreadsheet useful for bookkeeping.",
      },
    ],
  },
  ktb: {
    metaTitle: "Krungthai (KTB) Statement PDF to Excel",
    metaDescription:
      "Convert a Krungthai NEXT statement PDF to Excel or CSV, with dates, descriptions, withdrawals, deposits and balances in columns. Free, no login needed.",
    linkLabel: "Krungthai statement to Excel",
    title: "Convert a Krungthai (KTB) statement PDF to Excel or CSV",
    subtitle:
      "Turn your Krungthai NEXT statement into a spreadsheet you can sort, filter and total.",
    steps: [
      "Open Krungthai NEXT and go to your accounts.",
      "Choose the account, open the more menu and select Statement.",
      "Check the email address shown, as the bank sends the file there.",
      "Select the months you need and send the request, then save the PDF from the email.",
      "Add the PDF to the converter above and download the Excel or CSV file.",
    ],
    officialLinkLabel: "Krungthai NEXT help (Thai)",
    password:
      "Check the email from Krungthai for the password rule. Users have reported that it is the account holder's 13-digit national ID number. If that does not work, follow the email.",
    layout: [
      "Krungthai prints withdrawals and deposits in separate columns. The converter uses each amount's position under those headings to place it correctly.",
      "The transaction type and description are joined, so a transfer keeps both its type and its destination.",
      "The branch column is left out of the exported file.",
    ],
    faq: [
      {
        question: "Is KTB the same as Krungthai?",
        answer:
          "Yes. KTB is the short name for Krungthai Bank. Choose KTB in the bank list if your statement is not detected automatically.",
      },
      {
        question: "What if an amount is in the wrong column?",
        answer:
          "Compare the balances with your original PDF first. If the layout was misread, tell us through the Feedback link at the bottom of the page, without sending your statement or account details.",
      },
    ],
  },
};
