
const StudentDetails = ({ name, email, age, department }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-3">
        {name}
      </h3>

      <p className="text-gray-600 mb-2">
        <strong>Email:</strong> {email}
      </p>

      <p className="text-gray-600 mb-2">
        <strong>Age:</strong> {age}
      </p>

      <p className="text-gray-600">
        <strong>Department:</strong> {department}
      </p>
    </div>
  );
};

export default StudentDetails;
