import { ApiRequestDataType, ApiRequestStatus } from "@/types/api/api.types";
import { ProgramResponseType } from "@/types/programs.type";
import { createSlice } from "@reduxjs/toolkit";
import { getProgramsThunk } from "../thunks/get-programs.thunks";

interface GetProgramsState {
  programs: ProgramResponseType[] | null;
  requestResponse: ApiRequestDataType;
}

const initialState: GetProgramsState = {
  programs: [] as ProgramResponseType[],
  requestResponse: {
    status: ApiRequestStatus.IDLE,
    data: [],
  },
};

const getProgramsSlice = createSlice({
  name: "getPrograms",
  initialState,
  reducers: {
    resetGetProgramsState(state) {
      state.requestResponse.status = ApiRequestStatus.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProgramsThunk.pending, (state) => {
        state.requestResponse.status = ApiRequestStatus.PENDING;
      })
      .addCase(getProgramsThunk.fulfilled, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.FULFILLED;
        state.requestResponse.data = action.payload;
        state.programs = action.payload; 
        
  
      })
      .addCase(getProgramsThunk.rejected, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.REJECTED;
        state.requestResponse.error = action.error ?? "Something went wrong";
        console.log(state.requestResponse);
      });
  },
});

export const { resetGetProgramsState } = getProgramsSlice.actions;
export default getProgramsSlice.reducer;
