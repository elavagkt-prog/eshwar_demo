
function validateSchema(req, res, next) {
    const { name, email, department, age, password } = req.body;

    const studentAge = Number(age);

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string" ||
        !password ||
        age === undefined ||
        age === ""
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid input data"
        });
    }

    if (
        name.trim() === "" ||
        email.trim() === "" ||
        department.trim() === "" ||
        !Number.isFinite(studentAge) ||
        studentAge < 18 ||
        studentAge > 50
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid input data"
        });
    }

    req.body.age = studentAge;

    next();
}

export default validateSchema;
