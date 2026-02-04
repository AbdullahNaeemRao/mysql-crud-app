// GET ALL STUDENTS LIST

const mysqlpool = require("../db")

const getStudents = async (req, res) => {
    try {
        const data = await mysqlpool.query('SELECT * FROM students')
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'No Records found'
            })
        }
        res.status(200).send({
            success: true,
            message: 'All Students Records',
            totalStudents: data[0],
            data: data[0]
        })
    } catch (error) {
        console.log(error)
        res.status('500').send({
            success: false,
            message: 'Error in Get All Students API',
            error
        })
        
    }
};

// GET Student by ID
const getStudentByID = async (req, res) => {
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).send({
                success: false,
                message: "invalid or provide student ID"
            })
        }
        //const data = await db.query(`Select * From Students WHERE id=`+studentId)
        const data = await mysqlpool.query(`Select * From Students WHERE id=?`, [studentId])
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'No Records found'
            })
        }
        res.status(200).send({
            studentDetails: data[0]
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: 'Erron In Get Student by id API',
            error
        })
        
    }
    
}

//const create student

const createStudent = async (req, res) => {
    try {
        const { name, roll_no, class: studentclass, medium, fees } = req.body
        if (!name || !roll_no || !studentclass || !medium || !fees) {
            return res.status(500).send({
                success: false,
                message: 'Please Provide All Fields'
            })
        }
        const data = await mysqlpool.query(`INSERT INTO students(name, roll_no, \`class\`, medium, fees) VALUES(?, ?, ?, ?, ?)`, [name, roll_no, studentclass, medium, fees])
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'ERROR In INSERT QUERY'
            })
        }
        res.status(201).send({
            success: true,
            message: 'New Student Record Created'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: 'Error in create student API',
            error
        })
        
    }
};
const updateStudent = async (req, res) => {
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).send({
                success: false,
                message: "Inavlid ID or Provide ID"
            })
        }
        const { name, roll_no,class:studentclass, medium, fees } = req.body
        
        const data = await mysqlpool.query(`UPDATE students SET name = ?, roll_no = ?,\`class\`=?, medium = ?, fees = ? WHERE id = ?`,[name, roll_no, studentclass, medium, fees, studentId])
        if (!data)
        {
            return res.status(500).send({
                success: false,
                message: 'Error In Update Data'
            })
        }
        res.status(200).send({
            success: true,
            message: "Student Details Updated",

        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error In Update Student API",
            error
        })
    }

}
// DELETE STUDENT
const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).sedn({
                success: false,
                message: "please provide student ID or valid student ID"
            })

        }  
        await mysqlpool.query(`DELETE FROM students WHERE id = ?`, [studentId]);
        res.status(200).send({
            success: true,
            message: "Student Deleted Successfully"
        });
    }catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in delete student API",
            error
        })
        
    }

}

module.exports = { getStudents, getStudentByID, createStudent, updateStudent, deleteStudent};