import api from "@/lib/axios";
import { ProgramRequestType } from "@/types/programs.type";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const addProgramThunk = createAsyncThunk(
  "programs/add-program",
  async (programData: ProgramRequestType, thunkAPI) => {
    try {
      const res = await api.post("/programs/add-program", {
        name: programData.name,
        date: new Date(programData.date).toISOString(),
        status: programData.status,
        description: programData.description,
        review: programData.review,
        totalAttendance: Number(programData.totalAttendance),
      });
      return res.data; // should return program info
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err, "program thunk error");
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);
