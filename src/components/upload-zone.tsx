"use client";

import { useCallback, useRef, useState } from "react";
import { csvBlob } from "@/lib/export/csv";
import { ParseError } from "@/lib/parse/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { PreviewDictionary, UploadDictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import type { OutputTablePreset } from "@/lib/export/output-preset";
import type { StatementRow } from "@/lib/parse/types";
import { StatementPreview } from "./statement-preview";

type BankOption = "auto" | "scb" | "kbank" | "ktb";
type FormatOption = "csv" | "xlsx";
type ColumnPresetOption = OutputTablePreset;

type ConvertMeta = {
  bank: string;
  confidence: number;
  rowCount: number;
  accountNumber?: string;
  periodStart?: string;
  periodEnd?: string;
  columnPreset?: ColumnPresetOption;
};

type UploadZoneProps = {
  dict: UploadDictionary;
  previewDict: PreviewDictionary;
  defaultFormat?: FormatOption;
};

export function UploadZone({ dict, previewDict, defaultFormat = "csv" }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const generation = useRef(0);
  const [file, setFile] = useState<File | null>(null);
  const [bank, setBank] = useState<BankOption>("auto");
  const [format, setFormat] = useState<FormatOption>(defaultFormat);
  const [columnPreset, setColumnPreset] =
    useState<ColumnPresetOption>("withdrawal_deposit");
  const [password, setPassword] = useState("");
  const [needsPassword, setNeedsPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<StatementRow[] | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [meta, setMeta] = useState<ConvertMeta | null>(null);

  const selectFile = useCallback(
    (f: File) => {
      ++generation.current;
      setFile(f);
      setError(null);
      setRows(null);
      setMeta(null);
      setWarnings([]);
      setPassword("");
      setNeedsPassword(false);
      setLoading(false);
    },
    [],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const f = e.dataTransfer.files[0];
      if (f?.type === "application/pdf" || f?.name.endsWith(".pdf")) {
        void selectFile(f);
      } else {
        setError(dict.errorPdf);
      }
    },
    [dict.errorPdf, selectFile],
  );

  const convert = async (downloadFormat?: FormatOption) => {
    if (!file) {
      setError(dict.errorChooseFile);
      return;
    }

    if (needsPassword && !password) {
      setError(dict.errorPasswordRequired);
      return;
    }

    setLoading(true);
    setError(null);

    const current = generation.current;
    try {
      let parsedRows = rows;
      if (!parsedRows) {
        const { parseBrowserStatement } = await import("@/lib/parse/browser");
        const result = await parseBrowserStatement(file, bank, password);
        if (current !== generation.current) return;
        parsedRows = result.rows;
        setRows(parsedRows);
        setWarnings(result.warnings);
        setMeta({ ...result.metadata, bank: result.detectedBank, confidence: result.confidence, rowCount: parsedRows.length });
      }
      if (downloadFormat) {
        const blob = downloadFormat === "csv"
          ? csvBlob(parsedRows, columnPreset)
          : new Blob([await (await import("@/lib/export/xlsx")).rowsToXlsxBuffer(parsedRows, columnPreset)], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
        if (current !== generation.current) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `statement.${downloadFormat}`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    } catch (cause) {
      if (current !== generation.current) return;
      if (cause instanceof ParseError && (cause.code === "PDF_PASSWORD_REQUIRED" || cause.code === "PDF_PASSWORD_INVALID")) {
        setNeedsPassword(true);
        setError(cause.code === "PDF_PASSWORD_REQUIRED" ? dict.errorPasswordRequired : dict.errorPasswordInvalid);
      } else {
        setError(cause instanceof ParseError ? cause.message : dict.errorConversion);
      }
    } finally {
      if (current === generation.current) setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div
        role="button"
        tabIndex={0}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 py-14 cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-colors"
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void selectFile(f);
          }}
        />
        <p className="text-lg font-medium">
          {file ? file.name : dict.dropzone}
        </p>
        <p className="text-sm text-muted-foreground">{dict.dropzoneHint}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="bank">{dict.bank}</Label>
          <Select
            value={bank}
            disabled={loading}
            onValueChange={(v) => { setBank(v as BankOption); setRows(null); setMeta(null); setWarnings([]); }}
            items={[
              { value: "auto", label: dict.autoDetect },
              { value: "scb", label: "SCB" },
              { value: "kbank", label: "KBank" },
              { value: "ktb", label: "KTB" },
            ]}
          >
            <SelectTrigger id="bank" className="w-full">
              <SelectValue placeholder={dict.autoDetect} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">{dict.autoDetect}</SelectItem>
              <SelectItem value="scb">SCB</SelectItem>
              <SelectItem value="kbank">KBank</SelectItem>
              <SelectItem value="ktb">KTB</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="format">{dict.downloadFormat}</Label>
          <Select
            value={format}
            onValueChange={(v) => setFormat(v as FormatOption)}
            items={[
              { value: "csv", label: dict.formatCsv },
              { value: "xlsx", label: dict.formatXlsx },
            ]}
          >
            <SelectTrigger id="format" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="csv">{dict.formatCsv}</SelectItem>
              <SelectItem value="xlsx">{dict.formatXlsx}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2 lg:col-span-1">
          <Label htmlFor="column-preset">{dict.columnPreset}</Label>
          <Select
            value={columnPreset}
            onValueChange={(v) => setColumnPreset(v as ColumnPresetOption)}
            items={[
              {
                value: "withdrawal_deposit",
                label: dict.presetWithdrawalDeposit,
              },
              { value: "signed_amount", label: dict.presetSignedAmount },
            ]}
          >
            <SelectTrigger id="column-preset" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="withdrawal_deposit">
                {dict.presetWithdrawalDeposit}
              </SelectItem>
              <SelectItem value="signed_amount">
                {dict.presetSignedAmount}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {needsPassword && (
        <div className="space-y-2">
          <Label htmlFor="pdf-password">{dict.pdfPassword}</Label>
          <input
            id="pdf-password"
            type="password"
            autoComplete="off"
            value={password}
            disabled={loading}
            onChange={(e) => { setPassword(e.target.value); setRows(null); setMeta(null); setWarnings([]); }}
            placeholder={dict.pdfPassword}
            className={cn(
              "flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors outline-none",
              "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
              "dark:bg-input/30",
            )}
          />
          <p className="text-sm text-muted-foreground">{dict.pdfPasswordHint}</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => convert()}
          disabled={loading || !file}
        >
          {loading ? dict.processing : dict.preview}
        </Button>
        <Button
          variant="secondary"
          onClick={() => convert(format)}
          disabled={loading || !file}
        >
          {dict.download} {format.toUpperCase()}
        </Button>
      </div>

      {warnings.length > 0 && (
        <Alert>
          <AlertDescription>{warnings.join(" ")}</AlertDescription>
        </Alert>
      )}

      {meta && rows && (
        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            {dict.bankLabel}:{" "}
            <span className="font-medium text-foreground uppercase">
              {meta.bank}
            </span>
            {meta.confidence < 1 && (
              <>
                {" "}
                · {dict.detectionConfidence}{" "}
                {(meta.confidence * 100).toFixed(0)}%
              </>
            )}
          </p>
          {meta.accountNumber && (
            <p>
              {dict.account}: {meta.accountNumber}
            </p>
          )}
          {(meta.periodStart || meta.periodEnd) && (
            <p>
              {dict.period}: {meta.periodStart ?? "?"} — {meta.periodEnd ?? "?"}
            </p>
          )}
          <p>
            {meta.rowCount} {dict.transactions}
          </p>
        </div>
      )}

      {rows && (
        <StatementPreview
          rows={rows}
          dict={previewDict}
          columnPreset={columnPreset}
        />
      )}
    </div>
  );
}
