import { useMemo } from 'react';
import { GuestCategory, BudgetItem, FacilitatorCost } from '@/types/budget';

export const useBudgetCalculations = (
  guestCategories: GuestCategory[],
  budgetItems: BudgetItem[],
  facilitatorCosts: FacilitatorCost[]
) => {
  return useMemo(() => {
    const totalGuests = guestCategories.reduce((sum, cat) => sum + cat.guestCount, 0);
    const totalEstimated = budgetItems.reduce((sum, item) => sum + (item.estimatedCost * item.nights), 0);
    const totalActual = budgetItems.reduce((sum, item) => sum + (item.actualCost * item.nights), 0);
    const totalFacilitatorCosts = facilitatorCosts.reduce((sum, cost) => {
      const costTotal = cost.isSharedCost ? cost.cost : cost.cost * (cost.facilitatorCount || 1);
      return sum + costTotal;
    }, 0);
    const facilitatorCostPerGuest = totalGuests > 0 ? totalFacilitatorCosts / totalGuests : 0;
    const totalRevenue = guestCategories.reduce((sum, cat) => sum + (cat.guestCount * cat.retailPrice), 0);
    const totalProfit = totalRevenue - totalActual - totalFacilitatorCosts;
    const profitPerGuest = totalGuests > 0 ? totalProfit / totalGuests : 0;

    // Calculate single supplement (difference between private and shared accommodation)
    const accommodationItems = budgetItems.filter(item => item.category === "Accommodation");
    const twinShareCost = accommodationItems.find(item => item.subcategory.toLowerCase().includes('twin'))?.actualCost || 0;
    const privateCost = accommodationItems.find(item => item.subcategory.toLowerCase().includes('private'))?.actualCost || 0;
    const singleSupplement = privateCost - (twinShareCost / 2);

    // Calculate profit per guest category with both estimate and actual
    const totalEstimatedCostPerGuest = totalGuests > 0 ? (totalEstimated + totalFacilitatorCosts) / totalGuests : 0;
    const totalActualCostPerGuest = totalGuests > 0 ? (totalActual + totalFacilitatorCosts) / totalGuests : 0;
    
    const profitPerCategory = guestCategories.map(category => ({
      ...category,
      estimatedProfitPerGuest: category.retailPrice - totalEstimatedCostPerGuest,
      actualProfitPerGuest: category.retailPrice - totalActualCostPerGuest
    }));

    return {
      totalGuests,
      totalEstimated,
      totalActual,
      totalFacilitatorCosts,
      facilitatorCostPerGuest,
      totalRevenue,
      totalProfit,
      profitPerGuest,
      profitPerCategory,
      singleSupplement: singleSupplement > 0 ? singleSupplement : 0
    };
  }, [guestCategories, budgetItems, facilitatorCosts]);
};

export const getVarianceColor = (estimated: number, actual: number) => {
  if (estimated === 0 && actual === 0) return "text-muted-foreground";
  if (actual === 0 && estimated > 0) return "text-yellow-500";
  const variance = actual - estimated;
  if (variance === 0) return "text-yellow-500";
  return variance < 0 ? "text-green-500" : "text-red-500";
};

export const getActualCostColor = (estimated: number, actual: number) => {
  if (actual === 0) return "text-muted-foreground";
  if (actual === estimated) return "text-yellow-500";
  return actual > estimated ? "text-red-500" : "text-green-500";
};

export const calculateRoomCost = (item: BudgetItem, isShared: boolean = false) => {
  const totalCost = item.actualCost * item.nights;
  return isShared ? totalCost / 2 : totalCost;
};