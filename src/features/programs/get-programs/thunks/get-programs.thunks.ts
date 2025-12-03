import api from "@/lib/axios";
import { GetProgramsRequestType } from "@/types/programs.type";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getProgramsThunk = createAsyncThunk(
  "programs/get-programs",
  async (data:GetProgramsRequestType, thunkAPI) => {
    try {
      const { year, month } = data;
      const res = await api.get(`/finances/get-programs/?year=${year}&month=${month}`);
      return res.data; 

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err, "programs thunk error");
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);
