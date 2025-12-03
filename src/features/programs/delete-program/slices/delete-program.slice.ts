import { ApiRequestDataType, ApiRequestStatus } from "@/types/api/api.types";
import { createSlice } from "@reduxjs/toolkit";
import {ProgramResponseType} from "@/types/programs.type";
import { deleteProgramThunk } from "../thunks/delete-program.thunk";

interface deleteProgramState {
  program: ProgramResponseType | null;
  requestResponse: ApiRequestDataType;
}

const initialState: deleteProgramState = {
  program: {} as ProgramResponseType,
  requestResponse: {
    status: ApiRequestStatus.IDLE,
    data: [],
  },
};

const deleteProgramSlice = createSlice({
  name: "deleteProgram",
  initialState,
  reducers: {
    resetDeleteProgramState(state) {
      state.requestResponse.status = ApiRequestStatus.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(deleteProgramThunk.pending, (state) => {
        state.requestResponse.status = ApiRequestStatus.PENDING;
      })
      .addCase(deleteProgramThunk.fulfilled, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.FULFILLED;
        state.requestResponse.data = action.payload;
        state.program = action.payload;
      })
      .addCase(deleteProgramThunk.rejected, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.REJECTED;
        state.requestResponse.error = action.error ?? "Something went wrong";
        console.log(state.requestResponse);
      });
  },
});

export const { resetDeleteProgramState } = deleteProgramSlice.actions;
export default deleteProgramSlice.reducer;
