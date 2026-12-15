import type { BankId } from "@/lib/parse/types";
import type { BankSample } from "./types";

export const bankSamples: Record<BankId, BankSample> = {
  scb: {
    headers: ["Date", "Time", "Code", "Channel", "Debit/Credit", "Balance/Baht", "Description"],
    printed: [
      ["", "", "", "", "", "20,000.00", "BALANCE BROUGHT FORWARD"],
      ["03/11/26", "09:12", "X1", "ENET", "15,000.00", "35,000.00", "รับโอนจาก KBANK x1234"],
      ["05/11/26", "18:40", "X2", "ENET", "1,250.50", "33,749.50", "จ่ายบิล ค่าไฟฟ้า"],
    ],
    converted: [
      { date: "2026-11-03", description: "รับโอนจาก KBANK x1234", debit: null, credit: 15000, balance: 35000 },
      { date: "2026-11-05", description: "จ่ายบิล ค่าไฟฟ้า", debit: 1250.5, credit: null, balance: 33749.5 },
    ],
  },
  kbank: {
    headers: ["วันที่", "เวลา", "รายการ", "ถอนเงิน / ฝากเงิน", "ยอดคงเหลือ", "ช่องทาง", "รายละเอียด"],
    printed: [
      ["01-11-26", "", "ยอดยกมา", "", "12,000.00", "", ""],
      ["04-11-26", "12:05", "ชำระเงิน", "320.00", "11,680.00", "K PLUS", "ร้านตัวอย่าง"],
      ["06-11-26", "08:31", "รับโอนเงิน", "5,000.00", "16,680.00", "K PLUS", "จาก X5678 นาย ตัวอย่าง"],
    ],
    converted: [
      { date: "2026-11-04", description: "12:05 ชำระเงิน K PLUS ร้านตัวอย่าง", debit: 320, credit: null, balance: 11680 },
      { date: "2026-11-06", description: "08:31 รับโอนเงิน K PLUS จาก X5678 นาย ตัวอย่าง", debit: null, credit: 5000, balance: 16680 },
    ],
  },
  ktb: {
    headers: ["Date/Time", "Transaction", "Description/Cheque No.", "Withdrawal", "Deposit", "Balance", "Branch"],
    printed: [
      ["02/11/26", "Transfer out (NBSWT)", "TR to 1234567890", "2,400.00", "", "47,600.00", "123"],
      ["09/11/26", "Transfer in (BSD22)", "EXAMPLE CO LTD", "", "18,500.00", "66,100.00", "123"],
    ],
    converted: [
      { date: "2026-11-02", description: "Transfer out (NBSWT) TR to 1234567890", debit: 2400, credit: null, balance: 47600 },
      { date: "2026-11-09", description: "Transfer in (BSD22) EXAMPLE CO LTD", debit: null, credit: 18500, balance: 66100 },
    ],
  },
};
