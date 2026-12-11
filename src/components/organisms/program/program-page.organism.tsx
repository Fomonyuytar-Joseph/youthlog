"use client";
import AddButton from "@/components/atoms/add-button/add-button.atom";
import React, { useEffect, useState } from "react";
import EntityCard from "@/components/molecules/finance-card/entity-card.molecule";
import AddProgramModal from "../modals/add-modals/add-program-modal/add-program-modal.organism";
import ProgramTable from "../tables/program-table/program-table.organism";
import DeleteModal from "../modals/delete-modal/delete-modal.organism";
// import { programsDummyData } from "@/constants/data";
import { ProgramRequestType, ProgramResponseType } from "@/types/programs.type";
import EditProgramModal from "../modals/edit-modals/edit-program-modal/edit-program-modal.organism";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/use-app";
import { getProgramsThunk } from "@/features/programs/get-programs/thunks/get-programs.thunks";
import { useForm } from "@/lib/hooks/use-form";
import { addProgramThunk } from "@/features/programs/add-program/thunks/add-program.thunk";
import { ApiRequestStatus } from "@/types/api/api.types";
import { deleteProgramThunk } from "@/features/programs/delete-program/thunks/delete-program.thunk";
import { resetAddProgramState } from "@/features/programs/add-program/slices/add-program.slice";
import { toast } from "sonner";
import { resetDeleteProgramState } from "@/features/programs/delete-program/slices/delete-program.slice";



const ProgramPage = () => {
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModal, setIsDeleteModal] = useState(false);
  const [isEditModal, setIsEditModal] = useState(false);
  const [selectedProgram, setSelectedProgram] =
    useState<ProgramResponseType | null>({} as ProgramResponseType);
  const { formData, setFormData, updateForm } = useForm<ProgramRequestType>({
    name: "",
    date: "",
    status: "COMPLETED",
    description: "",
    review: "",
    totalAttendance: 0,
  });

  const { programs } = useAppSelector((state) => state.getProgramsSlice);
  const { requestResponse: addProgramResponse, program } = useAppSelector(
    (state) => state.addProgramSlice,
  );
  const { requestResponse: deleteProgramResponse } = useAppSelector(
    (state) => state.deleteProgramSlice,
  );

  const handleDelete = (program: ProgramResponseType) => {
    setSelectedProgram(program);
    console.table(program);
    console.table(selectedProgram);
    setIsDeleteModal(true);
  };

  const handleEdit = (program: ProgramResponseType) => {
    setSelectedProgram(program);
    setIsEditModal(true);
    console.table(program);
  };

  const handleDeleteProgram = (id:string)=>{
     dispatch(deleteProgramThunk(id))
  }

  const handleSave = (program: ProgramResponseType) => {
    console.table(program);
    setIsEditModal(false);
  };

  const handleAddProgram = () => {
    dispatch(addProgramThunk(formData));
  };

  useEffect(() => {
    dispatch(getProgramsThunk());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (addProgramResponse.status === ApiRequestStatus.FULFILLED) {
      setIsModalOpen(false);
      toast.success("New Youth has been added");

      setTimeout(() => {
        dispatch(resetAddProgramState());
      }, 2000);
    }

    if (addProgramResponse.status === ApiRequestStatus.REJECTED) {
      setIsModalOpen(false);
      dispatch(resetAddProgramState());
      console.log(addProgramResponse.error);
      toast.error("Failed to add new Program. Please try again.");
    }
  }, [addProgramResponse, dispatch, program]);


  useEffect(() => {
    if (deleteProgramResponse.status === ApiRequestStatus.FULFILLED) {
      setIsDeleteModal(false);
      toast.success("Program has been deleted");
      dispatch(resetDeleteProgramState());
      dispatch(getProgramsThunk());
    }

    if (deleteProgramResponse.status === ApiRequestStatus.REJECTED) {
      setIsDeleteModal(false);
      console.log(deleteProgramResponse.error);
      toast.error("Failed to delete Program. Please try again.");
      dispatch(resetDeleteProgramState());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deleteProgramResponse]);

console.log('programs',programs)
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <AddButton text="Add Program" onClick={() => setIsModalOpen(true)} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 ">
        <EntityCard value={20} title="Total Programs" color="green" />
        <EntityCard value={5} title="Completed Programs" color="blue" />
      </div>
      <ProgramTable
        data={programs ?? [] }
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
      {isModalOpen && (
        <AddProgramModal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          handleAddProgram={handleAddProgram}
          form={formData}
          updateForm={updateForm}
          setForm={setFormData}
        />
      )}

      {isDeleteModal && (
        <DeleteModal
          isOpen={isDeleteModal}
          setIsOpen={setIsDeleteModal}
          onClick={() => handleDeleteProgram(selectedProgram?.id as string)}
          loading={deleteProgramResponse.status === ApiRequestStatus.PENDING}
        />
      )}
      <EditProgramModal
        isOpen={isEditModal}
        setIsOpen={setIsEditModal}
        program={selectedProgram}
        onSave={handleSave}
      />
    </div>
  );
};

export default ProgramPage;
