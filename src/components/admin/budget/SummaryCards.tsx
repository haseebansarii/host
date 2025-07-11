import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SummaryCardsProps {
  totalEstimated: number;
  totalActual: number;
  facilitatorCostPerGuest: number;
  totalFacilitatorCosts: number;
}

export const SummaryCards = ({
  totalEstimated,
  totalActual,
  facilitatorCostPerGuest,
  totalFacilitatorCosts
}: SummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Total Estimated</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-blue-500">${totalEstimated.toFixed(2)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Total Actual</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-green-500">${totalActual.toFixed(2)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Budget Variance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`text-2xl font-bold ${totalActual - totalEstimated >= 0 ? 'text-red-500' : 'text-green-500'}`}>
            ${Math.abs(totalActual - totalEstimated).toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground">
            {totalEstimated > 0 ? (((totalActual - totalEstimated) / totalEstimated) * 100).toFixed(1) : 0}%
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Facilitator Cost/Guest</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-purple-500">${facilitatorCostPerGuest.toFixed(2)}</p>
          <p className="text-sm text-muted-foreground">
            Total: ${totalFacilitatorCosts.toFixed(2)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};