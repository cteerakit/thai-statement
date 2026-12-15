import type { ComponentProps } from "react";
import { UploadZone } from "@/components/upload-zone";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Dictionary } from "@/i18n/types";

export function ConverterCard({
  dict,
  defaultFormat,
}: {
  dict: Dictionary;
  defaultFormat?: ComponentProps<typeof UploadZone>["defaultFormat"];
}) {
  return (
    <Card className="border-border/60 bg-card/80 shadow-lg shadow-foreground/[0.03] ring-foreground/8 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg">{dict.home.convertTitle}</CardTitle>
        <CardDescription>{dict.home.convertDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <UploadZone
          dict={dict.upload}
          previewDict={dict.preview}
          defaultFormat={defaultFormat}
        />
      </CardContent>
    </Card>
  );
}
