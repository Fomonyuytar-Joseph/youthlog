import { ApiRequestDataType, ApiRequestStatus } from "@/types/api/api.types";
import { createSlice } from "@reduxjs/toolkit";
import { ProgramResponseType } from "@/types/programs.type";
import { addProgramThunk } from "../thunks/add-program.thunk";

interface AddProgramState {
  program: ProgramResponseType | null;
  requestResponse: ApiRequestDataType;
}

const initialState: AddProgramState = {
  program: {} as ProgramResponseType,
  requestResponse: {
    status: ApiRequestStatus.IDLE,
    data: [],
  },
};

const addProgramSlice = createSlice({
  name: "addProgram",
  initialState,
  reducers: {
    resetAddProgramState(state) {
      state.requestResponse.status = ApiRequestStatus.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProgramThunk.pending, (state) => {
        state.requestResponse.status = ApiRequestStatus.PENDING;
      })
      .addCase(addProgramThunk.fulfilled, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.FULFILLED;
        state.requestResponse.data = action.payload;
        state.program = action.payload;
      })
      .addCase(addProgramThunk.rejected, (state, action) => {
        state.requestResponse.status = ApiRequestStatus.REJECTED;
        state.requestResponse.error = action.error ?? "Something went wrong";
        console.log(state.requestResponse);
      });
  },
});

export const { resetAddProgramState } = addProgramSlice.actions;
export default addProgramSlice.reducer;