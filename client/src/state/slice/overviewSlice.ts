import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DashboardPeriod } from "../types/overviewTypes";

interface OverviewState {
  selectedPeriod: DashboardPeriod;
}

const initialState: OverviewState = {
  selectedPeriod: "LAST_7_DAYS",
};

const overviewSlice = createSlice({
  name: "overview",
  initialState,
  reducers: {
    setSelectedPeriod: (
      state,
      action: PayloadAction<DashboardPeriod>
    ) => {
      state.selectedPeriod = action.payload;
    },
  },
});

export const { setSelectedPeriod } = overviewSlice.actions;

export default overviewSlice.reducer;