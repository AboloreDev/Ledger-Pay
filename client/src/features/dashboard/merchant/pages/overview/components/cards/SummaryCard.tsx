import { Card, CardContent } from "../../../../../../../components/ui/card";


interface SummaryCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
}

const SummaryCard = ({
  title,
  value,
  description,
  icon,
}: SummaryCardProps) => {
  return (
    <Card className="rounded-2xl bg-slate-100">
      <CardContent className="flex items-start justify-between p-3">
        <div className="space-y-2">
          <p className="text-sm text-black font-semibold">{title}</p>

          <h3 className="text-2xl font-semibold tracking-tight">
            {value}
          </h3>

          {description && (
            <p className="text-xs text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {icon && (
          <div className="rounded-lg p-2">
            {icon}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SummaryCard;