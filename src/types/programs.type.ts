export interface UpcomingProgramsType {
    id: number;
    name:string;
    date: string;
    status: string;
} 

export type ProgramType = {
  id: string;
  name: string;
  date: Date;
  attendanceCount: string;
  status: "upcoming" | "completed" | "cancelled";
  description?:string;
  review?:string;
};


export type ProgramResponseType ={
  id: string;
  name: string;
  date: Date;
  status: "upcoming" | "completed" | "cancelled";
  description?: string;
  review?:string;
  totalAttendance?: string | number;
  createdAt: Date;
  updatedAt: Date;
}


export type ProgramRequestType = {
  name: string;
  date: string;
  status: "upcoming" | "completed" | "cancelled";
  description?: string;
  review?: string;
  totalAttendance?: string | number;
};

export type GetProgramsRequestType = {
  year: number;
  month: string;
};