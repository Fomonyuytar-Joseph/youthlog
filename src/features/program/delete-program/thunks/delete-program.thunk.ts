import api from "@/lib/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const deleteProgramThunk = createAsyncThunk(
  "programs/delete-program",
  async (id: string, thunkAPI) => {
    try {
      const res = await api.delete(`/programs/delete-program/${id}`);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err, "delete program thunk error");
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);
