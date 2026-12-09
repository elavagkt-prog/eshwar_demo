
import studentSchema from "@/lib/studentSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const StudentForm = ({ addOn }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  const submit = async (data) => {
    try {
      await addOn(data);
      reset();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add student");
    }
  };

  const inputStyle =
    "w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Add Student
      </h2>

      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
        <div>
          <label>Student Name</label>
          <input {...register("name")} placeholder="Enter Name" className={inputStyle} />
          <p className="text-red-500 text-sm">{errors.name?.message}</p>
        </div>

        <div>
          <label>Email Address</label>
          <input {...register("email")} type="email" placeholder="Enter Email" className={inputStyle} />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        <div>
          <label>Age</label>
          <input {...register("age")} type="number" placeholder="Enter Age" className={inputStyle} />
          <p className="text-red-500 text-sm">{errors.age?.message}</p>
        </div>

        <div>
          <label>Select Department</label>
          <select {...register("department")} className={inputStyle}>
            <option value="">Select Department</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
            <option value="CSBS">CSBS</option>
          </select>
          <p className="text-red-500 text-sm">{errors.department?.message}</p>
        </div>

        <div>
          <label>Password</label>
          <input {...register("password")} type="password" placeholder="Enter Password" className={inputStyle} />
          <p className="text-red-500 text-sm">{errors.password?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Student
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
