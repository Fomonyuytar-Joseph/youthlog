import ModalContainer from "@/components/molecules/modal/modal.molecule";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ProgramRequestType } from "@/types/programs.type";

interface AddProgramModalProps {
  isOpen: boolean;
  setIsOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  updateForm: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  setForm: React.Dispatch<React.SetStateAction<ProgramRequestType>>;
  loading?: boolean;
  handleAddProgram: () => void;
  form: ProgramRequestType;
}

export const AddProgramModal: React.FC<AddProgramModalProps> = ({
  isOpen,
  setIsOpen,
  form,
  setForm,
  updateForm,
  loading,
  handleAddProgram,
}) => {
  return (
    <ModalContainer
      title="Record Program"
      description="Add  program information to the Application"
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      onPrimaryButtonClick={handleAddProgram}
      primaryButtonText="Save Program"
      loading={loading}
    >
      <div className="grid gap-4">
        <div className="grid gap-3">
          <Label htmlFor="name">name</Label>
          <Input id="name" name="name" placeholder="Ex. Retreat" onChange={updateForm} value={form?.name}/>
        </div>
        <div className="grid gap-3">
          <Label htmlFor="totalAttendance">Attendance Count</Label>
          <Input
            id="totalAttendance"
            name="totalAttendance"
            placeholder="Attendance"
            type="number"
            value={form?.totalAttendance}
            onChange={updateForm}
          />
        </div>
        <div className="grid gap-3">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            name="date"
            placeholder="date"
            type="date"
            value={form?.date}
            onChange={updateForm}
          />
        </div>
        <div className="grid gap-3">
          <Label htmlFor="description">description(optional)</Label>
          <Textarea
            placeholder="Type your description here."
            value={form?.description}
            onChange={updateForm}
            name="description"
          />
        </div>
        <div className="grid gap-3">
          <Label htmlFor="status">Status</Label>
          <Select
            name="status"
            value={form?.status}
            onValueChange={(val) => {
              setForm({
                ...form,
                status: val as ProgramRequestType["status"],
              });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>status</SelectLabel>
                <SelectItem value="UPCOMING">upcoming</SelectItem>
                <SelectItem value="COMPLETED">completed</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="grid gap-3">
            <Label htmlFor="review">Review</Label>
            <Textarea
              placeholder="Type your review here."
              name="review"
              onChange={updateForm}
              value={form?.review}
            />
          </div>
        </div>
      </div>
    </ModalContainer>
  );
};

export default AddProgramModal;
